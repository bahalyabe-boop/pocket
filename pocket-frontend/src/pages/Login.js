import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import growthIllustration from "../assets/growth-illustration.png";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [LoginPassword, setLoginPassword] = useState("");
  const [error, setError] = useState("");

  // Validation logic outside handleSubmit
  const isFormValid = email.includes("@") && LoginPassword.length >= 3;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ Debugging step
  console.log("API URL:", process.env.REACT_APP_API_URL);
  console.log("Submitting login:", { email, LoginPassword });

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/Auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, LoginPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // Save user info
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("fullName", data.fullName);
      localStorage.setItem("roleId", data.roleId);

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      setError("Network error. Check API server.");
    }
  };

  return (
    <div className="login-container">
      {/* Left Panel with Illustration */}
      <div className="login-left">
        <img
          src={growthIllustration}
          alt="Financial Growth Illustration"
          className="login-illustration"
        />
      </div>

      {/* Right Panel with Login Form */}
      <div className="login-right">
        <div className="card">
          <h2>Hello!</h2>
          <p>Sign Up to Get Started</p>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={LoginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />

            {/* Button disabled until form is valid */}
            <button type="submit" disabled={!isFormValid}>
              Login
            </button>
          </form>

          <p className="forgot-password">Forgot Password</p>
        </div>
      </div>
    </div>
  );
}

export default Login;