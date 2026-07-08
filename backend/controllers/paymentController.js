const razorpay = require("../config/razorpay");

exports.createOrder = async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(500).json({
        message: "Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_SECRET."
      });
    }

    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};