
const API_URL = "http://localhost:8080/api/products";

// Get all products
export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  return response.json();
}

// Search products
export async function searchProducts(keyword) {
  const response = await fetch(
    `${API_URL}/search?keyword=${encodeURIComponent(keyword)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search products");
  }

  return response.json();
}
