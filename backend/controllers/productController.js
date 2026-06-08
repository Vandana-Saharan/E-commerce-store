const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (product) {
      return res.status(200).json(product);
    }
    
    res.status(404);
    throw new Error('Product not found');
  } catch (error) {
    // Handle invalid MongoDB ObjectId format gracefully
    if (error.name === 'CastError' && error.kind === 'ObjectId') {
      res.status(400);
      return next(new Error('Invalid Product ID format'));
    }
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
};
