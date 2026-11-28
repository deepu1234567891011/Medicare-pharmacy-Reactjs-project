
import React from "react";
import { useNavigate } from "react-router-dom";

function DeliveryTracking() {
  const navigate = useNavigate();

  const order = JSON.parse(
    localStorage.getItem("currentOrder")
  );

  const trackingSteps = [
    "Order Placed",
    "Order Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  // Demo status: change this number to test progress (0 to 4)
  const currentStep = 1;

  if (!order) {
    return (
      <div className="tracking-page">
        <h2>No Order Found!</h2>
        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="tracking-page">
      <div className="tracking-card">

        <h1>Delivery Tracking 🚚</h1>
        <p>Track your Medicare order.</p>

        <div className="tracking-order-info">
          <h3>Order ID: {order.orderId}</h3>
          <p>Order Date: {order.orderDate}</p>
          <p>Order Status: {trackingSteps[currentStep]}</p>
        </div>

        <h2>Tracking Progress</h2>

        <div className="tracking-timeline">
          {trackingSteps.map((step, index) => (
            <div
              className={`tracking-step ${
                index <= currentStep ? "completed" : ""
              }`}
              key={step}
            >
              <div className="tracking-circle">
                {index <= currentStep ? "✓" : index + 1}
              </div>

              <div className="tracking-step-info">
                <h3>{step}</h3>
                <p>
                  {index === 0 && "Your order has been placed."}
                  {index === 1 && "Your order has been confirmed."}
                  {index === 2 && "Your order has been shipped."}
                  {index === 3 && "Your order is out for delivery."}
                  {index === 4 && "Your order has been delivered."}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-products">
          <h2>Order Items</h2>

          {order.items.map((item) => (
            <div className="tracking-product" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <h3>Total Amount: ₹{order.total}</h3>
        </div>

        <button
          className="tracking-home-btn"
          onClick={() => navigate("/home")}
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default DeliveryTracking;
