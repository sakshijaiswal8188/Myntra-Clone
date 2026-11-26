
const API_URL = "http://localhost:8080/api/cart";

// Get JWT token after login
function getAuthHeaders() {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// 1. Add product to cart
export async function addToCart(productId, quantity = 1) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({
      productId,
      quantity,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      message || `Failed to add product (HTTP ${response.status}).`
    );
  }

  // Supports an empty response from the backend
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// 2. Get all cart items
export async function getCart() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      message || `Failed to load cart (HTTP ${response.status}).`
    );
  }

  return response.json();
}

// 3. Remove a product from cart
export async function removeFromCart(itemId) {
  const response = await fetch(`${API_URL}/${itemId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      message || `Failed to remove product (HTTP ${response.status}).`
    );
  }

  return true;
}
