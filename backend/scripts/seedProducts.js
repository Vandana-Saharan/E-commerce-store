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
  },
  {
    name: 'Ultra-Wide Curved Monitor',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',
    description: '34-inch curved gaming monitor with 144Hz refresh rate, 1ms response time, and HDR support.',
    category: 'Electronics',
    price: 349.99,
    countInStock: 8,
  },
  {
    name: 'Smart Fitness Band',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80',
    description: 'Waterproof activity tracker with 24/7 heart rate monitoring, sleep analysis, and 14-day battery life.',
    category: 'Electronics',
    price: 39.99,
    countInStock: 12,
  },
  {
    name: 'Portable Bluetooth Speaker',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80',
    description: 'IPX7 waterproof wireless speaker delivering powerful stereo sound with deep bass.',
    category: 'Electronics',
    price: 59.99,
    countInStock: 20,
  },
  {
    name: 'Premium Leather Wallet',
    image: 'https://images.unsplash.com/photo-1627124118304-4444c5b35be2?w=500&q=80',
    description: 'Bi-fold genuine leather wallet with RFID blocking technology and multiple card slots.',
    category: 'Accessories',
    price: 34.99,
    countInStock: 18,
  },
  {
    name: 'Felt Desk Pad Mat',
    image: 'https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=500&q=80',
    description: 'Large premium wool felt desk organizer pad, perfect for keyboard and mouse tracking protection.',
    category: 'Office',
    price: 19.99,
    countInStock: 30,
  },
  {
    name: '3-Axis Smartphone Gimbal',
    image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500&q=80',
    description: 'Handheld smartphone stabilizer with active tracking, gesture control, and long-lasting battery life.',
    category: 'Electronics',
    price: 99.99,
    countInStock: 7,
  },
  {
    name: 'Wireless Charging Stand',
    image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=500&q=80',
    description: '15W fast charging Qi-certified stand supporting both vertical and horizontal device charging.',
    category: 'Electronics',
    price: 29.99,
    countInStock: 22,
  },
  {
    name: 'Portable SSD 1TB',
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=500&q=80',
    description: 'High-speed external solid-state drive with up to 1050MB/s read speeds and drop-resistant casing.',
    category: 'Electronics',
    price: 119.99,
    countInStock: 10,
  },
  {
    name: 'Adjustable Laptop Stand',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',
    description: 'Ergonomic aluminum laptop riser with multi-angle height adjustments and heat-vent design.',
    category: 'Office',
    price: 39.99,
    countInStock: 16,
  },
  {
    name: 'Ceramic Coffee Mug Set',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80',
    description: 'Set of two matte-finished ceramic mugs with comfortable handles for hot or cold beverages.',
    category: 'Kitchen',
    price: 27.99,
    countInStock: 12,
  },
  {
    name: 'Noise-Cancelling Earbuds',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80',
    description: 'True wireless in-ear headphones with customized sound mapping and transparent hearing mode.',
    category: 'Electronics',
    price: 129.99,
    countInStock: 14,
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
