// seeder.js - Stores plain text passwords. WARNING: THIS IS UNSAFE.
const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const User     = require('./models/User');
const Product  = require('./models/Product');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear everything
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared database');

    // Create the admin user (Storing as plain text)
    await User.create({
      name:     'Admin',
      email:    'admin@artisans.com',
      password: 'admin123', 
      role:     'admin',
    });

    console.log('\n✅ Database Seeded with Plain-Text Admin!');
    console.log('   Email   : admin@artisans.com');
    console.log('   Password: admin123 (Check MongoDB, it will be visible now)');
    console.log('\nNow login at http://localhost:5173/admin-login');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeder error:', error);
    process.exit(1);
  }
};

seedDatabase();
