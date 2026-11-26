
const API_URL = "http://localhost:8080/api/admin/products";
const ORDERS_API_URL = "http://localhost:8080/api/admin/orders";
const USERS_API_URL = "http://localhost:8080/api/admin/users";

// =====================================
// COMMON HEADERS
// =====================================

function getHeaders() {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Please log in before accessing the admin dashboard.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// =====================================
// COMMON RESPONSE HANDLER
// =====================================

async function handleResponse(response) {
  if (response.status === 401) {
    throw new Error("Unauthorized. Please log in again.");
  }

  if (response.status === 403) {
    throw new Error(
      "Access denied. Only administrators can perform this action."
    );
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// =====================================
// PRODUCT MANAGEMENT
// =====================================

// Get all products
export async function getAdminProducts() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getHeaders(),
  });

  return handleResponse(response);
}

// Add product
export async function addProduct(product) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(product),
  });

  return handleResponse(response);
}

// Update product
export async function updateProduct(id, product) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(product),
  });

  return handleResponse(response);
}

// Delete product
export async function deleteProduct(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  return handleResponse(response);
}

// =====================================
// ORDER MANAGEMENT
// =====================================

// Get all customer orders
export async function getAdminOrders() {
  const response = await fetch(ORDERS_API_URL, {
    method: "GET",
    headers: getHeaders(),
  });

  return handleResponse(response);
}

// Get order by ID
export async function getAdminOrderById(id) {
  const response = await fetch(`${ORDERS_API_URL}/${id}`, {
    method: "GET",
    headers: getHeaders(),
  });

  return handleResponse(response);
}

// Update order status
export async function updateAdminOrderStatus(id, status) {
  const response = await fetch(`${ORDERS_API_URL}/${id}/status`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });

  return handleResponse(response);
}

// =====================================
// USER MANAGEMENT
// =====================================

// Get all registered users
export async function getAdminUsers() {
  const response = await fetch(USERS_API_URL, {
    method: "GET",
    headers: getHeaders(),
  });

  return handleResponse(response);
}
