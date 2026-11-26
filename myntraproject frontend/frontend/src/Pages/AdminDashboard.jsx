
import React, { useEffect, useState } from "react";

import {
  FiGrid,
  FiShoppingBag,
  FiPlusCircle,
  FiRefreshCw,
  FiPackage,
  FiLayers,
  FiUser,
  FiMenu,
  FiX,
  FiClipboard,
  FiUsers,
} from "react-icons/fi";

import {
  getAdminProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/adminService";

import "./AdminDashboard.css";

const emptyProduct = {
  brand: "",
  name: "",
  price: "",
  category: "",
  image: "",
};

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load products
  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const data = await getAdminProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // Calculate total categories
  const totalCategories = new Set(
    products
      .map((product) => product.category)
      .filter(Boolean)
  ).size;

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Reset form
  function resetForm() {
    setFormData(emptyProduct);
    setEditingId(null);
  }

  // Add or update product
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const price = Number(formData.price);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a price greater than zero.");
      return;
    }

    const product = {
      ...formData,
      price,
    };

    setSaving(true);

    try {
      if (editingId !== null) {
        await updateProduct(editingId, product);
        setMessage("Product updated successfully.");
      } else {
        await addProduct(product);
        setMessage("Product added successfully.");
      }

      resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  }

  // Edit product
  function handleEdit(product) {
    setEditingId(product.id);

    setFormData({
      brand: product.brand ?? "",
      name: product.name ?? "",
      price: String(product.price ?? ""),
      category: product.category ?? "",
      image: product.image ?? "",
    });

    setError("");
    setMessage("");

    document.getElementById("admin-product-form")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // Delete product
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await deleteProduct(id);

      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Product deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete product.");
    }
  }

  // Close mobile sidebar
  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="admin-layout">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "show-sidebar" : ""
        }`}
      >

        {/* BRAND */}
        <div className="admin-sidebar-brand">

          <div className="admin-brand-logo">
            M
          </div>

          <div>
            <h2>MYNTRA</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            className="admin-close-sidebar"
            onClick={closeSidebar}
            type="button"
            aria-label="Close menu"
          >
            <FiX />
          </button>

        </div>

        {/* SIDEBAR MENU */}
        <div className="admin-sidebar-menu">

          <p className="admin-menu-heading">
            MAIN MENU
          </p>

          {/* DASHBOARD */}
          <a
            href="#admin-dashboard-home"
            className="admin-menu-link active"
            onClick={closeSidebar}
          >
            <FiGrid />
            <span>Dashboard</span>
          </a>

          {/* ALL PRODUCTS */}
          <a
            href="#admin-products"
            className="admin-menu-link"
            onClick={closeSidebar}
          >
            <FiShoppingBag />
            <span>All Products</span>
          </a>

          {/* ADD PRODUCT */}
          <a
            href="#admin-product-form"
            className="admin-menu-link"
            onClick={closeSidebar}
          >
            <FiPlusCircle />
            <span>Add Product</span>
          </a>

          {/* STORE SECTION */}
          <p className="admin-menu-heading admin-menu-second-heading">
            STORE
          </p>

          {/* INVENTORY */}
          <a
            href="/admin/inventory"
            className="admin-menu-link"
            onClick={closeSidebar}
          >
            <FiPackage />
            <span>Inventory</span>
          </a>

          {/* ORDERS */}
          <a
            href="/admin/orders"
            className="admin-menu-link"
            onClick={closeSidebar}
          >
            <FiClipboard />
            <span>Orders</span>
          </a>

          {/* USERS */}
          <a
            href="/admin/users"
            className="admin-menu-link"
            onClick={closeSidebar}
          >
            <FiUsers />
            <span>Users</span>
          </a>

        </div>

        {/* SIDEBAR BOTTOM */}
        <div className="admin-sidebar-bottom">

          <div className="admin-sidebar-user">

            <div className="admin-user-avatar">
              <FiUser />
            </div>

            <div>
              <h4>Administrator</h4>
              <span>Store Manager</span>
            </div>

          </div>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main-content">

        {/* TOP HEADER */}
        <header className="admin-topbar">

          <div className="admin-topbar-left">

            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>

            <div>
              <p className="admin-topbar-subtitle">
                MYNTRA STORE MANAGEMENT
              </p>

              <h1>Admin Dashboard</h1>
            </div>

          </div>

          <div className="admin-topbar-right">

            <button
              type="button"
              className="admin-refresh-btn"
              onClick={loadProducts}
              disabled={loading}
            >
              <FiRefreshCw
                className={loading ? "admin-spinning" : ""}
              />
              <span>Refresh</span>
            </button>

            <div className="admin-topbar-profile">

              <div className="admin-profile-avatar">
                <FiUser />
              </div>

              <div className="admin-profile-details">
                <strong>Admin</strong>
                <span>Administrator</span>
              </div>

            </div>

          </div>

        </header>

        {/* DASHBOARD BODY */}
        <div
          className="admin-content-body"
          id="admin-dashboard-home"
        >

          {/* WELCOME SECTION */}
          <section className="admin-welcome-section">

            <div>
              <h2>
                Welcome to Myntra Admin 👋
              </h2>

              <p>
                Manage your products and keep your online store updated.
              </p>
            </div>

          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div
              className="admin-alert admin-error"
              role="alert"
            >
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {message && (
            <div
              className="admin-alert admin-success"
              role="status"
            >
              {message}
            </div>
          )}

          {/* STATISTICS */}
          <section className="admin-stats-grid">

            <div className="admin-stat-card">

              <div className="admin-stat-icon purple">
                <FiShoppingBag />
              </div>

              <div>
                <p>Total Products</p>
                <h3>{loading ? "..." : products.length}</h3>
                <span>Products in your store</span>
              </div>

            </div>

            <div className="admin-stat-card">

              <div className="admin-stat-icon orange">
                <FiLayers />
              </div>

              <div>
                <p>Total Categories</p>
                <h3>{loading ? "..." : totalCategories}</h3>
                <span>Product categories</span>
              </div>

            </div>

            <div className="admin-stat-card">

              <div className="admin-stat-icon green">
                <FiPackage />
              </div>

              <div>
                <p>Inventory Status</p>
                <h3>{loading ? "..." : "Active"}</h3>
                <span>Product management</span>
              </div>

            </div>

          </section>

          {/* ADD PRODUCT FORM */}
          <section
            className="admin-form-section"
            id="admin-product-form"
          >

            <div className="admin-section-heading">

              <div>
                <h2>
                  {editingId !== null
                    ? "Edit Product"
                    : "Add New Product"}
                </h2>

                <p>
                  {editingId !== null
                    ? "Update the selected product details."
                    : "Enter product information to add it to your store."}
                </p>
              </div>

            </div>

            <form
              className="admin-product-form"
              onSubmit={handleSubmit}
            >

              <div className="admin-form-grid">

                <label>
                  Brand Name

                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    placeholder="e.g. Roadster"
                    maxLength={100}
                    required
                  />
                </label>

                <label>
                  Product Name

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Men Casual T-Shirt"
                    maxLength={200}
                    required
                  />
                </label>

                <label>
                  Price (₹)

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="599"
                    min="0.01"
                    step="0.01"
                    required
                  />
                </label>

                <label>
                  Category

                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g. Men"
                    maxLength={100}
                    required
                  />
                </label>

                <label className="admin-image-field">
                  Product Image URL

                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/product.jpg"
                    maxLength={1000}
                    required
                  />
                </label>

              </div>

              {/* IMAGE PREVIEW */}
              {formData.image && (
                <div className="admin-image-preview">

                  <p>Image Preview</p>

                  <img
                    src={formData.image}
                    alt="Product preview"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    onLoad={(event) => {
                      event.currentTarget.style.display = "block";
                    }}
                  />

                </div>
              )}

              {/* FORM BUTTONS */}
              <div className="admin-form-actions">

                <button
                  type="submit"
                  className="admin-primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                    ? "Update Product"
                    : "Add Product"}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={resetForm}
                    disabled={saving}
                  >
                    Cancel Edit
                  </button>
                )}

              </div>

            </form>

          </section>

          {/* ALL PRODUCTS */}
          <section
            className="admin-products-section"
            id="admin-products"
          >

            <div className="admin-products-heading">

              <div>
                <h2>All Products</h2>
                <p>Manage your store product inventory.</p>
              </div>

              <span className="admin-product-count">
                {products.length} Products
              </span>

            </div>

            {loading ? (

              <p className="admin-empty">
                Loading products...
              </p>

            ) : products.length === 0 ? (

              <p className="admin-empty">
                No products found. Add your first product.
              </p>

            ) : (

              <div className="admin-products-grid">

                {products.map((product) => (

                  <article
                    className="admin-product-card"
                    key={product.id}
                  >

                    <div className="admin-product-image-wrapper">

                      <img
                        className="admin-product-image"
                        src={product.image}
                        alt={product.name}
                        onError={(event) => {
                          event.currentTarget.style.visibility = "hidden";
                        }}
                      />

                    </div>

                    <div className="admin-product-info">

                      <p className="admin-product-brand">
                        {product.brand}
                      </p>

                      <h3>{product.name}</h3>

                      <p className="admin-product-category">
                        Category: {product.category}
                      </p>

                      <p className="admin-product-price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </p>

                      <div className="admin-product-actions">

                        <button
                          type="button"
                          className="admin-edit-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </section>

          {/* FOOTER */}
          <footer className="admin-footer">
            <p>
              © 2026 Myntra Admin Dashboard. All rights reserved.
            </p>
          </footer>

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;
