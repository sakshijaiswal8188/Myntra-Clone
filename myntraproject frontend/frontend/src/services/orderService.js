
const API_URL = "http://localhost:8080/api/orders";

function getHeaders() {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Please log in before placing an order.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function handleResponse(response, defaultMessage) {
  const responseText = await response.text();

  let data = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { message: responseText };
  }

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error(
        data.message ||
        data.detail ||
        data.error ||
        "Bad Request: Check the order details and backend validation."
      );
    }

    if (response.status === 401) {
      throw new Error("Session expired. Please login again.");
    }

    if (response.status === 403) {
      throw new Error("Access denied. Check your login permissions.");
    }

    throw new Error(
      data.message || data.error || defaultMessage
    );
  }

  return data;
}

// Place Order
export async function placeOrder(address) {
  if (!address || !address.trim()) {
    throw new Error("Please enter your delivery address.");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      address: address.trim(),
    }),
  });

  return handleResponse(response, "Order failed");
}

// Get all logged-in user's orders
export async function getMyOrders() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getHeaders(),
  });

  return handleResponse(response, "Unable to load orders");
}

// Get order by ID
export async function getOrderById(id) {
  const response = await fetch(
    `${API_URL}/${encodeURIComponent(id)}`,
    {
      method: "GET",
      headers: getHeaders(),
    }
  );

  return handleResponse(response, "Unable to load order");
}
