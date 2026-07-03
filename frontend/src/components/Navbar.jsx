import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaSignOutAlt,
  FaSignInAlt,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

function Navbar() {
  const { cartItems, cartCount } = useCart();
  const navigate = useNavigate();

  const [wishlistCount, setWishlistCount] = useState(0);

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(wishlist.length);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("role");

    navigate("/login");
    window.location.reload();
  };

  return (
    <nav
      style={{
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          fontSize: "28px",
          fontWeight: "bold",
          color: "#2563eb",
        }}
      >
        🛍 ShopSphere
      </Link>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link
          to="/wishlist"
          style={{
            textDecoration: "none",
            color: "black",
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <FaHeart color="red" />
          Wishlist
          {wishlistCount > 0 && (
            <span
              style={{
                background: "red",
                color: "white",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 12,
              }}
            >
              {wishlistCount}
            </span>
          )}
        </Link>

        <Link
          to="/cart"
          style={{
            textDecoration: "none",
            color: "black",
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <FaShoppingCart />
          Cart

          {cartCount > 0 && (
            <span
              style={{
                background: "#2563eb",
                color: "white",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 12,
              }}
            >
              {cartCount}
            </span>
          )}
        </Link>

        {token ? (
          <>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <FaUser />
              Hi {userName || "User"}
            </span>

            <button
              onClick={logout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <FaSignInAlt />
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;