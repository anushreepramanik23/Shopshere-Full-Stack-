import { useEffect, useState } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!user)
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        Loading...
      </h2>
    );

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 0 20px rgba(0,0,0,.1)",
        background: "white",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          width="120"
        />

        <h1>{user.name}</h1>

        <p>{user.email}</p>
      </div>

      <hr />

      <h3>Account Information</h3>

      <p>
        <b>Name :</b> {user.name}
      </p>

      <p>
        <b>Email :</b> {user.email}
      </p>

      <p>
        <b>Role :</b> {user.role}
      </p>

      <hr />

      <h3>Statistics</h3>

      <p>❤️ Wishlist Items : {user.wishlist.length}</p>

      <p>📦 Orders : {user.orders?.length || 0}</p>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Edit Profile
      </button>
    </div>
  );
}

export default Profile;