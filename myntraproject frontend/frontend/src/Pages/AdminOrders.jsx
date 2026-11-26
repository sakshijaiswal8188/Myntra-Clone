
import React, { useCallback, useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiRefreshCw,
  FiPackage,
  FiCalendar,
  FiMapPin,
  FiUser,
  FiMail,
  FiShoppingBag,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import {
  getAdminOrders,
  updateAdminOrderStatus,
} from "../services/adminService";

import "./AdminOrders.css";

const STATUS_OPTIONS = [
  "PLACED",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

function formatDate(date) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatPrice(amount) {
  return Number(amount || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Load all orders
  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAdminOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Update order status
  async function handleStatusChange(orderId, newStatus) {
    setUpdatingId(orderId);
    setError("");
    setMessage("");

    try {
      const updatedOrder = await updateAdminOrderStatus(
        orderId,
        newStatus
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId ? updatedOrder : order
        )
      );

      setMessage(`Order #${orderId} status updated successfully.`);
    } catch (err) {
      setError(err.message || "Unable to update order status.");
    } finally {
      setUpdatingId(null);
    }
  }

  // Search orders
  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    return (
      String(order.id).includes(searchText) ||
      (order.customerName || "").toLowerCase().includes(searchText) ||
      (order.customerEmail || "").toLowerCase().includes(searchText) ||
      (order.status || "").toLowerCase().includes(searchText)
    );
  });

  // Dashboard statistics
  const totalOrders = orders.length;

  const processingOrders = orders.filter(
    (order) =>
      order.status === "PLACED" ||
      order.status === "CONFIRMED"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "SHIPPED"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "DELIVERED"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status !== "CANCELLED")
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

  function getStatusIcon(status) {
    switch (status) {
      case "DELIVERED":
        return <FiCheckCircle />;

      case "SHIPPED":
        return <FiTruck />;

      case "CANCELLED":
        return <FiXCircle />;

      case "CONFIRMED":
        return <FiCheckCircle />;

      default:
        return <FiClock />;
    }
  }

  return (
    <div className="admin-orders-page">

      {/* PAGE HEADER */}
      <div className="admin-orders-header">

        <div>
          <p className="admin-orders-subtitle">
            MYNTRA STORE MANAGEMENT
          </p>

          <h1>Orders Management</h1>

          <p className="admin-orders-description">
            View customer orders and manage their delivery status.
          </p>
        </div>

        <div className="admin-orders-header-actions">

          <Link to="/admin" className="admin-orders-back-btn">
            <FiArrowLeft />
            Dashboard
          </Link>

          <button
            className="admin-orders-refresh-btn"
            onClick={loadOrders}
            disabled={loading}
            type="button"
          >
            <FiRefreshCw className={loading ? "orders-spinning" : ""} />
            Refresh
          </button>

        </div>

      </div>

      {/* ALERTS */}
      {error && (
        <div className="admin-orders-alert error">
          {error}
        </div>
      )}

      {message && (
        <div className="admin-orders-alert success">
          {message}
        </div>
      )}

      {/* STATISTICS */}
      <div className="admin-orders-stats">

        <div className="admin-orders-stat-card">
          <div className="orders-stat-icon purple">
            <FiShoppingBag />
          </div>
          <div>
            <p>Total Orders</p>
            <h2>{loading ? "..." : totalOrders}</h2>
          </div>
        </div>

        <div className="admin-orders-stat-card">
          <div className="orders-stat-icon orange">
            <FiClock />
          </div>
          <div>
            <p>Processing</p>
            <h2>{loading ? "..." : processingOrders}</h2>
          </div>
        </div>

        <div className="admin-orders-stat-card">
          <div className="orders-stat-icon blue">
            <FiTruck />
          </div>
          <div>
            <p>Shipped</p>
            <h2>{loading ? "..." : shippedOrders}</h2>
          </div>
        </div>

        <div className="admin-orders-stat-card">
          <div className="orders-stat-icon green">
            <FiCheckCircle />
          </div>
          <div>
            <p>Delivered</p>
            <h2>{loading ? "..." : deliveredOrders}</h2>
          </div>
        </div>

        <div className="admin-orders-stat-card revenue-card">
          <div className="orders-stat-icon pink">
            <FiPackage />
          </div>
          <div>
            <p>Order Revenue</p>
            <h2>{loading ? "..." : formatPrice(totalRevenue)}</h2>
          </div>
        </div>

      </div>

      {/* ORDERS SECTION */}
      <section className="admin-orders-container">

        <div className="admin-orders-section-heading">
          <div>
            <h2>All Customer Orders</h2>
            <p>Manage and track customer purchases.</p>
          </div>

          <span className="orders-count">
            {filteredOrders.length} Orders
          </span>
        </div>

        {/* SEARCH */}
        <div className="admin-orders-search">
          <input
            type="text"
            placeholder="Search by order ID, customer, email or status..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading ? (

          <div className="admin-orders-empty">
            <FiRefreshCw className="orders-spinning" />
            <p>Loading customer orders...</p>
          </div>

        ) : filteredOrders.length === 0 ? (

          <div className="admin-orders-empty">
            <FiShoppingBag />
            <h3>No orders found</h3>
            <p>
              {orders.length === 0
                ? "Customer orders will appear here when they place an order."
                : "Try searching with a different keyword."}
            </p>
          </div>

        ) : (

          <div className="admin-orders-list">

            {filteredOrders.map((order) => (

              <article
                className="admin-order-card"
                key={order.id}
              >

                {/* ORDER TOP */}
                <div className="admin-order-top">

                  <div>
                    <span className="order-id-label">
                      ORDER ID
                    </span>

                    <h3>#{order.id}</h3>
                  </div>

                  <div className={`order-status-badge ${String(order.status || "").toLowerCase()}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </div>

                </div>

                {/* CUSTOMER DETAILS */}
                <div className="admin-order-details-grid">

                  <div className="admin-order-detail">
                    <FiUser />
                    <div>
                      <span>Customer Name</span>
                      <strong>{order.customerName || "Not available"}</strong>
                    </div>
                  </div>

                  <div className="admin-order-detail">
                    <FiMail />
                    <div>
                      <span>Email Address</span>
                      <strong>{order.customerEmail || "Not available"}</strong>
                    </div>
                  </div>

                  <div className="admin-order-detail">
                    <FiCalendar />
                    <div>
                      <span>Order Date</span>
                      <strong>{formatDate(order.orderDate)}</strong>
                    </div>
                  </div>

                  <div className="admin-order-detail">
                    <FiTruck />
                    <div>
                      <span>Expected Delivery</span>
                      <strong>{formatDate(order.expectedDeliveryDate)}</strong>
                    </div>
                  </div>

                  <div className="admin-order-detail address-detail">
                    <FiMapPin />
                    <div>
                      <span>Delivery Address</span>
                      <strong>{order.address || "Not available"}</strong>
                    </div>
                  </div>

                </div>

                {/* ORDER ITEMS */}
                <div className="admin-order-items">

                  <h4>
                    <FiPackage />
                    Ordered Products
                  </h4>

                  {Array.isArray(order.items) && order.items.length > 0 ? (

                    order.items.map((item, index) => (

                      <div
                        className="admin-order-product"
                        key={`${order.id}-${item.productId}-${index}`}
                      >

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name || "Product"}
                          />
                        ) : (
                          <div className="order-product-placeholder">
                            <FiPackage />
                          </div>
                        )}

                        <div className="order-product-info">
                          <strong>{item.brand || "Myntra Product"}</strong>
                          <p>{item.name || "Product"}</p>
                          <span>Quantity: {item.quantity}</span>
                        </div>

                        <strong className="order-item-price">
                          {formatPrice(
                            Number(item.price || 0) *
                            Number(item.quantity || 0)
                          )}
                        </strong>

                      </div>

                    ))

                  ) : (

                    <p className="no-order-items">
                      Product details are not available.
                    </p>

                  )}

                </div>

                {/* ORDER BOTTOM */}
                <div className="admin-order-bottom">

                  <div className="admin-order-total">
                    <span>Total Amount</span>
                    <strong>{formatPrice(order.totalAmount)}</strong>
                  </div>

                  <div className="admin-order-status-control">

                    <label htmlFor={`status-${order.id}`}>
                      Update Order Status
                    </label>

                    <select
                      id={`status-${order.id}`}
                      value={order.status || "PLACED"}
                      disabled={updatingId === order.id}
                      onChange={(event) =>
                        handleStatusChange(order.id, event.target.value)
                      }
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order.id && (
                      <small>Updating...</small>
                    )}

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

      <footer className="admin-orders-footer">
        © 2026 Myntra Admin Dashboard. All rights reserved.
      </footer>

    </div>
  );
}

export default AdminOrders;
