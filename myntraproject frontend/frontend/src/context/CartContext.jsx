
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const CartContext = createContext();

const API_URL = "http://localhost:8080/api/cart";

// Request headers
const getHeaders = () => {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Please login to use your cart.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// Handle API response
const handleResponse = async (response) => {
  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.error ||
      `Cart request failed: ${response.status}`
    );
  }

  return data;
};

// Format backend cart item
const formatCartItem = (item) => ({
  id: item.productId ?? item.product?.id,
  productId: item.productId ?? item.product?.id,
  cartItemId: item.id,
  brand: item.brand ?? item.product?.brand,
  name: item.name ?? item.product?.name,
  title: item.name ?? item.product?.name,
  price: Number(item.price ?? item.product?.price ?? 0),
  image: item.image ?? item.product?.image,
  quantity: Number(item.quantity || 1),
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartError, setCartError] = useState("");

  // Load cart from database
  const loadCart = useCallback(async () => {
    if (!sessionStorage.getItem("token")) {
      setCart([]);
      setCartError("");
      return;
    }

    try {
      setLoading(true);
      setCartError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: getHeaders(),
      });

      const data = await handleResponse(response);

      const items = Array.isArray(data)
        ? data
        : data.items ||
          data.cartItems ||
          data.content ||
          [];

      if (!Array.isArray(items)) {
        throw new Error("Invalid cart response from server.");
      }

      setCart(items.map(formatCartItem));

    } catch (error) {
      console.error("Load cart error:", error);
      setCartError(error.message);
      setCart([]);

    } finally {
      setLoading(false);
    }
  }, []);

  // Load cart after login
  useEffect(() => {
    loadCart();

    window.addEventListener("auth-changed", loadCart);

    return () => {
      window.removeEventListener("auth-changed", loadCart);
    };
  }, [loadCart]);

  // Add product to cart
  const addToCart = async (product) => {
    if (!product?.id) {
      throw new Error("Invalid product.");
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        productId: Number(product.id),
        quantity: 1,
      }),
    });

    await handleResponse(response);

    await loadCart();
  };

  // Remove product from cart
  const removeFromCart = async (productId) => {
    const item = cart.find(
      (cartItem) =>
        Number(cartItem.productId) === Number(productId)
    );

    if (!item) return;

    const response = await fetch(
      `${API_URL}/${item.cartItemId}`,
      {
        method: "DELETE",
        headers: getHeaders(),
      }
    );

    await handleResponse(response);

    await loadCart();
  };

  // Increase quantity
  const increaseQuantity = async (productId) => {
    const item = cart.find(
      (cartItem) =>
        Number(cartItem.productId) === Number(productId)
    );

    if (!item) return;

    const response = await fetch(
      `${API_URL}/${item.cartItemId}`,
      {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          quantity: item.quantity + 1,
        }),
      }
    );

    await handleResponse(response);

    await loadCart();
  };

  // Decrease quantity
  const decreaseQuantity = async (productId) => {
    const item = cart.find(
      (cartItem) =>
        Number(cartItem.productId) === Number(productId)
    );

    if (!item) return;

    if (item.quantity <= 1) {
      await removeFromCart(productId);
      return;
    }

    const response = await fetch(
      `${API_URL}/${item.cartItemId}`,
      {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          quantity: item.quantity - 1,
        }),
      }
    );

    await handleResponse(response);

    await loadCart();
  };

  // Clear cart after successful order
  const clearCart = () => {
    setCart([]);
  };

  // Total products
  const totalItems = cart.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  // Total price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) *
        Number(item.quantity || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        cartError,
        loadCart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
};
