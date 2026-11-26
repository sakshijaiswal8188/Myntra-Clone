import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBox,
  FaHeart,
  FaShoppingBag,
  FaLock,
  FaSignOutAlt,
  FaEdit,
  FaSave,
  FaTimes
} from "react-icons/fa";

import "./Profile.css";

const API_URL = "http://localhost:8080/api/users/profile";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: ""
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token =
    sessionStorage.getItem("token") ||
    localStorage.getItem("token");

  // LOAD USER PROFILE
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Unable to load profile.");
      }

      const data = await response.json();

      const profileData = {
        name: data.name || data.fullName || "",
        email: data.email || "",
        phone: data.phone || data.mobile || ""
      };

      setUser(profileData);
      setFormData({
        name: profileData.name,
        phone: profileData.phone
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // SAVE PROFILE
  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone
        })
      });

      if (!response.ok) {
        throw new Error("Profile update failed.");
      }

      const updatedData = await response.json();

      const updatedUser = {
        name: updatedData.name || updatedData.fullName || formData.name,
        email: updatedData.email || user.email,
        phone: updatedData.phone || updatedData.mobile || formData.phone
      };

      setUser(updatedUser);
      setFormData({
        name: updatedUser.name,
        phone: updatedUser.phone
      });

      setEditing(false);
      setMessage("Profile updated successfully!");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setFormData({
      name: user.name,
      phone: user.phone
    });

    setEditing(false);
    setError("");
  };

  // LOGOUT
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-changed"));
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner-border text-danger"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">

      {/* PROFILE HEADER */}

      <div className="profile-header">
        <div className="profile-avatar">
          <FaUser />
        </div>

        <div>
          <h2>Hello, {user.name || "User"}!</h2>
          <p>Welcome to your Myntra account</p>
        </div>
      </div>

      <div className="profile-container">

        {/* SIDEBAR */}

        <aside className="profile-sidebar">

          <h3>ACCOUNT</h3>

          <Link to="/profile" className="profile-menu active">
            <FaUser /> My Profile
          </Link>

          <Link to="/orders" className="profile-menu">
            <FaBox /> My Orders
          </Link>

          <Link to="/wishlist" className="profile-menu">
            <FaHeart /> My Wishlist
          </Link>

          <Link to="/cart" className="profile-menu">
            <FaShoppingBag /> My Bag
          </Link>

          <div className="profile-menu logout-menu" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </div>

        </aside>

        {/* PROFILE DETAILS */}

        <main className="profile-content">

          <div className="profile-content-heading">
            <div>
              <h3>Personal Information</h3>
              <p>Manage your personal details</p>
            </div>

            {!editing && (
              <button
                className="profile-edit-btn"
                onClick={() => {
                  setEditing(true);
                  setMessage("");
                  setError("");
                }}
              >
                <FaEdit /> Edit
              </button>
            )}
          </div>

          {message && (
            <div className="profile-success">
              {message}
            </div>
          )}

          {error && (
            <div className="profile-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSave}>

            <div className="profile-form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={editing ? formData.name : user.name}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your full name"
              />
            </div>

            <div className="profile-form-group">
              <label>Email Address</label>

              <input
                type="email"
                value={user.email}
                disabled
              />

              <small>Email cannot be changed here.</small>
            </div>

            <div className="profile-form-group">
              <label>Mobile Number</label>

              <input
                type="tel"
                name="phone"
                maxLength="10"
                value={editing ? formData.phone : user.phone}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter mobile number"
              />
            </div>

            {editing && (
              <div className="profile-actions">

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  <FaSave />
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  <FaTimes /> Cancel
                </button>

              </div>
            )}

          </form>

          {/* ACCOUNT SHORTCUTS */}

          <div className="profile-shortcuts">
            <h3>Account Shortcuts</h3>

            <div className="profile-shortcut-grid">

              <Link to="/orders">
                <FaBox />
                <span>My Orders</span>
              </Link>

              <Link to="/wishlist">
                <FaHeart />
                <span>My Wishlist</span>
              </Link>

              <Link to="/cart">
                <FaShoppingBag />
                <span>My Bag</span>
              </Link>

            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Profile;