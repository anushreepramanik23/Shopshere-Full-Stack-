import { useEffect, useState } from "react";
import axios from "axios";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/wishlist",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setWishlist(res.data);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h3>No products in wishlist</h3>
      ) : (
        wishlist.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              margin: "15px",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{product.name}</h3>

            <h4>₹ {product.price}</h4>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;