import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaCity,
  FaGlobeAsia,
  FaMailBulk,
  FaTruck,
} from "react-icons/fa";

function Shipping() {
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("shippingInfo")
    );

    if (saved) {
      setShipping(saved);
    }
  }, []);

  const handleChange = (e) => {
    setShipping({
      ...shipping,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "shippingInfo",
      JSON.stringify(shipping)
    );

    navigate("/checkout");
  };

  const inputStyle = {
    width: "100%",
    padding: "15px",
    border: "none",
    outline: "none",
    fontSize: "16px",
    background: "transparent",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "50px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "auto",
          background: "white",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(0,0,0,.08)",
        }}
      >
        {/* Header */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            padding: "40px",
            textAlign: "center",
          }}
        >
          <FaTruck
            size={55}
            style={{ marginBottom: "15px" }}
          />

          <h1
            style={{
              fontSize: "40px",
              marginBottom: "10px",
            }}
          >
            Shipping Details
          </h1>

          <p
            style={{
              color: "#e5e7eb",
            }}
          >
            Enter your delivery address
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          style={{
            padding: "40px",
          }}
        >
          {/* Name */}

          <div style={field}>
            <FaUser color="#2563eb" />

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={shipping.fullName}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Phone */}

          <div style={field}>
            <FaPhone color="#2563eb" />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={shipping.phone}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Address */}

          <div style={field}>
            <FaMapMarkerAlt color="#2563eb" />

            <textarea
              rows="4"
              name="address"
              placeholder="Complete Address"
              value={shipping.address}
              onChange={handleChange}
              required
              style={{
                ...inputStyle,
                resize: "none",
              }}
            />
          </div>

          {/* City */}

          <div style={field}>
            <FaCity color="#2563eb" />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={shipping.city}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* State */}

          <div style={field}>
            <FaGlobeAsia color="#2563eb" />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={shipping.state}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Pincode */}

          <div style={field}>
            <FaMailBulk color="#2563eb" />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={shipping.pincode}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Button */}

          <button
            type="submit"
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "18px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
              color: "white",
              fontSize: "18px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Continue To Checkout →
          </button>
        </form>
      </div>
    </div>
  );
}

const field = {
  display: "flex",
  alignItems: "center",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "0 18px",
  marginBottom: "20px",
};

export default Shipping;