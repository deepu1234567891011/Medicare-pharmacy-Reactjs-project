
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlistItems")) || [];
  });

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlist));
  }, [wishlist]);

  // REMOVE FROM WISHLIST
  const removeFromWishlist = (id) => {
    setWishlist((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  // MOVE TO CART
  const moveToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem("cartItems", JSON.stringify(updatedCart));

    removeFromWishlist(product.id);

    alert("Product moved to cart!");
  };

  return (
    <div className="wishlist-page">
      <h1>My Wishlist ❤️</h1>
      <p>Your favourite healthcare products.</p>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your Wishlist is Empty!</h2>
          <p>Add your favourite products here.</p>

          <button onClick={() => navigate("/products")}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>₹{product.price}</h4>

              <button
                onClick={() => moveToCart(product)}
              >
                Move to Cart
              </button>

              <button
                className="wishlist-remove-btn"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove ❤️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
