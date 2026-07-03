import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const shipping = cartTotal > 1000 ? 0 : 99;
  const gst = Math.round(cartTotal * 0.18);
  const grandTotal = cartTotal + shipping + gst;

  if (cartItems.length === 0) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f8fafc",
          padding: "40px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "60px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,.08)",
            maxWidth: "500px",
          }}
        >
          <FaShoppingBag
            size={70}
            color="#2563eb"
            style={{ marginBottom: "20px" }}
          />

          <h1>Your Cart is Empty</h1>

          <p
            style={{
              color: "#666",
              marginTop: "15px",
              lineHeight: "28px",
            }}
          >
            Looks like you haven't added anything yet.
            Explore our products and start shopping.
          </p>

          <Link
            to="/products"
            style={{
              display: "inline-block",
              marginTop: "30px",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
              color: "white",
              textDecoration: "none",
              padding: "15px 35px",
              borderRadius: "12px",
              fontWeight: "bold",
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "35px",
          }}
        >
          🛒 Shopping Cart
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "35px",
          }}
        >
          {/* LEFT */}

          <div>
            {cartItems.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  gap: "25px",
                  background: "white",
                  padding: "22px",
                  borderRadius: "20px",
                  marginBottom: "25px",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,.08)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "170px",
                    height: "170px",
                    objectFit: "cover",
                    borderRadius: "15px",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h2>{item.name}</h2>

                  <p
                    style={{
                      color: "#666",
                      marginTop: "12px",
                    }}
                  >
                    {item.description?.substring(0, 80)}...
                  </p>

                  <h2
                    style={{
                      color: "#2563eb",
                      marginTop: "20px",
                    }}
                  >
                    ₹{item.price}
                  </h2>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      marginTop: "25px",
                    }}
                  >
                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          Math.max(
                            1,
                            item.quantity - 1
                          )
                        )
                      }
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      <FaMinus />
                    </button>

                    <strong
                      style={{
                        fontSize: "18px",
                      }}
                    >
                      {item.quantity}
                    </strong>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.quantity + 1
                        )
                      }
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#2563eb",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <h2
                    style={{
                      color: "#16a34a",
                    }}
                  >
                    ₹{item.price * item.quantity}
                  </h2>

                  <button
                    onClick={() =>
                      removeFromCart(item._id)
                    }
                    style={{
                      background: "#ef4444",
                      color: "white",
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              height: "fit-content",
              position: "sticky",
              top: "100px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,.08)",
            }}
          >
            <h2
              style={{
                marginBottom: "25px",
              }}
            >
              Order Summary
            </h2>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <span>Subtotal</span>
              <b>₹{cartTotal}</b>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <span>Shipping</span>

              <b>
                {shipping === 0
                  ? "FREE"
                  : `₹${shipping}`}
              </b>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <span>GST (18%)</span>
              <b>₹{gst}</b>
            </div>

            <hr />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                margin: "25px 0",
                fontSize: "22px",
                fontWeight: "bold",
              }}
            >
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>

            <button
              onClick={() =>
                navigate("/shipping")
              }
              style={{
                width: "100%",
                padding: "16px",
                border: "none",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed)",
                color: "white",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Proceed To Checkout →
            </button>

            <Link
              to="/products"
              style={{
                display: "block",
                textAlign: "center",
                marginTop: "20px",
                textDecoration: "none",
                color: "#2563eb",
                fontWeight: "600",
              }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;