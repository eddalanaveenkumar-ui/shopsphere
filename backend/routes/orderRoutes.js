const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  createOrder,
  getOrders,
  getOrder,
  getOrderByNumber,
  cancelOrder,
  trackOrder,
} = require('../controllers/orderController');

router.use(protect);

router.get('/', getOrders);
router.post('/', createOrder);
router.get('/number/:orderNumber', getOrderByNumber);
router.get('/:id', getOrder);
router.get('/:id/track', trackOrder);
router.put('/:id/cancel', cancelOrder);

module.exports = router;
