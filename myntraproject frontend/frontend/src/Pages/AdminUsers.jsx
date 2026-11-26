
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiGrid,
  FiShoppingBag,
  FiPackage,
  FiClipboard,
  FiUsers,
  FiUser,
  FiMenu,
  FiX,
  FiRefreshCw,
  FiSearch,
  FiMail,
  FiPhone,
  FiShield,
} from "react-icons/fi";

import { getAdminUsers } from "../services/adminService";

import "./AdminUsers.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load registered users
  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const data = await getAdminUsers();

      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  // Identify administrator accounts
  function isAdmin(user) {
    return String(user.role || "").toUpperCase().includes("ADMIN");
  }

  // Calculate statistics
  const totalUsers = users.length;

  const totalAdmins = users.filter(isAdmin).length;

  const totalCustomers = users.filter((user) => !isAdmin(user)).length;

  // Search users
  const filteredUsers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return users;
    }

    return users.filter((user) => {
      return (
        String(user.name || "").toLowerCase().includes(search) ||
        String(user.email || "").toLowerCase().includes(search) ||
        String(user.phone || "").toLowerCase().includes(search) ||
        String(user.id || "").includes(search)
      );
    });
  }, [users, searchTerm]);

  // Close mobile sidebar
  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="admin-users-layout">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="admin-users-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`admin-users-sidebar ${
          sidebarOpen ? "show-sidebar" : ""
        }`}
      >

        {/* BRAND */}
        <div className="admin-users-brand">

          <div className="admin-users-logo">
            M
          </div>

          <div>
            <h2>MYNTRA</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            type="button"
            className="admin-users-close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <FiX />
          </button>

        </div>

        {/* SIDEBAR MENU */}
        <div className="admin-users-menu">

          <p className="admin-users-menu-heading">
            MAIN MENU
          </p>

          <Link
            to="/admin"
            className="admin-users-menu-link"
            onClick={closeSidebar}
          >
            <FiGrid />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin"
            className="admin-users-menu-link"
            onClick={closeSidebar}
          >
            <FiShoppingBag />
            <span>All Products</span>
          </Link>

          <p className="admin-users-menu-heading admin-users-store-heading">
            STORE
          </p>

          <Link
            to="/admin/inventory"
            className="admin-users-menu-link"
            onClick={closeSidebar}
          >
            <FiPackage />
            <span>Inventory</span>
          </Link>

          <Link
            to="/admin/orders"
            className="admin-users-menu-link"
            onClick={closeSidebar}
          >
            <FiClipboard />
            <span>Orders</span>
          </Link>

          <Link
            to="/admin/users"
            className="admin-users-menu-link active"
            onClick={closeSidebar}
          >
            <FiUsers />
            <span>Users</span>
          </Link>

        </div>

        {/* SIDEBAR BOTTOM */}
        <div className="admin-users-sidebar-bottom">

          <div className="admin-users-sidebar-profile">

            <div className="admin-users-avatar">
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
      <main className="admin-users-main">

        {/* TOP HEADER */}
        <header className="admin-users-topbar">

          <div className="admin-users-topbar-left">

            <button
              type="button"
              className="admin-users-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>

            <div>
              <p className="admin-users-subtitle">
                MYNTRA STORE MANAGEMENT
              </p>

              <h1>User Management</h1>
            </div>

          </div>

          <div className="admin-users-topbar-right">

            <button
              type="button"
              className="admin-users-refresh-btn"
              onClick={loadUsers}
              disabled={loading}
            >
              <FiRefreshCw
                className={loading ? "admin-users-spinning" : ""}
              />
              <span>Refresh</span>
            </button>

            <div className="admin-users-top-profile">

              <div className="admin-users-profile-icon">
                <FiUser />
              </div>

              <div>
                <strong>Admin</strong>
                <span>Administrator</span>
              </div>

            </div>

          </div>

        </header>

        {/* PAGE BODY */}
        <div className="admin-users-content">

          {/* WELCOME SECTION */}
          <section className="admin-users-welcome">

            <div>
              <h2>Registered Users 👋</h2>

              <p>
                View and manage customers registered in your Myntra store.
              </p>
            </div>

            <div className="admin-users-welcome-icon">
              <FiUsers />
            </div>

          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="admin-users-error" role="alert">
              {error}
            </div>
          )}

          {/* STATISTICS */}
          <section className="admin-users-stats">

            <div className="admin-users-stat-card">

              <div className="admin-users-stat-icon purple">
                <FiUsers />
              </div>

              <div>
                <p>Total Users</p>
                <h3>{loading ? "..." : totalUsers}</h3>
                <span>Registered accounts</span>
              </div>

            </div>

            <div className="admin-users-stat-card">

              <div className="admin-users-stat-icon green">
                <FiUser />
              </div>

              <div>
                <p>Total Customers</p>
                <h3>{loading ? "..." : totalCustomers}</h3>
                <span>Customer accounts</span>
              </div>

            </div>

            <div className="admin-users-stat-card">

              <div className="admin-users-stat-icon orange">
                <FiShield />
              </div>

              <div>
                <p>Administrators</p>
                <h3>{loading ? "..." : totalAdmins}</h3>
                <span>Admin accounts</span>
              </div>

            </div>

          </section>

          {/* USERS TABLE SECTION */}
          <section className="admin-users-table-section">

            <div className="admin-users-table-heading">

              <div>
                <h2>All Registered Users</h2>

                <p>
                  View customer details and account roles.
                </p>
              </div>

              <span className="admin-users-count">
                {filteredUsers.length} Users
              </span>

            </div>

            {/* SEARCH */}
            <div className="admin-users-search-wrapper">

              <FiSearch />

              <input
                type="text"
                placeholder="Search by name, email, phone or ID..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

            </div>

            {/* LOADING */}
            {loading ? (

              <div className="admin-users-empty">
                <FiRefreshCw className="admin-users-loading-icon" />
                <p>Loading registered users...</p>
              </div>

            ) : error ? (

              <div className="admin-users-empty">
                <FiUsers />
                <p>Unable to display users.</p>

                <button
                  type="button"
                  onClick={loadUsers}
                >
                  Try Again
                </button>
              </div>

            ) : filteredUsers.length === 0 ? (

              <div className="admin-users-empty">
                <FiUsers />

                <p>
                  {searchTerm
                    ? "No users match your search."
                    : "No registered users found."}
                </p>
              </div>

            ) : (

              <div className="admin-users-table-wrapper">

                <table className="admin-users-table">

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Email Address</th>
                      <th>Phone Number</th>
                      <th>Account Role</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (

                      <tr key={user.id}>

                        <td>
                          <span className="admin-users-id">
                            #{user.id}
                          </span>
                        </td>

                        <td>
                          <div className="admin-users-customer">

                            <div className="admin-users-customer-avatar">
                              {user.name
                                ? user.name.charAt(0).toUpperCase()
                                : "U"}
                            </div>

                            <strong>
                              {user.name || "Not available"}
                            </strong>

                          </div>
                        </td>

                        <td>
                          <div className="admin-users-contact">
                            <FiMail />
                            <span>
                              {user.email || "Not available"}
                            </span>
                          </div>
                        </td>

                        <td>
                          <div className="admin-users-contact">
                            <FiPhone />
                            <span>
                              {user.phone || "Not available"}
                            </span>
                          </div>
                        </td>

                        <td>
                          <span
                            className={`admin-users-role ${
                              isAdmin(user) ? "admin-role" : "customer-role"
                            }`}
                          >
                            {isAdmin(user) ? "ADMIN" : "CUSTOMER"}
                          </span>
                        </td>

                      </tr>

                    ))}
                  </tbody>

                </table>

              </div>

            )}

          </section>

          {/* FOOTER */}
          <footer className="admin-users-footer">
            © 2026 Myntra Admin Dashboard. All rights reserved.
          </footer>

        </div>

      </main>

    </div>
  );
}

export default AdminUsers;
