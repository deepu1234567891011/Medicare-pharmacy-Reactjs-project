
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const cartItems =
    JSON.parse(localStorage.getItem("cartItems")) || [];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "Cash on Delivery",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = cartItems.length > 0 ? 40 : 0;
  const total = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const order = {
      orderId: "MED" + Date.now(),
      customer: formData,
      items: cartItems,
      subtotal,
      deliveryCharge,
      total,
      orderDate: new Date().toLocaleString(),
      status: "Order Placed",
    };

    localStorage.setItem("currentOrder", JSON.stringify(order));
    localStorage.removeItem("cartItems");

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <p>Enter your delivery details to place your order.</p>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="Enter your complete address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            placeholder="Enter city"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <label>PIN Code</label>
          <input
            type="text"
            name="pincode"
            placeholder="Enter 6-digit PIN code"
            value={formData.pincode}
            onChange={handleChange}
            pattern="[0-9]{6}"
            title="Enter a valid 6-digit PIN code"
            required
          />

          <h2>Payment Method</h2>

          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="Cash on Delivery">
              Cash on Delivery
            </option>
            <option value="UPI (Demo)">
              UPI (Demo)
            </option>
          </select>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <p>
                {item.name} × {item.quantity}
              </p>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <hr />

          <p>Subtotal: ₹{subtotal}</p>
          <p>Delivery Charge: ₹{deliveryCharge}</p>

          <hr />

          <h3>Total Amount: ₹{total}</h3>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
