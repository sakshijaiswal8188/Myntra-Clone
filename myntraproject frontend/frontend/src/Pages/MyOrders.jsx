
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMyOrders } from "../services/orderService";
import "./MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const token = sessionStorage.getItem("token");

                if (!token) {
                    navigate("/login");
                    return;
                }

                const response = await getMyOrders();

                const orderList = Array.isArray(response)
                    ? response
                    : Array.isArray(response?.data)
                    ? response.data
                    : [];

                setOrders(orderList);
            } catch (err) {
                console.error("Error loading orders:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load your orders."
                );
            } finally {
                setLoading(false);
            }
        };

        loadOrders();
    }, [navigate]);

    if (loading) {
        return <h3 className="orders-message">Loading your orders...</h3>;
    }

    if (error) {
        return <p className="orders-error">{error}</p>;
    }

    return (
        <div className="my-orders-container">
            <h2>My Orders</h2>
            <p className="orders-subtitle">
                View your order history and purchased products.
            </p>

            {orders.length === 0 ? (
                <div className="empty-orders">
                    <h3>No Orders Found</h3>
                    <p>You haven't placed any orders yet.</p>
                    <Link to="/products" className="shop-btn">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order.id}>

                        <div className="order-header">
                            <h3>Order #{order.id}</h3>
                            <span className="order-status">
                                {order.status}
                            </span>
                        </div>

                        <p>
                            <strong>Order Date:</strong>{" "}
                            {order.orderDate
                                ? new Date(order.orderDate).toLocaleString()
                                : "Not available"}
                        </p>

                        <p>
                            <strong>Delivery Address:</strong>{" "}
                            {order.address}
                        </p>

                        <div className="ordered-products">
                            <h4>Purchased Products</h4>

                            {order.items?.map((item, index) => (
                                <div
                                    className="ordered-product"
                                    key={item.productId || index}
                                >
                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />
                                    )}

                                    <div>
                                        <h4>{item.name}</h4>
                                        <p>Brand: {item.brand}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <p>
                                            Price: ₹{item.price}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="order-total">
                            Total Amount: ₹{order.totalAmount}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyOrders;
