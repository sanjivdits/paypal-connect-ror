# frozen_string_literal: true

require "paypal-sdk-rest"

# PayPal Configuration Module
module PaypalConfig
  # Environment settings (sandbox for demo)
  MODE = ENV.fetch("PAYPAL_MODE", "sandbox")
  CLIENT_ID = ENV.fetch("PAYPAL_CLIENT_ID", "")
  CLIENT_SECRET = ENV.fetch("PAYPAL_CLIENT_SECRET", "")

  # Currency
  CURRENCY = ENV.fetch("PAYPAL_CURRENCY", "USD")

  # Brand name displayed in PayPal checkout
  BRAND_NAME = ENV.fetch("PAYPAL_BRAND_NAME", "PayPal Demo Store")

  class << self
    def api_base_url
      MODE == "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com"
    end

    def base_url
      ENV.fetch("API_BASE_URL", "http://localhost:3001")
    end
  end

  # Return URLs for PayPal checkout
  RETURN_URL = "#{base_url}/api/paypal/success".freeze
  CANCEL_URL = "#{base_url}/api/paypal/cancel".freeze
end

# Configure PayPal SDK
PayPal::SDK.configure(
  mode: PaypalConfig::MODE,
  client_id: PaypalConfig::CLIENT_ID,
  client_secret: PaypalConfig::CLIENT_SECRET,
  ssl_options: { ca_file: nil }
)

# Set up logger
PayPal::SDK.logger = Rails.logger
