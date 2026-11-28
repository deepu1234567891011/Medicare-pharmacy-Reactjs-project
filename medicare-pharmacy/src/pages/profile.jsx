
import React from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  // Get registered user details
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Medicare User",
    email: "user@example.com",
    phone: "Not provided",
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">👤</div>

        <h1>My Profile</h1>
        <p>Manage your account information</p>

        <div className="profile-details">
          <div className="profile-field">
            <label>Full Name</label>
            <h3>{user.name}</h3>
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <h3>{user.email}</h3>
          </div>

          <div className="profile-field">
            <label>Phone Number</label>
            <h3>{user.phone}</h3>
          </div>
        </div>

        <div className="profile-actions">
          <button onClick={() => navigate("/orders")}>
            My Orders
          </button>

          <button onClick={() => navigate("/wishlist")}>
            My Wishlist ❤️
          </button>

          <button onClick={() => navigate("/cart")}>
            My Cart 🛒
          </button>

          <button
            className="profile-logout"
            onClick={() => navigate("/logout")}
          >
            Logout
          </button>
        </div>

        <button
          className="profile-home-btn"
          onClick={() => navigate("/home")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Profile;
