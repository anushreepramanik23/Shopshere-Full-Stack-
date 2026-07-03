import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const shipping = JSON.parse(
    localStorage.getItem("shippingInfo")
  );

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const shippingCharge = cartTotal > 1000 ? 0 : 100;

  const gst = Math.round(cartTotal * 0.18);

  const total = cartTotal + shippingCharge + gst;

  const placeOrder = () => {
    if (!shipping) {
      alert("Please enter shipping details first.");
      navigate("/shipping");
      return;
    }

    const order = {
      items: cartItems,
      shipping,
      paymentMethod,
      subtotal: cartTotal,
      shippingCharge,
      gst,
      total,
      orderDate: new Date().toLocaleString(),
      status: "Order Placed",
    };

    const previousOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    previousOrders.push(order);

    localStorage.setItem(
      "orders",
      JSON.stringify(previousOrders)
    );

    clearCart();

    alert("Order Placed Successfully!");

    navigate("/orders");
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "30px",
      }}
    >
      {/* Left Side */}

      <div>
        <h2>Checkout</h2>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h3>Shipping Address</h3>

          {shipping ? (
            <>
              <p>
                <strong>Name:</strong>{" "}
                {shipping.fullName}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {shipping.phone}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {shipping.address}
              </p>

              <p>
                {shipping.city},{" "}
                {shipping.state}
              </p>

              <p>{shipping.pincode}</p>
            </>
          ) : (
            <button
              onClick={() => navigate("/shipping")}
            >
              Add Shipping Details
            </button>
          )}
        </div>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />
            Cash On Delivery
          </label>

          <br />
          <br />

          <label>
            <input
              type="radio"
              value="Razorpay"
              checked={paymentMethod === "Razorpay"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />
            Razorpay
          </label>
        </div>
      </div>

      {/* Right Side */}

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          height: "fit-content",
          boxShadow: "0 2px 10px rgba(0,0,0,.1)",
        }}
      >
        <h3>Order Summary</h3>

        <hr />

        {cartItems.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "15px 0",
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

        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Subtotal</span>

          <strong>₹{cartTotal}</strong>
        </p>

        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Shipping</span>

          <strong>
            {shippingCharge === 0
              ? "FREE"
              : `₹${shippingCharge}`}
          </strong>
        </p>

        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>GST (18%)</span>

          <strong>₹{gst}</strong>
        </p>

        <hr />

        <h2
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Total</span>

          <span>₹{total}</span>
        </h2>

        <button
          onClick={placeOrder}
          style={{
            width: "100%",
            marginTop: "20px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "15px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "17px",
          }}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;