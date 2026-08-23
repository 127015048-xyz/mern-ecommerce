// Run with: npm run seed
// Populates the database with sample products for testing.

const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Product = require("../models/Product");

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description: "Over-ear wireless headphones with noise cancellation.",
    price: 59.99,
    image: "/images/wireless_headphones.jpg",
    category: "Electronics",
    countInStock: 15,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes with breathable mesh.",
    price: 39.99,
    image: "/images/running_shoes.jpg",
    category: "Footwear",
    countInStock: 25,
  },
  {
    name: "Coffee Maker",
    description: "12-cup programmable coffee maker for your daily coffee.",
    price: 29.99,
    image: "/images/coffee_maker.jpg",
    category: "Home",
    countInStock: 10,
  },
  {
    name: "Backpack",
    description: "Water-resistant backpack with laptop compartment.",
    price: 24.99,
    image: "/images/bagpack.jpg",
    category: "Accessories",
    countInStock: 20,
  },
  {
    name: "Smartwatch",
    description: "Modern smartwatch with fitness tracking and notifications.",
    price: 79.99,
    image: "/images/smartwatch.jpg",
    category: "Electronics",
    countInStock: 12,
  },
  {
    name: "Mechanical Keyboard",
    description: "Responsive mechanical keyboard designed for work and gaming.",
    price: 49.99,
    image: "/images/keyboard.jpg",
    category: "Electronics",
    countInStock: 18,
  },
  {
    name: "Wireless Mouse",
    description: "Comfortable wireless mouse with precise tracking.",
    price: 24.99,
    image: "/images/wireless_mouse.jpg",
    category: "Electronics",
    countInStock: 30,
  },
  {
    name: "Casual Hoodie",
    description: "Comfortable casual hoodie suitable for everyday wear.",
    price: 34.99,
    image: "/images/hoodie.jpg",
    category: "Clothing",
    countInStock: 20,
  },
  {
    name: "Sunglasses",
    description: "Stylish sunglasses with lightweight frames.",
    price: 19.99,
    image: "/images/sunglass.jpg",
    category: "Accessories",
    countInStock: 25,
  },
  {
    name: "Desk Lamp",
    description: "Compact LED desk lamp perfect for study and work.",
    price: 22.99,
    image: "/images/desklamp.jpg",
    category: "Home",
    countInStock: 15,
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with clear sound and compact design.",
    price: 44.99,
    image: "/images/wireless_speaker.jpg",
    category: "Electronics",
    countInStock: 18,
  },
  {
    name: "Travel Water Bottle",
    description: "Reusable water bottle designed for travel, gym, and everyday use.",
    price: 18.99,
    image: "/images/waterbottle.jpg",
    category: "Accessories",
    countInStock: 30,
  },
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);

    console.log("Sample products imported!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();