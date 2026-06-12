const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Product = require('../models/Product');
const Category = require('../models/Category');

// Unsplash image collections by category
const categoryImages = {
  'Electronics': [
    'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800',
    'https://images.unsplash.com/photo-1550009158-9ebf2a88a0c9?w=800',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800',
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800',
  ],
  'Fashion': [
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800',
    'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800',
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
  ],
  'Home & Living': [
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800',
    'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800',
    'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
  ],
  'Beauty': [
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
    'https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800',
    'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=800',
    'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800',
  ],
  'Sports': [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800',
    'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=800',
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=800',
    'https://images.unsplash.com/photo-1560014219-9f3b1c5b97a7?w=800',
  ],
  'Books': [
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800',
    'https://images.unsplash.com/photo-1526243741027-444d633d7365?w=800',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=800',
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800',
  ],
  'Toys & Games': [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800',
    'https://images.unsplash.com/photo-1566576912321-b58ed7b2e10c?w=800',
    'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800',
    'https://images.unsplash.com/photo-1539571382173-8c2c3e21cfbf?w=800',
  ],
  'Automotive': [
    'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800',
    'https://images.unsplash.com/photo-1542362567-b07e0f92b063?w=800',
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
  ],
};

// Product title templates per category
const titleTemplates = {
  'Electronics': [
    'Wireless Bluetooth Earbuds Pro', 'Ultra HD Webcam 4K', 'Portable SSD 1TB',
    'USB-C Hub Multi-Port Adapter', 'Wireless Charging Pad Fast', 'Smart LED Light Strip',
    'Bluetooth Speaker Waterproof', 'Laptop Stand Adjustable', 'Mechanical Keyboard RGB',
    'Gaming Mouse Wireless', 'Noise Cancelling Earbuds', 'Tablet Stand Foldable',
    'Smart Plug WiFi', 'Power Bank 20000mAh', 'Cable Organizer Kit',
    'Monitor Arm Mount', 'Desk Lamp LED Touch', 'Laptop Sleeve Premium',
    'Wireless Mouse Ergonomic', 'Micro SD Card 256GB',
  ],
  'Fashion': [
    'Classic Denim Jacket', 'Cotton T-Shirt Pack', 'Slim Fit Chinos',
    'Leather Belt Premium', 'Casual Sneakers White', 'Wool Blend Scarf',
    'Aviator Sunglasses Gold', 'Canvas Tote Bag', 'Denim Shorts Casual',
    'Polo Shirt Classic', 'Formal Shirt Slim', 'Leather Wallet RFID',
    'Running Shorts Quick-Dry', 'Hoodie Pullover Fleece', 'Casual Loafers Brown',
    'Silk Tie Solid Color', 'Beanie Hat Knit', 'Wrist Watch Analog',
    'Crossbody Bag Leather', 'Bomber Jacket Lightweight',
  ],
  'Home & Living': [
    'Memory Foam Pillow', 'Scented Candle Set', 'Throw Blanket Soft',
    'Wall Art Canvas Print', 'Kitchen Knife Set', 'Bath Towel Set Premium',
    'Indoor Plant Pot', 'Photo Frame Collage', 'Coasters Set Stone',
    'Cutting Board Bamboo', 'Glass Food Container Set', 'Decorative Vase Ceramic',
    'Table Runner Linen', 'Door Mat Durable', 'Cushion Cover Set',
    'Bed Sheet Set Cotton', 'Curtains Blackout', 'Fridge Organizer Bins',
    'Wine Glass Set Crystal', 'Shoe Rack Bamboo',
  ],
  'Beauty': [
    'Vitamin C Serum Brightening', 'Hyaluronic Acid Moisturizer', 'Retinol Night Cream',
    'Lip Balm Set Natural', 'Face Mask Sheet Set', 'Hair Oil Argan',
    'Eye Shadow Palette', 'Foundation Liquid Matte', 'Setting Spray Long Lasting',
    'Body Lotion Shea Butter', 'Sunscreen SPF 50', 'Makeup Brush Set Premium',
    'Nail Polish Gel Set', 'Face Cleanser Foaming', 'Toner Facial Mist',
    'Hair Dryer Ionic', 'Curling Wand Ceramic', 'Face Roller Jade',
    'Perfume Eau De Parfum', 'Lipstick Matte Set',
  ],
  'Sports': [
    'Yoga Mat Premium Non-Slip', 'Dumbbell Set Adjustable', 'Resistance Bands Set',
    'Jump Rope Speed', 'Foam Roller Muscle', 'Water Bottle Insulated',
    'Gym Bag Duffel', 'Sports Towel Quick-Dry', 'Pull Up Bar Doorway',
    'Kettlebell Cast Iron', 'Ab Roller Wheel', 'Skipping Rope Weighted',
    'Push Up Stand Parallettes', 'Ankle Weights Set', 'Gym Gloves Padded',
    'Jump Box Plyometric', 'Sweatband Headband', 'Shaker Bottle Protein',
    'Hiking Backpack Lightweight', 'Insulated Lunch Bag',
  ],
  'Books': [
    'The Art of Coding', 'Data Structures & Algorithms', 'Design Patterns Handbook',
    'JavaScript: The Good Parts', 'Clean Code Principles', 'System Design Interview',
    'React Design Patterns', 'Node.js in Action', 'Python Machine Learning',
    'Web Development Bootcamp', 'API Design Guide', 'Database Systems Concepts',
    'Cloud Computing Basics', 'DevOps Handbook', 'Cybersecurity Fundamentals',
    'Blockchain Technology', 'AI & Deep Learning', 'Startup Stories Success',
    'Creative Writing Guide', 'Mindfulness Meditation',
  ],
  'Toys & Games': [
    'Building Blocks Set 500pc', 'Remote Control Car', 'Board Game Strategy',
    'Puzzle 1000 Pieces', 'Card Game Party', 'Action Figure Collectible',
    'Stuffed Animal Plush', 'Science Kit Educational', 'Art Set Drawing',
    'Musical Keyboard Toy', 'Train Set Electric', 'Play Tent Indoor',
    'Kite Flying Outdoor', 'Yo-Yo Professional', 'Rubik Cube Speed',
    'Water Gun Blaster', 'Dinosaur Toy Set', 'Doll House Furniture',
    'Toy Car Garage Set', 'Magic Tricks Set',
  ],
  'Automotive': [
    'Car Phone Mount Holder', 'Dash Cam 4K', 'USB Car Charger Fast',
    'Car Seat Cover Set', 'Steering Wheel Cover', 'Sun Shade Windshield',
    'Tire Inflator Portable', 'Car Vacuum Cleaner', 'LED Interior Lights',
    'Car Organizer Backseat', 'Floor Mats All-Weather', 'Trunk Organizer Storage',
    'Car Polish Wax Kit', 'Air Freshener Vent', 'Jump Starter Battery',
    'Bluetooth FM Transmitter', 'Side Mirror Blind Spot', 'Car Wash Kit',
    'Emergency Kit Roadside', 'Seat Belt Cushion Pad',
  ],
};

