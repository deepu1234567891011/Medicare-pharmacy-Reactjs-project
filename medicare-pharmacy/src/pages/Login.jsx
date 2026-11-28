
import React, { useState } from "react";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      setMessage("Login successful!");
      console.log(formData);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Medicare</h1>

        <p className="login-subtitle">
          Welcome Back! Login to your account
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <button type="submit">
            Login
          </button>

        </form>

        {message && (
          <p className="login-message">{message}</p>
        )}

        <p className="register-link">
          Don't have an account? <a href="/register">Register</a>
        </p>

      </div>

    </div>
  );
}

export default Login;
