const User = require("../models/User");

// Add product to wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const productId = req.params.productId;

    if (user.wishlist.includes(productId)) {
      return res.status(400).json({
        message: "Product already in wishlist",
      });
    }

    user.wishlist.push(productId);
    await user.save();

    res.status(200).json({
      message: "Added to wishlist",
      wishlist: user.wishlist,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Remove product from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const productId = req.params.productId;

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId
    );

    await user.save();

    res.status(200).json({
      message: "Removed from wishlist",
      wishlist: user.wishlist,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get wishlist
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate("wishlist");

    res.status(200).json(user.wishlist);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};