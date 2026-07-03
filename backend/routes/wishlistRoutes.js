const express = require("express");
const router = express.Router();

const {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} = require("../controllers/wishlistController");

const authMiddleware = require("../middleware/authMiddleware");

// Add to Wishlist
router.post("/add/:productId", authMiddleware, addToWishlist);

// Remove from Wishlist
router.delete("/remove/:productId", authMiddleware, removeFromWishlist);

// Get Wishlist
router.get("/", authMiddleware, getWishlist);

module.exports = router;