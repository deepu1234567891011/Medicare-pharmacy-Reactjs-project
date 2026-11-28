
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const products = [
    {
      id: 1,
      name: "Vitamin C Tablets",
      category: "Vitamins",
      price: 250,
      image: "https://placehold.co/300x300?text=Vitamin+C",
      description: "Vitamin C tablets support immunity and overall health.",
    },
    {
      id: 2,
      name: "Health Supplement",
      category: "Vitamins",
      price: 450,
      image: "https://placehold.co/300x300?text=Supplement",
      description: "A health supplement for daily nutritional support.",
    },
    {
      id: 3,
      name: "First Aid Kit",
      category: "First Aid",
      price: 350,
      image: "https://placehold.co/300x300?text=First+Aid",
      description: "A basic first aid kit for everyday emergencies.",
    },
    {
      id: 4,
      name: "Digital Thermometer",
      category: "Health Devices",
      price: 199,
      image: "https://placehold.co/300x300?text=Thermometer",
      description: "A digital thermometer for checking body temperature.",
    },
    {
      id: 5,
      name: "Baby Lotion",
      category: "Baby Care",
      price: 180,
      image: "https://placehold.co/300x300?text=Baby+Lotion",
      description: "A gentle lotion for baby skin care.",
    },
    {
      id: 6,
      name: "Hand Sanitizer",
      category: "Personal Care",
      price: 99,
      image: "https://placehold.co/300x300?text=Sanitizer",
      description: "Hand sanitizer for everyday hand hygiene.",
    },
  ];

  const product = products.find(
    (item) => item.id === Number(id)
  );

  // ADD TO CART
  const addToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: quantity },
      ];
    }

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );

    alert("Product added to cart!");

    navigate("/cart");
  };

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-details-page">

      <div className="product-details-card">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">

          <h1>{product.name}</h1>

          <p className="details-category">
            {product.category}
          </p>

          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          <p className="stock-status">In Stock</p>

          {/* QUANTITY */}
          <div className="quantity-control">

            <button
              onClick={() =>
                setQuantity((prev) => Math.max(1, prev - 1))
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity((prev) => prev + 1)}
            >
              +
            </button>

          </div>

          <h3>Total: ₹{product.price * quantity}</h3>

          {/* ADD TO CART */}
          <button
            className="details-cart-btn"
            onClick={addToCart}
          >
            Add to Cart
          </button>

          <button
            className="details-wishlist-btn"
            onClick={() => navigate("/wishlist")}
          >
            ♡ Add to Wishlist
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
