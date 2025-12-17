# PayPal Demo App

A **monolith Rails 7.2 application** with integrated React frontend demonstrating PayPal payment integration.

## Features

- ✅ **Rails 7.2** backend API
- ✅ **React** frontend (bundled with esbuild)
- ✅ **PayPal SDK** integration for payments
- ✅ Product catalog with demo products
- ✅ PayPal checkout flow (order creation & capture)
- ✅ Order history tracking
- ✅ SQLite database (easy setup)
- ✅ Responsive UI

## Tech Stack

- **Backend:** Ruby on Rails 7.2 (API + Views)
- **Frontend:** React 19 + esbuild
- **Database:** SQLite3
- **Payment:** PayPal REST SDK
- **Styling:** Inline React styles (no CSS framework needed)

## Prerequisites

- Ruby 3.3.6+
- Node.js 18+ & npm
- PayPal Sandbox Account ([Sign up here](https://developer.paypal.com/))

## Setup Instructions

### 1. Install Dependencies

```bash
# Install Ruby gems
bundle install

# Install JavaScript packages
npm install
```

### 2. Configure PayPal Credentials

Create a `.env` file in the project root:

```bash
# PayPal Configuration
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_sandbox_client_id
PAYPAL_CLIENT_SECRET=your_sandbox_client_secret
PAYPAL_CURRENCY=USD
PAYPAL_BRAND_NAME=PayPal Demo Store

# API Configuration
API_BASE_URL=http://localhost:3000
```

**To get PayPal Sandbox credentials:**

1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Log in or create an account
3. Navigate to **Apps & Credentials**
4. Under **Sandbox**, click **Create App**
5. Copy your **Client ID** and **Secret**

### 3. Setup Database

```bash
# Create database and run migrations
rails db:create
rails db:migrate

# Seed demo products
rails db:seed
```

This will create 5 demo products:
- Wireless Headphones ($99.99)
- Smart Watch ($249.99)
- Portable Speaker ($79.99)
- USB-C Cable ($19.99)
- Laptop Stand ($49.99)

### 4. Build Frontend Assets

```bash
# Build React application
npm run build
```

### 5. Start the Server

```bash
# Start Rails server
rails server
```

Visit **http://localhost:3000** in your browser.

## Usage

### Testing PayPal Checkout

1. **Browse Products:** The home page displays all available products
2. **Click "PayPal Checkout":** On any product to initiate payment
3. **PayPal Login:** You'll be redirected to PayPal sandbox
4. **Test Credentials:** Use PayPal sandbox buyer account (create in PayPal Developer Dashboard)
5. **Complete Payment:** Follow PayPal checkout flow
6. **Redirect Back:** After payment, you'll return to the app
7. **View Orders:** Click "Order History" tab to see completed orders

### PayPal Sandbox Test Accounts

Create test accounts in [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/accounts):

- **Business Account:** Receives payments (seller)
- **Personal Account:** Makes payments (buyer)

## API Endpoints

### Products

```bash
# Get all products
GET /api/products

# Get single product
GET /api/products/:id
```

### PayPal Integration

```bash
# Create PayPal order
POST /api/paypal/create_order
Body: { product_id: 1, customer_email: "demo@example.com" }

# Capture order (after approval)
POST /api/paypal/capture_order
Body: { order_id: "PAYPAL_ORDER_ID" }

# List all orders
GET /api/paypal/orders

# Success callback (PayPal redirects here)
GET /api/paypal/success?token=ORDER_ID

# Cancel callback
GET /api/paypal/cancel
```

## Project Structure

```
paypal-demo-app/
├── app/
│   ├── controllers/
│   │   ├── api/
│   │   │   ├── products_controller.rb      # Product API
│   │   │   └── paypal_controller.rb        # PayPal API
│   │   └── home_controller.rb              # Serves React app
│   ├── javascript/
│   │   ├── application.js                  # Entry point
│   │   └── components/
│   │       ├── App.jsx                     # Main React component
│   │       ├── ProductList.jsx             # Product grid
│   │       └── OrderHistory.jsx            # Order list
│   ├── models/
│   │   ├── product.rb                      # Product model
│   │   └── order.rb                        # Order model
│   ├── services/
│   │   └── paypal_service.rb               # PayPal integration logic
│   └── views/
│       ├── layouts/application.html.erb    # Main layout
│       └── home/index.html.erb             # React mount point
├── config/
│   ├── initializers/paypal.rb              # PayPal configuration
│   └── routes.rb                           # API & view routes
├── db/
│   ├── migrate/                            # Database migrations
│   └── seeds.rb                            # Demo product data
├── package.json                            # JavaScript dependencies
└── Gemfile                                 # Ruby dependencies
```

## Development

### Rebuilding JavaScript

After making changes to React components:

```bash
npm run build
```

For automatic rebuilding during development, add a watch script to `package.json`:

```json
{
  "scripts": {
    "build": "esbuild app/javascript/*.* --bundle --sourcemap --format=esm --outdir=app/assets/builds --public-path=/assets --loader:.js=jsx --loader:.jsx=jsx",
    "watch": "esbuild app/javascript/*.* --bundle --sourcemap --format=esm --outdir=app/assets/builds --public-path=/assets --loader:.js=jsx --loader:.jsx=jsx --watch"
  }
}
```

Then run: `npm run watch`

### Running in Production Mode

For production deployment, you'll need to:

1. Switch `PAYPAL_MODE=live` in `.env`
2. Use live PayPal credentials
3. Configure a production database (PostgreSQL recommended)
4. Set up asset compilation: `rails assets:precompile`

## Differences from DS Live API

This demo app is **simplified** compared to the main DS Live API:

- ✅ **No business logic:** Just shows PayPal basics
- ✅ **Simple models:** Products & Orders only
- ✅ **No authentication:** Public demo
- ✅ **No webhooks:** Manual capture only
- ✅ **No platform fees:** Single merchant setup
- ✅ **SQLite:** Easy local development

## PayPal Integration Flow

```
1. User clicks "PayPal Checkout"
   ↓
2. Frontend calls POST /api/paypal/create_order
   ↓
3. Backend creates PayPal order via API
   ↓
4. User redirected to PayPal approval URL
   ↓
5. User logs in and approves payment
   ↓
6. PayPal redirects to /api/paypal/success
   ↓
7. Backend captures the payment
   ↓
8. Order status updated to "completed"
```

## Troubleshooting

### PayPal API Errors

**Error: "Failed to get access token"**
- Check your `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET`
- Ensure you're using sandbox credentials in development

**Error: "Failed to create order"**
- Verify product price is greater than 0
- Check Rails logs for detailed error messages

### JavaScript Not Loading

**Blank page or React not rendering**
- Run `npm run build` to compile JavaScript
- Check browser console for errors
- Verify `app/assets/builds/application.js` exists

### Database Issues

**Database locked error**
- SQLite doesn't handle concurrent writes well
- Use PostgreSQL for production

## Resources

- [PayPal Developer Documentation](https://developer.paypal.com/docs/api/overview/)
- [PayPal REST SDK Ruby](https://github.com/paypal/PayPal-Ruby-SDK)
- [Rails Guides](https://guides.rubyonrails.org/)
- [React Documentation](https://react.dev/)

## License

MIT License - Free to use for learning and demonstration purposes.

---

**Built to demonstrate PayPal integration in a Rails + React monolith**
