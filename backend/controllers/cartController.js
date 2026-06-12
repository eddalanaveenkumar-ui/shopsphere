const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product', 'title price images stock slug isActive');

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [], totalPrice: 0, totalItems: 0 });
    }

    // Filter out unavailable products
    cart.items = cart.items.filter((item) => item.product && item.product.isActive);
    cart.calculateTotals();
    await cart.save();

    res.status(200).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

// @desc    Add to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return next(new ErrorResponse('Product not found', 404));
    }

    if (!product.isActive) {
      return next(new ErrorResponse('Product is no longer available', 400));
    }

    if (product.stock < quantity) {
      return next(new ErrorResponse('Insufficient stock', 400));
    }

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // Check if product already exists in cart
    const existingIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId &&
        (item.size || '') === (size || '') &&
        (item.color || '') === (color || '')
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
      if (cart.items[existingIndex].quantity > product.stock) {
        return next(new ErrorResponse('Insufficient stock', 400));
      }
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.price,
        size: size || '',
        color: color || '',
        image: product.images[0]?.url || '',
      });
    }

    cart.calculateTotals();
    await cart.save();

    cart = await Cart.findById(cart._id)
      .populate('items.product', 'title price images stock slug');

    res.status(200).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return next(new ErrorResponse('Cart not found', 404));
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return next(new ErrorResponse('Item not found in cart', 404));
    }

    if (quantity <= 0) {
      cart.items.pull(itemId);
    } else {
      const product = await Product.findById(item.product);
      if (product && quantity > product.stock) {
        return next(new ErrorResponse('Insufficient stock', 400));
      }
      item.quantity = quantity;
    }

    cart.calculateTotals();
    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate('items.product', 'title price images stock slug');

    res.status(200).json({ success: true, cart: updatedCart });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
exports.removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return next(new ErrorResponse('Cart not found', 404));
    }

    cart.items.pull(req.params.itemId);
    cart.calculateTotals();
    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate('items.product', 'title price images stock slug');

    res.status(200).json({ success: true, cart: updatedCart });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (cart) {
      cart.items = [];
      cart.coupon = { code: '', discount: 0 };
      cart.calculateTotals();
      await cart.save();
    }

    res.status(200).json({ success: true, cart: cart || { items: [], totalPrice: 0, totalItems: 0 } });
  } catch (error) {
    next(error);
  }
};

// @desc    Apply coupon to cart
// @route   POST /api/cart/coupon
// @access  Private
exports.applyCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    const Coupon = require('../models/Coupon');

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) {
      return next(new ErrorResponse('Invalid coupon code', 404));
    }

    if (coupon.expiresAt < new Date()) {
      return next(new ErrorResponse('Coupon has expired', 400));
    }

    if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
      return next(new ErrorResponse('Coupon usage limit reached', 400));
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return next(new ErrorResponse('Cart not found', 404));
    }

    if (cart.totalPrice < coupon.minOrderAmount) {
      return next(new ErrorResponse(`Minimum order amount of ₹${coupon.minOrderAmount} required`, 400));
    }

    let discount = coupon.discountType === 'percentage'
      ? (cart.totalPrice * coupon.discountValue) / 100
      : coupon.discountValue;

    if (coupon.maxDiscount > 0 && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }

    cart.coupon = { code: coupon.code, discount };
    cart.calculateTotals();
    await cart.save();

    res.status(200).json({ success: true, cart, discount });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove coupon
// @route   DELETE /api/cart/coupon
// @access  Private
exports.removeCoupon = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (cart) {
      cart.coupon = { code: '', discount: 0 };
      cart.calculateTotals();
      await cart.save();
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};
