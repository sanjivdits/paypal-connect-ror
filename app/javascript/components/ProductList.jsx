import React from "react";

const ProductList = ({ products, loading, onPayPalCheckout }) => {
  if (loading) {
    return <div style={styles.loading}>Loading products...</div>;
  }

  if (products.length === 0) {
    return <div style={styles.empty}>No products available</div>;
  }

  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.productName}>{product.name}</h3>
            <p style={styles.price}>${parseFloat(product.price).toFixed(2)}</p>
          </div>
          <p style={styles.description}>{product.description}</p>
          <button
            onClick={() => onPayPalCheckout(product)}
            style={styles.paypalButton}
          >
            <span style={styles.paypalLogo}>PayPal</span> Checkout
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "1.5rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
  },
  cardHeader: {
    marginBottom: "1rem",
  },
  productName: {
    margin: "0 0 0.5rem 0",
    fontSize: "1.25rem",
    color: "#333",
  },
  price: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#0070ba",
  },
  description: {
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "1.5rem",
  },
  paypalButton: {
    width: "100%",
    padding: "0.75rem",
    backgroundColor: "#0070ba",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
  paypalLogo: {
    fontFamily: "Verdana, sans-serif",
    fontStyle: "italic",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.2rem",
    color: "#666",
  },
  empty: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.2rem",
    color: "#999",
  },
};

export default ProductList;
