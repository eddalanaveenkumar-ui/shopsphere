// Generate a random SKU
exports.generateSKU = (category, brand = '') => {
  const prefix = (category || 'GEN').substring(0, 3).toUpperCase();
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

// Format price to currency
exports.formatPrice = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Paginate results
exports.paginateResults = (page = 1, limit = 12) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;
  return { pageNum, limitNum, skip };
};

// Build filter query for products
exports.buildProductFilter = (query) => {
  const filter = { isActive: true };

  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } },
      { tags: { $regex: query.search, $options: 'i' } },
    ];
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.brand) {
    filter.brand = { $regex: query.brand, $options: 'i' };
  }

  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = parseFloat(query.minPrice);
    if (query.maxPrice) filter.price.$lte = parseFloat(query.maxPrice);
  }

  if (query.inStock === 'true') {
    filter.stock = { $gt: 0 };
  }

  if (query.isFeatured === 'true') {
    filter.isFeatured = true;
  }

  if (query.rating) {
    filter.rating = { $gte: parseFloat(query.rating) };
  }

  if (query.tags) {
    filter.tags = { $in: query.tags.split(',') };
  }

  // Size filter
  if (query.size) {
    filter.sizes = query.size;
  }

  return filter;
};

// Build sort object
exports.buildSort = (sortBy) => {
  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    rating: { rating: -1 },
    popular: { salesCount: -1 },
    name: { title: 1 },
    'name-desc': { title: -1 },
  };
  return sortMap[sortBy] || { createdAt: -1 };
};

// Calculate estimated delivery date
exports.estimateDelivery = (days = 7) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

// Sanitize user data for response
exports.sanitizeUser = (user) => {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    phone: user.phone,
    address: user.address,
    createdAt: user.createdAt,
  };
};
