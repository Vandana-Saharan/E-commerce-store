const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

// Load environment variables
dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    description: 'High-quality wireless over-ear headphones with active noise cancellation and 30-hour battery life.',
    category: 'Electronics',
    price: 89.99,
    countInStock: 10,
  },
  {
    name: 'Minimalist Leather Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    description: 'Elegant minimalist watch featuring a genuine leather strap and stainless steel water-resistant case.',
    category: 'Accessories',
    price: 120.00,
    countInStock: 5,
  },
  {
    name: 'Ergonomic Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    description: 'Durable and water-resistant laptop backpack with USB charging port and multiple compartments.',
    category: 'Fashion',
    price: 49.99,
    countInStock: 0, // Out of stock to test edge cases
  },
  {
    name: 'Mechanical Gaming Keyboard',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80',
    description: 'Tactile mechanical keyboard with customizable RGB backlighting and tactile blue switches.',
    category: 'Electronics',
    price: 69.99,
    countInStock: 15,
  },
  {
    name: 'Stainless Steel Water Bottle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80',
    description: 'Double-walled vacuum insulated water bottle keeping drinks cold for 24 hours or hot for 12 hours.',
    category: 'Kitchen',
    price: 24.99,
    countInStock: 25,
  }
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in the environment variables.');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully.');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleaned existing products.');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products seeded successfully!');

    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
