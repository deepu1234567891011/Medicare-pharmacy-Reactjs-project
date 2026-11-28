
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import vitaminC from "../assets/Vitamin C Tablets.png";
import supplement from "../assets/Health Supplement.png";
import sanitizer from "../assets/Hand Sanitizer.png";
import babyLotion from "../assets/Baby Lotion.png";
import thermometer from "../assets/Digital Thermometer.png";
import firstAid from "../assets/First Aid Kit.png";

function Products() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Vitamin C Tablets",
      category: "Vitamins",
      price: 250,
      image: vitaminC,
      description: "Supports immunity and overall health.",
    },
    {
      id: 2,
      name: "Health Supplement",
      category: "Vitamins",
      price: 450,
      image: supplement,
      description: "Daily nutritional support for your health.",
    },
    {
      id: 3,
      name: "First Aid Kit",
      category: "First Aid",
      price: 350,
      image: firstAid,
      description: "Essential first aid supplies for emergencies.",
    },
    {
      id: 4,
      name: "Digital Thermometer",
      category: "Health Devices",
      price: 199,
      image: thermometer,
      description: "Digital device to measure body temperature.",
    },
    {
      id: 5,
      name: "Baby Lotion",
      category: "Baby Care",
      price: 180,
      image: babyLotion,
      description: "Gentle lotion for baby skin care.",
    },
    {
      id: 6,
      name: "Hand Sanitizer",
      category: "Personal Care",
      price: 99,
      image: sanitizer,
      description: "For everyday hand hygiene.",
    },
  ];

  // ADD TO CART
  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const existingProduct = existingCart.find(
      (item) => Number(item.id) === Number(product.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        Number(item.id) === Number(product.id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );

    alert(`${product.name} added to cart!`);
  };

  // ADD TO WISHLIST
  const addToWishlist = (product) => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlistItems")) || [];

    const alreadyExists = existingWishlist.some(
      (item) => Number(item.id) === Number(product.id)
    );

    if (alreadyExists) {
      alert("This product is already in your Wishlist!");
      return;
    }

    const updatedWishlist = [
      ...existingWishlist,
      product,
    ];

    localStorage.setItem(
      "wishlistItems",
      JSON.stringify(updatedWishlist)
    );

    alert(`${product.name} added to Wishlist successfully!`);
  };

  // SEARCH AND CATEGORY FILTER
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">

      <h1>Our Products 💊</h1>
      <p>Find the healthcare products you need.</p>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORY FILTER */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Vitamins">Vitamins</option>
        <option value="First Aid">First Aid</option>
        <option value="Health Devices">Health Devices</option>
        <option value="Baby Care">Baby Care</option>
        <option value="Personal Care">Personal Care</option>
      </select>

      {/* PRODUCTS GRID */}
      <div className="products-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <h4>₹{product.price}</h4>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>

              <button onClick={() => addToWishlist(product)}>
                ♡ Add to Wishlist
              </button>

              <button
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View Product
              </button>

            </div>

          ))

        ) : (

          <p>No products found.</p>

        )}

      </div>
    </div>
  );
}

export default Products;
