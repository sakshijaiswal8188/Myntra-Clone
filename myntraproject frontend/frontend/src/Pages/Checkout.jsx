import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    if (address.trim().length < 10) {
      setError("Please enter a complete delivery address.");
      return;
    }

    if (address.trim().length > 500) {
      setError("Address must not exceed 500 characters.");
      return;
    }

    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    // Go to payment page instead of placing order
    navigate("/payment", {
      state: {
        address: address.trim(),
      },
    });
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        <h2>Checkout</h2>

        <p className="checkout-subtitle">
          Enter your delivery details.
        </p>

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <label htmlFor="address">
            Delivery Address
          </label>

          <textarea
            id="address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              setError("");
            }}
            placeholder="Enter your complete delivery address"
            rows={5}
            maxLength={500}
            required
          />

          <small>
            {address.length}/500 characters
          </small>

          {error && (
            <p className="checkout-error">
              {error}
            </p>
          )}

          <button type="submit">
            Continue to Payment
          </button>

          <Link to="/cart">
            Back to Bag
          </Link>

        </form>
      </div>
    </main>
  );
}

export default Checkout;