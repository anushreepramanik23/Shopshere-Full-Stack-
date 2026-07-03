import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import { useCart } from "../context/CartContext";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/products/${id}`);

      setProduct(res.data);

      try {
        const wish = await API.get("/wishlist");
        setWishlist((wish.data || []).map((item) => item._id));
      } catch (err) {
        // Ignore if wishlist isn't implemented yet
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async () => {
    if (!product) return;

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      if (wishlist.includes(product._id)) {
        await API.delete(`/wishlist/remove/${product._id}`);

        setWishlist((prev) =>
          prev.filter((id) => id !== product._id)
        );
      } else {
        await API.post(`/wishlist/add/${product._id}`);

        setWishlist((prev) => [...prev, product._id]);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const submitReview = async () => {
    try {
      await API.post(`/products/${id}/review`, {
        rating,
        comment,
      });

      alert("Review Added!");

      setRating("");
      setComment("");

      loadProduct();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to submit review");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Loading product...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Product not found.</h2>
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
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          padding: "12px 24px",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "30px",
          fontWeight: "600",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "50px",
          background: "white",
          borderRadius: "25px",
          padding: "35px",
          boxShadow: "0 15px 35px rgba(0,0,0,.08)",
        }}
      >
        {/* IMAGE */}

        <div>
          <img
            src={
              product.image ||
              "https://via.placeholder.com/600"
            }
            alt={product.name}
            style={{
              width: "100%",
              borderRadius: "20px",
              height: "550px",
              objectFit: "cover",
            }}
          />
        </div>

        {/* DETAILS */}

        <div>
          <span
            style={{
              background: "#dbeafe",
              color: "#2563eb",
              padding: "8px 18px",
              borderRadius: "30px",
              fontWeight: "bold",
            }}
          >
            {product.category}
          </span>

          <h1
            style={{
              fontSize: "45px",
              marginTop: "20px",
              marginBottom: "15px",
            }}
          >
            {product.name}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <FaStar color="#facc15" />

            <b>
              {Number(product.rating || 4.5).toFixed(1)}
            </b>

            <span style={{ color: "#666" }}>
              (120 Reviews)
            </span>
          </div>

          <h2
            style={{
              color: "#2563eb",
              fontSize: "42px",
              marginBottom: "20px",
            }}
          >
            ₹{product.price}
          </h2>

          <p
            style={{
              lineHeight: "30px",
              color: "#555",
              fontSize: "17px",
            }}
          >
            {product.description}
          </p>

          <div
            style={{
              marginTop: "25px",
            }}
          >
            <p>
              <b>Stock :</b>{" "}
              {product.stock > 0 ? (
                <span style={{ color: "green" }}>
                  In Stock
                </span>
              ) : (
                <span style={{ color: "red" }}>
                  Out of Stock
                </span>
              )}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "40px",
            }}
          >
            <button
              onClick={() => addToCart(product)}
              style={{
                flex: 1,
                padding: "18px",
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "17px",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              <FaShoppingCart /> Add To Cart
            </button>

            <button
              onClick={toggleWishlist}
              style={{
                width: "70px",
                border: "none",
                background: "#ef4444",
                color: "white",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: "22px",
              }}
            >
              <FaHeart
                color={
                  wishlist.includes(product._id)
                    ? "#fff"
                    : "#fff"
                }
              />
            </button>
          </div>
        </div>
      </div>

      {/* REVIEW FORM */}

      <div
        style={{
          background: "white",
          padding: "35px",
          marginTop: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,.08)",
        }}
      >
        <h2>Write a Review</h2>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "20px",
            borderRadius: "10px",
          }}
        >
          <option value="">Select Rating</option>
          <option value="1">⭐</option>
          <option value="2">⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="5">⭐⭐⭐⭐⭐</option>
        </select>

        <textarea
          rows={5}
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          placeholder="Write your review..."
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "20px",
            borderRadius: "10px",
          }}
        />

        <button
          onClick={submitReview}
          style={{
            marginTop: "20px",
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "15px 35px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Submit Review
        </button>
      </div>

      {/* REVIEWS */}

      <div
        style={{
          marginTop: "40px",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Customer Reviews
        </h2>

        {(product.reviews || []).length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "15px",
            }}
          >
            No Reviews Yet
          </div>
        ) : (
          product.reviews.map((review, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                marginBottom: "20px",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,.05)",
              }}
            >
              <h3>
                ⭐ {review.rating}/5
              </h3>

              <p
                style={{
                  color: "#555",
                  marginTop: "10px",
                }}
              >
                {review.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
);
}

export default ProductDetails;