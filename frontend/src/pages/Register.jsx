import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import API from "../api";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      login(res.data.user, res.data.token);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.user.name);

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "1100px",
          maxWidth: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          background: "#fff",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,.25)",
        }}
      >
        {/* LEFT SIDE */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            padding: "60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              fontSize: "48px",
              marginBottom: "20px",
            }}
          >
            Welcome To
            <br />
            ShopSphere
          </h1>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "32px",
              color: "#e5e7eb",
            }}
          >
            Create your account and enjoy
            premium shopping with secure
            payments, fast delivery,
            wishlist and order tracking.
          </p>

          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900"
            alt="Shopping"
            style={{
              width: "100%",
              marginTop: "40px",
              borderRadius: "18px",
            }}
          />
        </div>

        {/* RIGHT SIDE */}

        <div
          style={{
            padding: "60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h2
            style={{
              fontSize: "40px",
              marginBottom: "10px",
            }}
          >
            Create Account
          </h2>

          <p
            style={{
              color: "#666",
              marginBottom: "30px",
            }}
          >
            Sign up to continue shopping.
          </p>

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#dc2626",
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Name */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                marginBottom: "20px",
              }}
            >
              <FaUser color="#2563eb" />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
                style={{
                  border: "none",
                  outline: "none",
                  marginLeft: "12px",
                  width: "100%",
                  fontSize: "16px",
                }}
              />
            </div>

            {/* Email */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                marginBottom: "20px",
              }}
            >
              <FaEnvelope color="#2563eb" />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
                style={{
                  border: "none",
                  outline: "none",
                  marginLeft: "12px",
                  width: "100%",
                  fontSize: "16px",
                }}
              />
            </div>

            {/* Password */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                marginBottom: "30px",
              }}
            >
              <FaLock color="#2563eb" />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
                style={{
                  border: "none",
                  outline: "none",
                  marginLeft: "12px",
                  width: "100%",
                  fontSize: "16px",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px",
                border: "none",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed)",
                color: "white",
                fontSize: "18px",
                fontWeight: "700",
                cursor: "pointer",
                transition: ".3s",
              }}
            >
              <FaUserPlus />{" "}
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>
          </form>

          <div
            style={{
              marginTop: "30px",
              textAlign: "center",
            }}
          >
            Already have an account?

            <Link
              to="/login"
              style={{
                color: "#2563eb",
                fontWeight: "700",
                marginLeft: "6px",
                textDecoration: "none",
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;