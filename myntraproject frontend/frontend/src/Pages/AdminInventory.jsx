
import React, { useEffect, useState } from "react";
import "./AdminInventory.css";

const API_URL = "http://localhost:8080/api/admin/products";

function AdminInventory() {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkQuantity, setBulkQuantity] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [bulkUpdating, setBulkUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
  });

  const loadInventory = async () => {
    try {
      setLoading(true);
      setError("");

      const [inventoryResponse, lowStockResponse] = await Promise.all([
        fetch(`${API_URL}/inventory`, { headers: getHeaders() }),
        fetch(`${API_URL}/inventory/low-stock?threshold=5`, {
          headers: getHeaders(),
        }),
      ]);

      if (!inventoryResponse.ok || !lowStockResponse.ok) {
        throw new Error("Unable to load inventory. Check your admin login.");
      }

      const inventoryData = await inventoryResponse.json();
      const lowStockData = await lowStockResponse.json();

      setProducts(inventoryData);
      setLowStock(lowStockData);

      const initialQuantities = {};
      inventoryData.forEach((product) => {
        initialQuantities[product.id] = product.stock ?? 0;
      });

      setQuantities(initialQuantities);
      setSelectedIds((previous) =>
        previous.filter((id) => inventoryData.some((p) => p.id === id))
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleQuantityChange = (id, value) => {
    setQuantities((previous) => ({
      ...previous,
      [id]: value,
    }));
  };

  const updateStock = async (id) => {
    const quantity = Number(quantities[id]);

    if (
      quantities[id] === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("Enter a valid stock quantity (0 or more).");
      return;
    }

    try {
      setUpdatingId(id);
      setError("");
      setMessage("");

      const response = await fetch(
        `${API_URL}/inventory/${id}/stock?quantity=${quantity}`,
        {
          method: "PUT",
          headers: getHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error(`Stock update failed for ${id}.`);
      }

      setMessage("Stock updated successfully!");
      await loadInventory();
    } catch (err) {
      setError(err.message || "Unable to update stock.");
    } finally {
      setUpdatingId(null);
    }
  };

  const toggleProduct = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === products.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map((product) => product.id));
    }
  };

  const updateSelectedStock = async () => {
    const quantity = Number(bulkQuantity);

    if (selectedIds.length === 0) {
      setError("Please select at least one product.");
      return;
    }

    if (
      bulkQuantity === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("Enter a valid bulk stock quantity (0 or more).");
      return;
    }

    try {
      setBulkUpdating(true);
      setError("");
      setMessage("");

      const results = await Promise.allSettled(
        selectedIds.map((id) =>
          fetch(
            `${API_URL}/inventory/${id}/stock?quantity=${quantity}`,
            {
              method: "PUT",
              headers: getHeaders(),
            }
          ).then((response) => {
            if (!response.ok) {
              throw new Error(`Failed to update product ${id}`);
            }
            return response;
          })
        )
      );

      const successCount = results.filter(
        (result) => result.status === "fulfilled"
      ).length;

      const failedCount = results.length - successCount;

      setSelectedIds([]);
      setBulkQuantity("");

      if (failedCount === 0) {
        setMessage(`${successCount} products updated successfully!`);
      } else {
        setError(
          `${successCount} products updated, but ${failedCount} failed. Please retry the failed products.`
        );
      }

      await loadInventory();
    } catch (err) {
      setError(err.message || "Bulk update failed.");
    } finally {
      setBulkUpdating(false);
    }
  };

  const totalProducts = products.length;
  const totalStock = products.reduce(
    (total, product) => total + (product.stock ?? 0),
    0
  );

  if (loading) {
    return (
      <div className="inventory-page">
        <div className="inventory-loading">Loading inventory...</div>
      </div>
    );
  }

  return (
    <div className="inventory-page">
      <div className="inventory-header">
        <div>
          <p className="inventory-eyebrow">ADMIN MANAGEMENT</p>
          <h1>Inventory Management</h1>
          <p className="inventory-subtitle">
            Track product availability and manage stock quantities.
          </p>
        </div>

        <button className="inventory-refresh" onClick={loadInventory}>
          ↻ Refresh
        </button>
      </div>

      {message && <div className="inventory-success">{message}</div>}
      {error && <div className="inventory-error">{error}</div>}

      <div className="inventory-stats">
        <div className="inventory-stat-card">
          <span className="inventory-stat-icon">📦</span>
          <div>
            <p>Total Products</p>
            <h2>{totalProducts}</h2>
          </div>
        </div>

        <div className="inventory-stat-card">
          <span className="inventory-stat-icon">🏷️</span>
          <div>
            <p>Total Stock Units</p>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="inventory-stat-card warning-card">
          <span className="inventory-stat-icon">⚠️</span>
          <div>
            <p>Low Stock Products</p>
            <h2>{lowStock.length}</h2>
          </div>
        </div>
      </div>

      <div className="inventory-table-card">
        <div className="inventory-table-heading">
          <div>
            <h2>Product Inventory</h2>
            <p>Update the available quantity for each product.</p>
          </div>
          <span className="inventory-count">
            {totalProducts} Products
          </span>
        </div>

        {/* Bulk Stock Update */}
        <div className="bulk-stock-panel">
          <div className="bulk-stock-info">
            <strong>Bulk Stock Update</strong>
            <span>
              {selectedIds.length} product(s) selected
            </span>
          </div>

          <div className="bulk-stock-controls">
            <input
              type="number"
              min="0"
              step="1"
              placeholder="Enter stock quantity"
              value={bulkQuantity}
              onChange={(e) => setBulkQuantity(e.target.value)}
            />

            <button
              onClick={updateSelectedStock}
              disabled={bulkUpdating || selectedIds.length === 0}
            >
              {bulkUpdating ? "Updating..." : "Update Selected"}
            </button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="inventory-empty">
            No products found in inventory.
          </div>
        ) : (
          <div className="inventory-table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={
                        products.length > 0 &&
                        selectedIds.length === products.length
                      }
                      onChange={toggleSelectAll}
                      aria-label="Select all products"
                    />
                  </th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Current Stock</th>
                  <th>Stock Status</th>
                  <th>Update Quantity</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const stock = product.stock ?? 0;
                  const isLowStock = stock <= 5;

                  return (
                    <tr key={product.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(product.id)}
                          onChange={() => toggleProduct(product.id)}
                          aria-label={`Select ${product.name}`}
                        />
                      </td>

                      <td>
                        <div className="inventory-product">
                          {product.image ? (
                            <img src={product.image} alt={product.name} />
                          ) : (
                            <div className="inventory-no-image">IMG</div>
                          )}

                          <div>
                            <strong>{product.name}</strong>
                            <span>{product.brand}</span>
                          </div>
                        </div>
                      </td>

                      <td>{product.category}</td>
                      <td>
                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                      </td>
                      <td><strong>{stock}</strong></td>

                      <td>
                        <span
                          className={`inventory-status ${
                            isLowStock ? "low" : "available"
                          }`}
                        >
                          {isLowStock ? "Low Stock" : "In Stock"}
                        </span>
                      </td>

                      <td>
                        <div className="inventory-update-control">
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={quantities[product.id] ?? ""}
                            onChange={(e) =>
                              handleQuantityChange(product.id, e.target.value)
                            }
                          />

                          <button
                            onClick={() => updateStock(product.id)}
                            disabled={
                              updatingId === product.id || bulkUpdating
                            }
                          >
                            {updatingId === product.id ? "Saving..." : "Save"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminInventory;
