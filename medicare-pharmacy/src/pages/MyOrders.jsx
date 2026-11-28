
import React from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();

  const order = JSON.parse(localStorage.getItem("currentOrder"));

  return (
    <div className="my-orders-page">
      <h1>My Orders 📦</h1>

      {!order ? (
        <div className="no-orders">
          <h2>No Orders Found!</h2>
          <p>You haven't placed any orders yet.</p>
          <button onClick={() => navigate("/products")}>
            Shop Now
          </button>
        </div>
      ) : (
        <div className="my-order-card">
          <h2>Order Details</h2>
          <p><strong>Order ID:</strong> {order.orderId}</p>
          <p><strong>Order Date:</strong> {order.orderDate}</p>
          <p><strong>Status:</strong> {order.status}</p>

          <h3>Products</h3>
          {order.items.map((item) => (
            <div key={item.id}>
              <p>{item.name} × {item.quantity}</p>
              <p>₹{item.price * item.quantity}</p>
            </div>
          ))}

          <h3>Total: ₹{order.total}</h3>

          <button onClick={() => navigate("/delivery-tracking")}>
            Track Order
          </button>
        </div>
      )}

      <button onClick={() => navigate("/home")}>
        Back to Home
      </button>
    </div>
  );
}

export default MyOrders;
