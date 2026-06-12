const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Category = require('../models/Category');
const Product = require('../models/Product');
const User = require('../models/User');
const Coupon = require('../models/Coupon');
const { categories, sampleProducts } = require('./seedData');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('<username>')) {
      console.log('Please configure MONGODB_URI in .env file first');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Category.deleteMany({}),
      Product.deleteMany({}),
      Coupon.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@shopsphere.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@shopsphere.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Created admin user: admin@shopsphere.com / admin123');
    }

    // Create categories - generate slugs manually since insertMany doesn't trigger pre-save hooks
    const categoriesWithSlugs = categories.map(cat => ({
      ...cat,
      slug: cat.name.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-'),
    }));
    const createdCategories = await Category.insertMany(categoriesWithSlugs);
    console.log(`Created ${createdCategories.length} categories`);

    // Assign categories to products randomly
    const productsWithCategories = sampleProducts.map((product, index) => ({
      ...product,
      category: createdCategories[index % createdCategories.length]._id,
      sku: `SS-${String(index + 1).padStart(4, '0')}`,
    }));

    // Create products
    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`Created ${createdProducts.length} products`);

    // Create sample coupons
    const coupons = [
      {
        code: 'WELCOME20',
        description: '20% off for new customers',
        discountType: 'percentage',
        discountValue: 20,
        maxDiscount: 5000,
        minOrderAmount: 1000,
        isActive: true,
        expiresAt: new Date('2025-12-31'),
        isFirstOrderOnly: true,
      },
      {
        code: 'SAVE500',
        description: '₹500 off on orders above ₹3000',
        discountType: 'fixed',
        discountValue: 500,
        minOrderAmount: 3000,
        isActive: true,
        expiresAt: new Date('2025-12-31'),
      },
      {
        code: 'FREESHIP',
        description: 'Free shipping on all orders',
        discountType: 'fixed',
        discountValue: 49,
        minOrderAmount: 0,
        isActive: true,
        expiresAt: new Date('2025-12-31'),
      },
    ];

    await Coupon.insertMany(coupons);
    console.log(`Created ${coupons.length} coupons`);

    console.log('\n✅ Database seeded successfully!');
    console.log('📧 Admin login: admin@shopsphere.com / admin123');
    console.log('🏷️ Coupons: WELCOME20, SAVE500, FREESHIP\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
