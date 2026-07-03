import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import API from "../api";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", {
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
          "Invalid Email or Password"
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
            Welcome Back
          </h1>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "32px",
              color: "#e5e7eb",
            }}
          >
            Sign in to access your cart,
            wishlist, orders and continue
            your shopping journey with
            ShopSphere.
          </p>

          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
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
            Login
          </h2>

          <p
            style={{
              color: "#666",
              marginBottom: "30px",
            }}
          >
            Sign in to your ShopSphere account.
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
            {/* EMAIL */}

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

            {/* PASSWORD */}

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
              <FaSignInAlt />{" "}
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          <div
            style={{
              marginTop: "30px",
              textAlign: "center",
            }}
          >
            Don't have an account?

            <Link
              to="/register"
              style={{
                color: "#2563eb",
                fontWeight: "700",
                marginLeft: "6px",
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;