const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getProducts,
  getSingleProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  addReview,
} = require("../controllers/productController");

// Product Routes
router.get("/", getProducts);

router.get("/:id", getSingleProduct);

router.post("/add", addProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

// Review Route
router.post("/:id/review", authMiddleware, addReview);

module.exports = router;