const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const ErrorResponse = require('../utils/errorResponse');
const { paginateResults, estimateDelivery } = require('../utils/helpers');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res, next) => {
  try {
    const { shippingInfo, paymentMethod, notes } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product', 'title price stock images sku');

    if (!cart || cart.items.length === 0) {
      return next(new ErrorResponse('Cart is empty', 400));
    }

    // Validate stock
    for (const item of cart.items) {
      const product = item.product;
      if (!product) {
        return next(new ErrorResponse('Some products in cart are no longer available', 400));
      }
      if (product.stock < item.quantity) {
        return next(new ErrorResponse(`Insufficient stock for ${product.title}`, 400));
      }
    }

    // Calculate amounts
    const subtotal = cart.totalPrice;
    const shippingCost = subtotal >= 500 ? 0 : 49;
    const taxAmount = Math.round(subtotal * 0.18 * 100) / 100; // 18% GST
    let discount = cart.coupon?.discount || 0;
    const totalAmount = subtotal + shippingCost + taxAmount - discount;

    // Build order items
    const orderItems = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.title,
      image: item.image || item.product.images[0]?.url || '',
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    }));

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingInfo,
      paymentInfo: {
        method: paymentMethod || 'cod',
        status: paymentMethod === 'cod' ? 'pending' : 'pending',
      },
      subtotal,
      shippingCost,
      taxAmount,
      discount,
      couponCode: cart.coupon?.code || '',
      totalAmount,
      notes,
      estimatedDelivery: estimateDelivery(7),
    });

    // Update stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity, salesCount: item.quantity },
      });
    }

    // Update coupon usage
    if (cart.coupon?.code) {
      await Coupon.findOneAndUpdate(
        { code: cart.coupon.code },
        { $inc: { usedCount: 1 } }
      );
    }

    // Clear cart
    cart.items = [];
    cart.coupon = { code: '', discount: 0 };
    cart.calculateTotals();
    await cart.save();

    res.status(201).json({
      success: true,
      order,
      message: 'Order placed successfully!',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
exports.getOrders = async (req, res, next) => {
  try {
    const { pageNum, limitNum, skip } = paginateResults(req.query.page, 10);

    const [orders, total] = await Promise.all([
      Order.find({ user: req.user.id })
        .sort('-createdAt')
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Order.countDocuments({ user: req.user.id }),
    ]);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'title price images slug')
      .populate('user', 'name email phone');

    if (!order) {
      return next(new ErrorResponse('Order not found', 404));
    }

    // Ensure user owns the order or is admin
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse('Not authorized to view this order', 403));
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by order number
// @route   GET /api/orders/number/:orderNumber
// @access  Private
exports.getOrderByNumber = async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber })
      .populate('items.product', 'title price images slug');

    if (!order) {
      return next(new ErrorResponse('Order not found', 404));
    }

    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse('Not authorized', 403));
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return next(new ErrorResponse('Order not found', 404));
    }

    if (order.user.toString() !== req.user.id) {
      return next(new ErrorResponse('Not authorized', 403));
    }

    if (!['pending', 'confirmed'].includes(order.orderStatus)) {
      return next(new ErrorResponse('Order cannot be cancelled at this stage', 400));
    }

    order.orderStatus = 'cancelled';
    order.cancelledAt = new Date();
    order.cancellationReason = req.body.reason || 'Cancelled by user';

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity, salesCount: -item.quantity },
      });
    }

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @desc    Track order
// @route   GET /api/orders/:id/track
// @access  Private
exports.trackOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).select(
      'orderNumber orderStatus trackingNumber estimatedDelivery shippingInfo createdAt'
    );

    if (!order) {
      return next(new ErrorResponse('Order not found', 404));
    }

    // Build tracking timeline
    const timeline = [
      { status: 'Order Placed', date: order.createdAt, completed: true },
      { status: 'Confirmed', date: null, completed: ['confirmed', 'processing', 'shipped', 'delivered'].includes(order.orderStatus) },
      { status: 'Processing', date: null, completed: ['processing', 'shipped', 'delivered'].includes(order.orderStatus) },
      { status: 'Shipped', date: null, completed: ['shipped', 'delivered'].includes(order.orderStatus) },
      { status: 'Delivered', date: null, completed: order.orderStatus === 'delivered' },
    ];

    if (order.orderStatus === 'cancelled') {
      timeline.push({ status: 'Cancelled', date: order.cancelledAt, completed: true });
    }

    res.status(200).json({
      success: true,
      order,
      timeline,
    });
  } catch (error) {
    next(error);
  }
};
