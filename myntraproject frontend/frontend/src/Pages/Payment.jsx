import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";

import {
  createPaymentOrder,
  verifyPayment,
} from "../services/paymentService";

import { placeOrder } from "../services/orderService";

function Payment() {
  const { cart, totalPrice } = useCart();

  const location = useLocation();
  const navigate = useNavigate();

  const address = location.state?.address;

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load Razorpay checkout script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // Handle payment
  const handlePayment = async () => {
    if (!address) {
      navigate("/checkout", { replace: true });
      return;
    }

    if (!cart.length || totalPrice <= 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!sessionStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // STEP 1: Create Razorpay order
      const amount = Math.round(totalPrice);

      const order = await createPaymentOrder(amount);

      // STEP 2: Load Razorpay
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // STEP 3: Configure Razorpay
      const options = {
        key: order.keyId,

        amount: order.amount,

        currency: order.currency,

        name: "Myntra Clone",

        description: "Shopping Order Payment",

        order_id: order.orderId,

        handler: async function (paymentResponse) {
          try {
            setLoading(true);

            // STEP 4: Verify payment
            await verifyPayment(paymentResponse);

            // STEP 5: Save Myntra order
            const savedOrder = await placeOrder(address);

            // STEP 6: Show confirmation
            navigate("/orders", {
              replace: true,
              state: {
                paymentSuccess: true,
                orderId: savedOrder.id,
              },
            });

          } catch (error) {
            console.error("Payment processing error:", error);

            setMessage(
              error.response?.data?.message ||
              error.message ||
              "Payment verification or order creation failed."
            );
          } finally {
            setLoading(false);
          }
        },

        prefill: {
          name: "",
          email: "",
          contact: "",
        },

        theme: {
          color: "#ff3f6c",
        },

        modal: {
          ondismiss: function () {
            setMessage("Payment cancelled. You can try again.");
            setLoading(false);
          },
        },
      };

      // STEP 7: Open Razorpay
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error(response.error);

        setMessage(
          response.error?.description || "Payment failed."
        );

        setLoading(false);
      });

      razorpay.open();

    } catch (error) {
      console.error("Payment error:", error);

      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Unable to process payment."
      );

      setLoading(false);
    }
  };

  if (!address) {
    return (
      <div style={{ textAlign: "center", margin: "80px auto" }}>
        <h3>Delivery address is missing.</h3>

        <button onClick={() => navigate("/checkout")}>
          Go to Checkout
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "60px auto",
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "12px",
      }}
    >
      <h2>Payment</h2>

      <hr />

      <h4>Order Summary</h4>

      <p>
        Total Items: <strong>{cart.length}</strong>
      </p>

      <p>
        Delivery Address: <strong>{address}</strong>
      </p>

      <h3 style={{ color: "#ff3f6c" }}>
        Total Amount: ₹{totalPrice.toLocaleString("en-IN")}
      </h3>

      <hr />

      <h4>Select Payment Method</h4>

      <div
        style={{
          border: "1px solid #ddd",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      >
        <p>💳 UPI / Google Pay / PhonePe</p>
        <p>💳 Credit / Debit Card</p>
        <p>🏦 Net Banking</p>
        <p>💰 Other methods supported by Razorpay</p>
      </div>

      {message && (
        <p style={{ color: "red" }}>
          {message}
        </p>
      )}

      <button
        onClick={handlePayment}
        disabled={loading || !cart.length}
        style={{
          width: "100%",
          padding: "14px",
          background: "#ff3f6c",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {loading
          ? "Processing..."
          : `PAY ₹${totalPrice.toLocaleString("en-IN")}`}
      </button>

      <button
        onClick={() => navigate("/checkout")}
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          background: "#eee",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Back to Checkout
      </button>
    </div>
  );
}

export default Payment;