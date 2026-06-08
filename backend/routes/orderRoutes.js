const express = require('express');
const router = express.Router();
const { addOrderItems, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

// Route to create a new order (Protected)
router.post('/', protect, addOrderItems);

// Route to retrieve logged-in user's order history (Protected)
router.get('/myorders', protect, getMyOrders);

module.exports = router;
