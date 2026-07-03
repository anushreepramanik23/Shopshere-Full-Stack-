import { useEffect, useState } from "react";
import { FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import API from "../api";
import { useCart } from "../context/CartContext";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

function Products() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await API.get("/products");

      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    if (wishlist.includes(productId)) {
      setWishlist((prev) =>
        prev.filter((id) => id !== productId)
      );
    } else {
      setWishlist((prev) => [...prev, productId]);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchSearch = (product.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* Banner */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <FaShoppingBag
          size={60}
          style={{ marginBottom: 20 }}
        />

        <h1
          style={{
            fontSize: "48px",
            fontWeight: "800",
            marginBottom: 15,
          }}
        >
          Explore Our Products
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#e5e7eb",
          }}
        >
          Find premium products at the best prices.
        </p>
      </div>

      <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
          padding: "40px 20px",
        }}
      >
        {/* Search */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,.08)",
            marginBottom: "35px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: 1 }}>
              <SearchBar
                search={search}
                setSearch={setSearch}
              />
            </div>

            <CategoryFilter
              category={category}
              setCategory={setCategory}
            />
          </div>
        </div>

        {/* Count */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              fontSize: "32px",
              margin: 0,
            }}
          >
            Products
          </h2>

          <span
            style={{
              background: "#2563eb",
              color: "white",
              padding: "10px 18px",
              borderRadius: "30px",
              fontWeight: "bold",
            }}
          >
            {filteredProducts.length} Items
          </span>
        </div>

        {/* Loading */}

        {loading && (
          <h2 style={{ textAlign: "center" }}>
            Loading Products...
          </h2>
        )}

        {/* Empty */}

        {!loading &&
          filteredProducts.length === 0 && (
            <div
              style={{
                background: "white",
                padding: "60px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,.08)",
              }}
            >
              <h2>No Products Found</h2>

              <p
                style={{
                  color: "#666",
                }}
              >
                Try another search or category.
              </p>
            </div>
          )}

        {/* Products */}

        {!loading &&
          filteredProducts.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(300px,1fr))",
                gap: "30px",
              }}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  addToCart={addToCart}
                  wishlist={wishlist}
                  toggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          )}
      </div>
    </div>
  );
}

export default Products;