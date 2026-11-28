
import React, { useState } from "react";
import { Link } from "react-router-dom";
import homeImage from "../assets/medicare-home.png";

function Home() {
  const [search, setSearch] = useState("");

  const categories = [
    { id: 1, name: "Medicines", icon: "💊" },
    { id: 2, name: "Vitamins", icon: "💉" },
    { id: 3, name: "Baby Care", icon: "🍼" },
    { id: 4, name: "Personal Care", icon: "🧴" },
    { id: 5, name: "Health Devices", icon: "🩺" },
    { id: 6, name: "First Aid", icon: "🩹" }
  ];

  const products = [
    {
      id: 1,
      name: "Vitamin C Tablets",
      price: 250,
      image: "https://placehold.co/300x200?text=Vitamin+C"
    },
    {
      id: 2,
      name: "Health Supplement",
      price: 450,
      image: "https://placehold.co/300x200?text=Supplement"
    },
    {
      id: 3,
      name: "First Aid Kit",
      price: 350,
      image: "https://placehold.co/300x200?text=First+Aid"
    },
    {
      id: 4,
      name: "Digital Thermometer",
      price: 199,
      image: "https://placehold.co/300x200?text=Thermometer"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2>💊 Medicare</h2>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/wishlist">Wishlist ❤️</Link>
          <Link to="/cart">Cart 🛒</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/logout">Logout</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>

          <p>
            Get genuine healthcare products and medicines
            delivered to your doorstep.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src={homeImage}
            alt="Medicare Healthcare"
          />
        </div>

      </section>

      {/* Search Bar */}
      <section className="search-section">
        <h2>Find Your Medicines</h2>

        <input
          type="text"
          placeholder="Search medicines or products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2>Shop By Categories</h2>

        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <span>{category.icon}</span>
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <h2>Featured Products</h2>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.name}
                />

                <h3>{product.name}</h3>
                <p>₹{product.price}</p>

                <Link to="/products" className="product-btn">
                  View Product
                </Link>
              </div>
            ))
          ) : (
            <p>No products found!</p>
          )}
        </div>
      </section>

      {/* Special Offers */}
      <section className="offers-section">
        <h2>Special Offers</h2>

        <p>
          Take care of your health with exciting offers!
        </p>

        <h3>Up to 20% OFF on Healthcare Essentials</h3>

        <Link to="/products" className="shop-btn">
          Explore Offers
        </Link>
      </section>

      {/* Why Choose Medicare */}
      <section className="features-section">
        <h2>Why Choose Medicare?</h2>

        <div className="features-grid">

          <div className="feature-card">
            <span>✔️</span>
            <h3>Genuine Products</h3>
            <p>Quality healthcare products.</p>
          </div>

          <div className="feature-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Medicines delivered to your home.</p>
          </div>

          <div className="feature-card">
            <span>🔒</span>
            <h3>Secure Payments</h3>
            <p>Safe and secure checkout experience.</p>
          </div>

          <div className="feature-card">
            <span>💚</span>
            <h3>Customer Support</h3>
            <p>We care about your health.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>💊 Medicare</h2>

        <p>Your Health, Our Priority.</p>

        <div>
          <Link to="/home">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/profile">Contact</Link>
          <Link to="/profile">About Us</Link>
        </div>

        <p>© 2026 Medicare. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
