
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const API_URL = "http://localhost:8080/api/auth/login";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const responseText = await response.text();

      let result = null;

      if (responseText) {
        try {
          result = JSON.parse(responseText);
        } catch {
          result = null;
        }
      }

      if (!response.ok) {
        const message =
          result?.message ||
          result?.error ||
          (response.status === 401
            ? "Invalid email or password."
            : response.status === 403
              ? "Access forbidden (403). Check the backend security configuration and server logs."
              : `Login failed. HTTP status: ${response.status}.`);

        throw new Error(message);
      }

      if (!result?.token) {
        throw new Error(
          "Login succeeded, but the backend response did not contain a token."
        );
      }

      const role = result.role || result.roles;
      const normalizedRole = Array.isArray(role) ? role[0] : role;

      if (!normalizedRole) {
        throw new Error("The backend response is missing the user role.");
      }

      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem("role", normalizedRole);
      window.dispatchEvent(new Event("auth-changed"));
      
      if (
        normalizedRole === "ROLE_ADMIN" ||
        normalizedRole === "ADMIN"
      ) {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      if (error instanceof TypeError) {
        setError(
          "Cannot connect to the backend. Check that Spring Boot is running on port 8080."
        );
      } else {
        setError(error.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Login to your Myntra account
        </p>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "LOGIN"}
          </button>
        </form>

        <p className="signup-link">
          Don't have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
