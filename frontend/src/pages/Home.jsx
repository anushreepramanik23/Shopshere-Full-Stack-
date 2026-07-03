import { useNavigate } from "react-router-dom";
import {
  FaShippingFast,
  FaShieldAlt,
  FaUndo,
  FaHeadset,
} from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
    },
    {
      name: "Books",
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
  ];

  return (
    <div style={{ background: "#f8fafc" }}>

      {/* HERO */}

      <section
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "50px",
            alignItems: "center",
            padding: "40px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "60px",
                fontWeight: "800",
                lineHeight: "1.2",
              }}
            >
              Shop Smarter with
              <br />
              ShopSphere
            </h1>

            <p
              style={{
                marginTop: "25px",
                fontSize: "20px",
                color: "#e5e7eb",
              }}
            >
              Discover premium electronics,
              fashion, books and much more with
              secure checkout and lightning-fast
              delivery.
            </p>

            <button
              onClick={() => navigate("/products")}
              style={{
                marginTop: "35px",
                background: "white",
                color: "#2563eb",
                padding: "18px 45px",
                border: "none",
                borderRadius: "10px",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
                boxShadow:
                  "0 10px 25px rgba(0,0,0,.25)",
              }}
            >
              Shop Now →
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900"
              alt="Shopping"
              style={{
                width: "100%",
                borderRadius: "25px",
                boxShadow:
                  "0 20px 50px rgba(0,0,0,.3)",
              }}
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}

      <section
        style={{
          maxWidth: "1200px",
          margin: "70px auto",
          padding: "0 20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            marginBottom: "40px",
          }}
        >
          Shop by Category
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "30px",
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              style={{
                background: "white",
                borderRadius: "20px",
                overflow: "hidden",
                cursor: "pointer",
                transition: ".3s",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,.08)",
              }}
              onClick={() => navigate("/products")}
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "25px" }}>
                <h2>{cat.name}</h2>

                <p style={{ color: "#666" }}>
                  Explore premium {cat.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}

      <section
        style={{
          background: "white",
          padding: "80px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "40px",
              marginBottom: "60px",
            }}
          >
            Why Shop With Us?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "30px",
            }}
          >
            {[
              {
                icon: <FaShippingFast size={40} />,
                title: "Fast Delivery",
                text: "Quick delivery across India.",
              },
              {
                icon: <FaShieldAlt size={40} />,
                title: "Secure Payment",
                text: "100% secure payment gateway.",
              },
              {
                icon: <FaUndo size={40} />,
                title: "Easy Returns",
                text: "7-day easy return policy.",
              },
              {
                icon: <FaHeadset size={40} />,
                title: "24/7 Support",
                text: "Always ready to help you.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#f8fafc",
                  padding: "35px",
                  borderRadius: "20px",
                  textAlign: "center",
                  boxShadow:
                    "0 8px 20px rgba(0,0,0,.05)",
                }}
              >
                <div
                  style={{
                    color: "#2563eb",
                    marginBottom: "20px",
                  }}
                >
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p
                  style={{
                    color: "#666",
                    marginTop: "15px",
                  }}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}

      <section
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "45px" }}>
          Ready To Start Shopping?
        </h2>

        <p
          style={{
            marginTop: "20px",
            fontSize: "20px",
          }}
        >
          Thousands of products are waiting for you.
        </p>

        <button
          onClick={() => navigate("/products")}
          style={{
            marginTop: "35px",
            padding: "18px 50px",
            border: "none",
            borderRadius: "10px",
            background: "white",
            color: "#2563eb",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Explore Products
        </button>
      </section>

    </div>
  );
}

export default Home;