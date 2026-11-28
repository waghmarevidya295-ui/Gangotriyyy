import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/admin/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        // Save login information
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminUsername", data.username);

        // Save JWT tokens
        localStorage.setItem("adminAccessToken", data.access);
        localStorage.setItem("adminRefreshToken", data.refresh);

        // Go to dashboard
        navigate("/admin-dashboard");

      } else {

        setError(
          data.error || "Invalid username or password."
        );

      }

    } catch (error) {

      setError(
        "Unable to connect to backend server."
      );

    }
  };

  return (
    <div className="admin-login-page">

      <div className="admin-login-box">

        <img
          src="/images/logo.png"
          alt="Gangotri Nursery"
          className="admin-login-logo"
        />

        <p className="admin-login-label">
          GANGOTRI NURSERY
        </p>

        <h1>Admin Login</h1>

        <p className="admin-login-subtitle">
          Login to manage customer enquiries
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Login →
          </button>

        </form>

        {error && (
          <p className="admin-login-error">
            ❌ {error}
          </p>
        )}

      </div>

    </div>
  );
}

export default AdminLogin;