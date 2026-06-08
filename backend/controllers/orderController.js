const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res, next) => {
  const {
    orderItems,
    shippingAddress,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  } = req.body;

  try {
    // 1. Validation: Ensure order items are provided
    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items provided');
    }

    // 2. Create the order document
    const order = new Order({
      user: req.user._id, // Set by authMiddleware protect guard
      orderItems,
      shippingAddress,
      paymentMethod: 'Cash on Delivery', // Hardcoded / Enforced COD
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
    });

    // 3. Save to database
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addOrderItems,
  getMyOrders,
};
