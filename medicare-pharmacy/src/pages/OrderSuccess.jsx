
import React from "react";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  const order = JSON.parse(
    localStorage.getItem("currentOrder")
  );

  if (!order) {
    return (
      <div className="order-success-page">
        <h2>No Order Found!</h2>
        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with Medicare.
          Your order has been confirmed.
        </p>

        <div className="order-info">
          <h2>Order Details</h2>

          <p>
            <strong>Order ID:</strong> {order.orderId}
          </p>

          <p>
            <strong>Order Date:</strong> {order.orderDate}
          </p>

          <p>
            <strong>Order Status:</strong> {order.status}
          </p>

          <p>
            <strong>Payment Method:</strong>{" "}
            {order.customer.paymentMethod}
          </p>
        </div>

        <div className="success-products">
          <h2>Purchased Products</h2>

          {order.items.map((item) => (
            <div className="success-product" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="success-total">
          <p>Subtotal: ₹{order.subtotal}</p>
          <p>Delivery Charge: ₹{order.deliveryCharge}</p>
          <h3>Total Paid / Payable: ₹{order.total}</h3>
        </div>

        <div className="delivery-info">
          <h2>Delivery Address</h2>

          <p>{order.customer.name}</p>
          <p>{order.customer.phone}</p>
          <p>{order.customer.address}</p>
          <p>
            {order.customer.city} - {order.customer.pincode}
          </p>
        </div>

        <button
          className="continue-shopping-btn"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>

        <button
          className="track-order-btn"
          onClick={() => navigate("/delivery-tracking")}
        >
          Track Order
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
