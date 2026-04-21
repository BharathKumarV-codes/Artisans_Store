// Product model - stores handcrafted product details
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    // Product name
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    // Short description shown on cards
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    // Price in USD
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    // Category for filtering on the Products page
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Wood', 'Clay', 'Textile', 'Bamboo', 'Painting', 'Ceramic', 'Macrame', 'Driftwood'],
    },
    // URL of the product image (from Unsplash or similar)
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    // How many in stock
    stock: {
      type: Number,
      required: true,
      default: 10,
      min: 0,
    },
    // Whether it should appear on the Home page as featured
    featured: {
      type: Boolean,
      default: false,
    },
    // Optional artisan/craftsman name
    artisan: {
      type: String,
      default: 'Unknown Artisan',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
