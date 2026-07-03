const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

exports.dashboard = async (req, res) => {
  try {
    const products = await Product.countDocuments();
    const users = await User.countDocuments();
    const orders = await Order.countDocuments();

    const revenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: {
            $sum: "$totalAmount",
          },
        },
      },
    ]);

    res.json({
      products,
      users,
      orders,
      revenue: revenue.length ? revenue[0].total : 0,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};