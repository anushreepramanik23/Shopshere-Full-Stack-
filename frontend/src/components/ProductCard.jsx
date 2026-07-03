import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function ProductCard({
  product,
  addToCart,
  wishlist = [],
  toggleWishlist,
}) {
  const navigate = useNavigate();

  const handleCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = () => {
    if (!toggleWishlist) return;

    toggleWishlist(product._id);

    if (wishlist.includes(product._id)) {
      toast("Removed from Wishlist");
    } else {
      toast.success("Added to Wishlist ❤️");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "22px",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(0,0,0,.08)",
        transition: ".35s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
        e.currentTarget.style.boxShadow =
          "0 20px 40px rgba(0,0,0,.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 12px 30px rgba(0,0,0,.08)";
      }}
    >
      {/* IMAGE */}

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#f5f5f5",
        }}
      >
        <img
          src={
            product.image ||
            "https://via.placeholder.com/400"
          }
          alt={product.name}
          onClick={() =>
            navigate(`/product/${product._id}`)
          }
          style={{
            width: "100%",
            height: "280px",
            objectFit: "cover",
            transition: ".5s",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform =
              "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform =
              "scale(1)";
          }}
        />

        {/* Wishlist */}

        <button
          onClick={handleWishlist}
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            width: "48px",
            height: "48px",
            border: "none",
            borderRadius: "50%",
            background: "white",
            cursor: "pointer",
            boxShadow:
              "0 8px 20px rgba(0,0,0,.15)",
          }}
        >
          <FaHeart
            size={18}
            color={
              wishlist.includes(product._id)
                ? "#ef4444"
                : "#9ca3af"
            }
          />
        </button>
      </div>

      {/* DETAILS */}

      <div
        style={{
          padding: "22px",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          {product.name}
        </h2>

        <p
          style={{
            color: "#6b7280",
            height: "48px",
            overflow: "hidden",
            lineHeight: "24px",
          }}
        >
          {product.description}
        </p>

        {/* Rating */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "18px",
          }}
        >
          <FaStar color="#facc15" />

          <span
            style={{
              marginLeft: "8px",
              fontWeight: "600",
            }}
          >
            {Number(product.rating || 4.5).toFixed(1)}
          </span>

          <span
            style={{
              marginLeft: "8px",
              color: "#9ca3af",
              fontSize: "14px",
            }}
          >
            (120 Reviews)
          </span>
        </div>

        {/* Price */}

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontSize: "30px",
              fontWeight: "800",
              color: "#2563eb",
            }}
          >
            ₹{product.price}
          </span>

          <span
            style={{
              color: "#9ca3af",
              textDecoration: "line-through",
            }}
          >
            ₹{Math.round(product.price * 1.3)}
          </span>

          <span
            style={{
              color: "#16a34a",
              fontWeight: "bold",
            }}
          >
            30% OFF
          </span>
        </div>

        {/* Button */}

        <button
          onClick={handleCart}
          style={{
            width: "100%",
            marginTop: "22px",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            fontSize: "17px",
            fontWeight: "700",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            transition: ".3s",
          }}
        >
          <FaShoppingCart />
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;