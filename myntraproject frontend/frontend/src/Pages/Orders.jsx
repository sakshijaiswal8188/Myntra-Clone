
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/orderService";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load your orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Format date in Indian format
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(
      date.length === 10 ? date + "T00:00:00" : date
    );

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="orders-page">
        <p>Loading your orders...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="orders-page">
        <h2>My Orders</h2>
        <p className="orders-error">{error}</p>
        <button onClick={loadOrders}>Try Again</button>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <h2>My Orders ({orders.length})</h2>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h3>You haven't placed any orders yet.</h3>
          <p>Your purchases will appear here after checkout.</p>

          <Link to="/products" className="orders-shop-button">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>

              {/* Order Header */}
              <div className="order-header">
                <div>
                  <h3>Order #{order.id}</h3>

                  <p>
                    Date: {formatDate(order.orderDate)}
                  </p>
                </div>

                <span className="order-status">
                  {order.status}
                </span>
              </div>

              {/* Expected Delivery Date */}
              <div className="delivery-date">
                <div className="delivery-icon">🚚</div>

                <div>
                  <h4>Expected Delivery</h4>

                  <p>
                    {formatDate(order.expectedDeliveryDate)}
                  </p>

                  <span>
                    Your order is on its way!
                  </span>
                </div>
              </div>

              {/* Delivery Address */}
              <p className="order-address">
                <strong>Delivery address:</strong> {order.address}
              </p>

              {/* Products */}
              <div className="order-products">
                {(order.items || []).map((item, index) => (
                  <div
                    className="order-product"
                    key={`${order.id}-${item.productId}-${index}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name || "Product"}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://placehold.co/100x120?text=Product";
                      }}
                    />

                    <div>
                      <h4>{item.brand}</h4>
                      <p>{item.name}</p>
                      <p>Quantity: {item.quantity}</p>

                      <p>
                        Price: ₹
                        {Number(item.price || 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Amount */}
              <div className="order-total">
                Total: ₹
                {Number(order.totalAmount || 0).toLocaleString("en-IN")}
              </div>

            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;