const adjectives = ['Premium', 'Ultra', 'Pro', 'Elite', 'Essential', 'Classic', 'Modern', 'Sleek', 'Vintage', 'Luxury', 'Compact', 'Portable', 'Smart', 'Advanced', 'Professional', 'Eco-Friendly', 'Organic', 'Handcrafted', 'Lightweight', 'Durable'];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPrice(category) {
  // Different price ranges by category
  const ranges = {
    'Electronics': [499, 149999],
    'Fashion': [299, 24999],
    'Home & Living': [199, 49999],
    'Beauty': [199, 9999],
    'Sports': [299, 29999],
    'Books': [99, 4999],
    'Toys & Games': [99, 9999],
    'Automotive': [199, 29999],
  };
  const [min, max] = ranges[category] || [199, 9999];
  return randomInt(min, max);
}

function generateProduct(category, catId, titles, images, index) {
  const basePrice = randomPrice(category);
  const comparePrice = Math.round(basePrice * (1 + randomInt(10, 50) / 100));
  const stock = randomInt(0, 200);
  const rating = Math.round((randomInt(30, 50) / 10) * 10) / 10;
  const numReviews = randomInt(10, 999);
  const timestamp = Date.now() + index;
  const adj = pickRandom(adjectives);
  const title = `${adj} ${titles[index]}`;
  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Blue', hex: '#4169E1' },
    { name: 'Red', hex: '#DC143C' },
  ];

  return {
    title,
    slug: title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-') + '-' + timestamp,
    description: `Experience the quality of our ${title.toLowerCase()}. Designed for comfort and durability, this ${category.toLowerCase()} essential is perfect for everyday use. Features premium materials and expert craftsmanship.`,
    shortDescription: `${adj} ${titles[index]} - perfect for ${category.toLowerCase()} enthusiasts`,
    price: basePrice,
    comparePrice: comparePrice > basePrice ? comparePrice : 0,
    stock,
    category: catId,
    images: [
      { public_id: `prod_${timestamp}`, url: images[index % images.length] },
      { public_id: `prod_${timestamp}_2`, url: images[(index + 1) % images.length] },
    ],
    isFeatured: index < 4,
    isActive: true,
    rating,
    numReviews,
    tags: [category.toLowerCase(), ...title.toLowerCase().split(' ').slice(0, 3)],
    features: ['Premium Quality', 'Durable Construction', 'Easy to Use', 'Modern Design', 'Satisfaction Guaranteed'],
    colors: colors.slice(0, randomInt(1, 4)),
    salesCount: randomInt(10, 5000),
    brand: pickRandom(['ShopSphere', 'PremiumPro', 'EliteGear', 'SmartChoice', 'EcoLife', 'UrbanStyle']),
  };
}

async function generateBulkProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const categories = await Category.find();
    let totalInserted = 0;

    // Clear existing products (keep the original 12, or clear all for fresh start)
    // Actually, let's keep the existing products and add more
    // But we need to handle potential slug conflicts. Let's remove old generated ones and keep originals.

    for (const cat of categories) {
      const titles = titleTemplates[cat.name] || titleTemplates['Electronics'];
      const images = categoryImages[cat.name] || categoryImages['Electronics'];
      const productsPerCategory = 20;

      // Remove any previously generated products for this category (titles starting with adj pattern)
      // We'll just delete products we're about to regenerate by title prefix
      // Actually, let's be simple: just delete all products with pattern containing "Pro" "Premium" etc.
      // Better yet: let's just clear all and re-insert both originals AND generated ones
      // For simplicity, let's just add 20 new ones per category on top of existing

      const products = [];
      for (let i = 0; i < productsPerCategory; i++) {
        products.push(generateProduct(cat.name, cat._id, titles, images, i));
      }

      await Product.insertMany(products);
      totalInserted += products.length;
      console.log(`✅ ${cat.name}: Inserted ${products.length} products`);
    }

    const total = await Product.countDocuments();
    console.log(`\n🎉 Done! Total products in database: ${total}`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

generateBulkProducts();
