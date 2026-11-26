
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

const API_URL = "http://localhost:8080/api/auth/register";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    // Name should contain only alphabets and spaces
    if (name === "name" && !/^[a-zA-Z ]*$/.test(value)) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setError("");
  }

  // Validate all fields
  function validateForm() {
    let newErrors = {};

    const name = form.name.trim();
    const email = form.email.trim();
    const password = form.password;

    // Name validation
    if (!name) {
      newErrors.name = "Name is required.";
    } else if (!/^[a-zA-Z ]+$/.test(name)) {
      newErrors.name = "Name must contain only alphabets.";
    } else if (name.length < 3 || name.length > 50) {
      newErrors.name = "Name must contain 3 to 50 characters.";
    }

    // Email validation
    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8 || password.length > 100) {
      newErrors.password =
        "Password must contain 8 to 100 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const responseText = await response.text();

      let result = {};

      if (responseText) {
        try {
          result = JSON.parse(responseText);
        } catch {
          result = { message: responseText };
        }
      }

      if (!response.ok) {
        let message =
          result.message ||
          result.error ||
          result.detail;

        if (response.status === 409) {
          message =
            message ||
            "This email is already registered. Please log in.";
        } else if (response.status === 400) {
          message =
            message ||
            "Invalid registration details. Please check your inputs.";
        } else if (response.status === 401) {
          message =
            message ||
            "Registration was rejected by the security configuration.";
        } else if (response.status === 403) {
          message =
            message ||
            "Access denied. Check your backend security and CORS settings.";
        } else if (response.status >= 500) {
          message =
            message ||
            "Server error. Check the Spring Boot console.";
        }

        throw new Error(
          message || `Registration failed (HTTP ${response.status}).`
        );
      }

      // Save authentication details
      if (result.token) {
        sessionStorage.setItem("token", result.token);
      }

      if (result.role) {
        sessionStorage.setItem("role", result.role);
      }

      setSuccess("Registration successful!");

      if (result.token) {
        navigate("/", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }

    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          "Cannot connect to the backend. Make sure Spring Boot is running on port 8080 and CORS is configured."
        );
      } else {
        setError(err.message || "Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-heading">
          <h2>Create Your Account</h2>
          <p className="signup-subtitle">
            Join Myntra and discover your style
          </p>
        </div>

        {error && (
          <div className="signup-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="signup-success" role="status">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={50}
              aria-invalid={!!errors.name}
            />

            {errors.name && (
              <small className="field-error">
                {errors.name}
              </small>
            )}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="signup-email">
              Email Address
            </label>

            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              aria-invalid={!!errors.email}
            />

            {errors.email && (
              <small className="field-error">
                {errors.email}
              </small>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="signup-password">
              Password
            </label>

            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password (min. 8 characters)"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              aria-invalid={!!errors.password}
            />

            {errors.password && (
              <small className="field-error">
                {errors.password}
              </small>
            )}
          </div>

          <button
            type="submit"
            className="signup-button"
            disabled={loading}
          >
            {loading ? "Creating account..." : "SIGN UP"}
          </button>

        </form>

        <p className="signup-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
