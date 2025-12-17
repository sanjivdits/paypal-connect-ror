# frozen_string_literal: true

module Api
  class PaypalController < ApplicationController
    skip_before_action :verify_authenticity_token, only: [:create_order, :capture_order, :success, :cancel]

    # POST /api/paypal/create_order
    def create_order
      product = Product.find(params[:product_id])
      customer_email = params[:customer_email] || "demo@example.com"

      service = PaypalService.new
      result = service.create_order(product, customer_email)

      if result[:success]
        render json: {
          success: true,
          order_id: result[:order_id],
          approval_url: result[:approval_url],
          db_order_id: result[:db_order_id]
        }
      else
        render json: { success: false, error: result[:error] }, status: :unprocessable_entity
      end
    end

    # POST /api/paypal/capture_order
    def capture_order
      order_id = params[:order_id]

      service = PaypalService.new
      result = service.capture_order(order_id)

      if result[:success]
        render json: {
          success: true,
          capture_id: result[:capture_id],
          message: "Payment completed successfully!"
        }
      else
        render json: { success: false, error: result[:error] }, status: :unprocessable_entity
      end
    end

    # GET /api/paypal/success (PayPal return URL)
    def success
      order_id = params[:token] # PayPal returns order_id as 'token'

      service = PaypalService.new
      result = service.capture_order(order_id)

      if result[:success]
        render json: {
          success: true,
          message: "Payment completed successfully!",
          order_id: order_id
        }
      else
        render json: { success: false, error: result[:error] }, status: :unprocessable_entity
      end
    end

    # GET /api/paypal/cancel (PayPal cancel URL)
    def cancel
      render json: {
        success: false,
        message: "Payment was cancelled"
      }
    end

    # GET /api/paypal/orders (List all orders)
    def orders
      orders = Order.includes(:product).order(created_at: :desc).limit(20)
      render json: orders.as_json(include: { product: { only: [:id, :name, :price] } })
    end
  end
end
