const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  getDashboard,
  getAnalytics,
  getAllOrders,
  updateOrderStatus,
  getAllProducts,
} = require('../controllers/adminController');

router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboard);
router.get('/analytics', getAnalytics);
router.get('/orders', getAllOrders);
router.put('/orders/:id', updateOrderStatus);
router.get('/products', getAllProducts);

module.exports = router;
