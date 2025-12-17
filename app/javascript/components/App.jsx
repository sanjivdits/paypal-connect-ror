import React, { useState, useEffect } from "react";
import ProductList from "./ProductList";
import OrderHistory from "./OrderHistory";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("products");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const handlePayPalCheckout = async (product) => {
    try {
      const response = await fetch("/api/paypal/create_order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: product.id,
          customer_email: "demo@example.com",
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Redirect to PayPal approval URL
        window.location.href = data.approval_url;
      } else {
        alert("Error creating PayPal order: " + data.error);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to server");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>PayPal Demo Store</h1>
        <p style={styles.subtitle}>Rails + React Monolith with PayPal Integration</p>
      </header>

      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab("products")}
          style={{
            ...styles.tab,
            ...(activeTab === "products" ? styles.activeTab : {}),
          }}
        >
          Products
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          style={{
            ...styles.tab,
            ...(activeTab === "orders" ? styles.activeTab : {}),
          }}
        >
          Order History
        </button>
      </div>

      <main style={styles.main}>
        {activeTab === "products" ? (
          <ProductList
            products={products}
            loading={loading}
            onPayPalCheckout={handlePayPalCheckout}
          />
        ) : (
          <OrderHistory />
        )}
      </main>

      <footer style={styles.footer}>
        <p>PayPal Demo App - Built with Rails 7.2 + React</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#0070ba",
    color: "white",
    padding: "2rem",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "2.5rem",
  },
  subtitle: {
    margin: "0.5rem 0 0 0",
    opacity: 0.9,
  },
  tabs: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    padding: "1rem",
    backgroundColor: "white",
    borderBottom: "2px solid #e0e0e0",
  },
  tab: {
    padding: "0.75rem 1.5rem",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: "1rem",
    color: "#666",
    borderBottom: "3px solid transparent",
    transition: "all 0.3s ease",
  },
  activeTab: {
    color: "#0070ba",
    borderBottomColor: "#0070ba",
    fontWeight: "bold",
  },
  main: {
    padding: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  footer: {
    backgroundColor: "#333",
    color: "white",
    textAlign: "center",
    padding: "1rem",
    marginTop: "3rem",
  },
};

export default App;
