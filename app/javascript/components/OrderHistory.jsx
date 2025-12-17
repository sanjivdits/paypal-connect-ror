import React, { useState, useEffect } from "react";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/paypal/orders");
      const data = await response.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div style={styles.empty}>
        <h3>No orders yet</h3>
        <p>Start shopping to see your order history here!</p>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const statusStyles = {
      completed: { backgroundColor: "#4caf50", color: "white" },
      pending: { backgroundColor: "#ff9800", color: "white" },
      cancelled: { backgroundColor: "#f44336", color: "white" },
    };

    return (
      <span style={{ ...styles.badge, ...statusStyles[status] }}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div>
      <h2 style={styles.heading}>Order History</h2>
      <div style={styles.orderList}>
        {orders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <div>
                <h3 style={styles.productName}>{order.product.name}</h3>
                <p style={styles.orderId}>Order ID: {order.paypal_order_id}</p>
              </div>
              {getStatusBadge(order.status)}
            </div>
            <div style={styles.orderDetails}>
              <div style={styles.detailRow}>
                <span style={styles.label}>Amount:</span>
                <span style={styles.value}>${parseFloat(order.amount).toFixed(2)}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Date:</span>
                <span style={styles.value}>
                  {new Date(order.created_at).toLocaleString()}
                </span>
              </div>
              {order.customer_email && (
                <div style={styles.detailRow}>
                  <span style={styles.label}>Email:</span>
                  <span style={styles.value}>{order.customer_email}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  heading: {
    marginBottom: "1.5rem",
    color: "#333",
  },
  orderList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  orderCard: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "1.5rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "start",
    marginBottom: "1rem",
    paddingBottom: "1rem",
    borderBottom: "1px solid #e0e0e0",
  },
  productName: {
    margin: "0 0 0.5rem 0",
    fontSize: "1.25rem",
    color: "#333",
  },
  orderId: {
    margin: 0,
    fontSize: "0.875rem",
    color: "#666",
    fontFamily: "monospace",
  },
  badge: {
    padding: "0.25rem 0.75rem",
    borderRadius: "12px",
    fontSize: "0.75rem",
    fontWeight: "bold",
  },
  orderDetails: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
  },
  label: {
    fontWeight: "bold",
    color: "#666",
  },
  value: {
    color: "#333",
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
    color: "#999",
  },
};

export default OrderHistory;
