import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    LoginPassword: ""
  });

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5124/api/Auth/login",
        {
          email: form.email,
          LoginPassword: form.LoginPassword
        }
      );

      alert("Login Success!");

      // Save returned user data
      localStorage.setItem("user", JSON.stringify(res.data));

    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="card">
        <h2>Pocket Application</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, LoginPassword: e.target.value })
          }
        />

        <button onClick={handleLogin}>
          Sign In →
        </button>
      </div>
    </div>
  );
};

export default Login;
