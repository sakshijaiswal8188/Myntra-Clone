
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) *
      Number(item.quantity || 1),
    0
  );

  // Empty Cart
  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <h2>Your Shopping Bag is Empty</h2>

          <p>
            Add some products to your bag to continue shopping.
          </p>

          <Link
            to="/products"
            className="continue-shopping-button"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="cart-header">
        <h2 className="cart-heading">
          My Shopping Bag ({totalItems} items)
        </h2>

        <button
          className="clear-cart-button"
          onClick={clearCart}
        >
          Clear Bag
        </button>
      </div>

      <div className="cart-layout">

        {/* Cart Products */}
        <section className="cart-items">

          {cart.map((item) => (

            <article
              className="cart-item"
              key={`${item.id}-${item.size || "default"}`}
            >

              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name || "Product"}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "https://placehold.co/150x200?text=Product";
                }}
              />

              <div className="cart-item-details">

                <h3>{item.brand}</h3>

                <p>{item.name}</p>

                <p className="cart-item-price">
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                {/* Selected Size */}
                <p className="cart-size">
                  Size: <strong>{item.size || "Free Size"}</strong>
                </p>

                {/* Quantity Controls */}
                <div className="quantity-control">

                  <span>Quantity:</span>

                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(item.id, item.size)
                    }
                    disabled={Number(item.quantity || 1) <= 1}
                  >
                    -
                  </button>

                  <span className="quantity-number">
                    {item.quantity || 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(item.id, item.size)
                    }
                  >
                    +
                  </button>

                </div>

                {/* Subtotal */}
                <p className="cart-subtotal">
                  Subtotal: ₹
                  {(
                    Number(item.price || 0) *
                    Number(item.quantity || 1)
                  ).toLocaleString("en-IN")}
                </p>

                {/* Remove */}
                <button
                  type="button"
                  className="remove-cart-button"
                  onClick={() =>
                    removeFromCart(item.id, item.size)
                  }
                >
                  Remove
                </button>

              </div>

            </article>

          ))}

        </section>

        {/* Price Summary */}
        <aside className="cart-summary">

          <h3>Price Details</h3>

          <div className="cart-summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="cart-summary-row">
            <span>Total MRP</span>
            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="cart-summary-row">
            <span>Delivery Fee</span>
            <span className="free-delivery">FREE</span>
          </div>

          <hr />

          <div className="cart-summary-row cart-total">
            <strong>Total Amount</strong>

            <strong>
              ₹{totalPrice.toLocaleString("en-IN")}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="checkout-button"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/products"
            className="back-to-shopping"
          >
            Continue Shopping
          </Link>

        </aside>

      </div>

    </main>
  );
}

export default Cart;
