const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

// ==============================
// User Routes
// ==============================

// Create Order
router.post("/", authMiddleware, createOrder);

// Get Logged-in User Orders
router.get("/myorders", authMiddleware, getMyOrders);

// ==============================
// Admin Routes
// ==============================

// Get All Orders
router.get("/", authMiddleware, getAllOrders);

// Update Order Status
router.put("/:id", authMiddleware, updateOrderStatus);

module.exports = router;