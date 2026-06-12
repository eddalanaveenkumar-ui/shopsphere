const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  createStripePayment,
  createRazorpayOrder,
  verifyPayment,
} = require('../controllers/paymentController');

router.use(protect);

router.post('/stripe', createStripePayment);
router.post('/razorpay', createRazorpayOrder);
router.post('/verify', verifyPayment);

module.exports = router;
