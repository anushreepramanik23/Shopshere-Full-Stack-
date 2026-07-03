import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    // Show newest order first
    setOrders(savedOrders.reverse());
  }, []);

  if (orders.length === 0) {
    return (
      <div
        style={{
          maxWidth: "900px",
          margin: "60px auto",
          textAlign: "center",
        }}
      >
        <h1>No Orders Yet</h1>
        <p>Your placed orders will appear here.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
          color: "#2563eb",
        }}
      >
        My Orders
      </h1>

      {orders.map((order, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h3>Order #{orders.length - index}</h3>

          <p>
            <strong>Date:</strong>{" "}
            {order.orderDate}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color: "green",
                fontWeight: "bold",
              }}
            >
              {order.status}
            </span>
          </p>

          <hr />

          <h3>Shipping Details</h3>

          <p>{order.shipping.fullName}</p>

          <p>{order.shipping.phone}</p>

          <p>{order.shipping.address}</p>

          <p>
            {order.shipping.city},{" "}
            {order.shipping.state}
          </p>

          <p>{order.shipping.pincode}</p>

          <hr />

          <h3>Products</h3>

          {order.items.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "12px",
              }}
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <hr />

          <h2
            style={{
              textAlign: "right",
              color: "#2563eb",
            }}
          >
            Total ₹{order.total}
          </h2>

          <p
            style={{
              textAlign: "right",
            }}
          >
            Payment : {order.paymentMethod}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Orders;