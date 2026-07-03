const express = require("express");
const router = express.Router();

const { addReview } = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");

// Add Review
router.post("/:id/review", authMiddleware, addReview);

module.exports = router;