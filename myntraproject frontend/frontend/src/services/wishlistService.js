
const API_URL = "http://localhost:8080/api/wishlist";

let wishlistCache = null;
let wishlistPromise = null;

async function wishlistRequest(url, options = {}) {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first");
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Wishlist request failed");
  }

  if (response.status === 204) return null;

  return response.json();
}

// Notify all product cards and wishlist page
function notifyWishlistUpdate() {
  window.dispatchEvent(new Event("wishlist-updated"));
}

// Get wishlist with shared cache
export async function getWishlist(forceRefresh = false) {
  if (!sessionStorage.getItem("token")) {
    wishlistCache = [];
    return [];
  }

  if (forceRefresh) {
    wishlistCache = null;
    wishlistPromise = null;
  }

  if (wishlistCache !== null) {
    return wishlistCache;
  }

  if (!wishlistPromise) {
    wishlistPromise = wishlistRequest(API_URL)
      .then((data) => {
        wishlistCache = Array.isArray(data) ? data : [];
        return wishlistCache;
      })
      .finally(() => {
        wishlistPromise = null;
      });
  }

  return wishlistPromise;
}

// Add product
export async function addToWishlist(productId) {
  const result = await wishlistRequest(API_URL, {
    method: "POST",
    body: JSON.stringify({
      productId: Number(productId),
    }),
  });

  if (wishlistCache !== null && result) {
    const alreadyExists = wishlistCache.some(
      (item) => Number(item.productId) === Number(productId)
    );

    if (!alreadyExists) {
      wishlistCache = [...wishlistCache, result];
    }
  }

  notifyWishlistUpdate();

  return result;
}

// Remove wishlist item
export async function removeFromWishlist(itemId) {
  await wishlistRequest(`${API_URL}/${itemId}`, {
    method: "DELETE",
  });

  if (wishlistCache !== null) {
    wishlistCache = wishlistCache.filter(
      (item) => Number(item.id) !== Number(itemId)
    );
  }

  notifyWishlistUpdate();
}

// Clear cache after login/logout
export function resetWishlistCache() {
  wishlistCache = null;
  wishlistPromise = null;
  notifyWishlistUpdate();
}
