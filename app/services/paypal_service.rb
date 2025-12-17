# frozen_string_literal: true

require "net/http"
require "uri"
require "json"

# Simple PayPal Service for demo app
# Handles order creation, capture, and refunds
class PaypalService
  attr_reader :order

  def initialize(order = nil)
    @order = order
  end

  # Create a PayPal order
  def create_order(product, customer_email)
    access_token = get_access_token
    return { success: false, error: "Failed to get access token" } unless access_token

    uri = URI.parse("#{PaypalConfig.api_base_url}/v2/checkout/orders")
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true

    request = Net::HTTP::Post.new(uri.path)
    request["Content-Type"] = "application/json"
    request["Authorization"] = "Bearer #{access_token}"

    payload = {
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: "product_#{product.id}",
          description: product.name,
          amount: {
            currency_code: PaypalConfig::CURRENCY,
            value: format("%.2f", product.price)
          }
        }
      ],
      application_context: {
        brand_name: PaypalConfig::BRAND_NAME,
        landing_page: "BILLING",
        shipping_preference: "NO_SHIPPING",
        user_action: "PAY_NOW",
        return_url: "#{PaypalConfig.base_url}/api/paypal/success",
        cancel_url: "#{PaypalConfig.base_url}/api/paypal/cancel"
      }
    }

    request.body = JSON.generate(payload)
    response = http.request(request)
    response_body = JSON.parse(response.body)

    if response.code.to_i == 201
      # Create order in database
      new_order = Order.create!(
        product: product,
        paypal_order_id: response_body["id"],
        amount: product.price,
        status: "pending",
        customer_email: customer_email
      )

      approval_url = response_body["links"].find { |link| link["rel"] == "approve" }["href"]

      {
        success: true,
        order_id: response_body["id"],
        approval_url: approval_url,
        db_order_id: new_order.id
      }
    else
      { success: false, error: response_body["message"] || "Failed to create order" }
    end
  rescue StandardError => e
    Rails.logger.error("PayPal order creation error: #{e.message}")
    { success: false, error: e.message }
  end

  # Capture a PayPal order
  def capture_order(paypal_order_id)
    access_token = get_access_token
    return { success: false, error: "Failed to get access token" } unless access_token

    uri = URI.parse("#{PaypalConfig.api_base_url}/v2/checkout/orders/#{paypal_order_id}/capture")
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true

    request = Net::HTTP::Post.new(uri.path)
    request["Content-Type"] = "application/json"
    request["Authorization"] = "Bearer #{access_token}"
    request.body = "{}"

    response = http.request(request)
    response_body = JSON.parse(response.body)

    if response.code.to_i == 201
      # Update order status
      db_order = Order.find_by(paypal_order_id: paypal_order_id)
      db_order&.update!(status: "completed")

      {
        success: true,
        capture_id: response_body.dig("purchase_units", 0, "payments", "captures", 0, "id"),
        details: response_body
      }
    else
      { success: false, error: response_body["message"] || "Failed to capture order" }
    end
  rescue StandardError => e
    Rails.logger.error("PayPal order capture error: #{e.message}")
    { success: false, error: e.message }
  end

  private

  # Get OAuth access token from PayPal
  def get_access_token
    uri = URI.parse("#{PaypalConfig.api_base_url}/v1/oauth2/token")

    request = Net::HTTP::Post.new(uri)
    request.basic_auth(PaypalConfig::CLIENT_ID, PaypalConfig::CLIENT_SECRET)
    request["Content-Type"] = "application/x-www-form-urlencoded"
    request.set_form_data({ grant_type: "client_credentials" })

    response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|
      http.request(request)
    end

    if response.code.to_i == 200
      JSON.parse(response.body)["access_token"]
    else
      Rails.logger.error("Failed to get PayPal access token: #{response.body}")
      nil
    end
  rescue StandardError => e
    Rails.logger.error("PayPal OAuth error: #{e.message}")
    nil
  end
end
