const Order = require("../models/Order");

// =====================================
// Create Order
// =====================================
exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      shipping,
      paymentMethod,
      subtotal,
      shippingCharge,
      gst,
      total,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "No items in order",
      });
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      shipping,
      paymentMethod,
      subtotal,
      shippingCharge,
      gst,
      total,
      status: "Processing",
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================
// Get Logged-in User Orders
// =====================================
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================
// Get All Orders (Admin)
// =====================================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================
// Update Order Status
// =====================================
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};