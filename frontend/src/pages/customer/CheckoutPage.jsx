import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineLockClosed, HiOutlineCreditCard, HiOutlineShieldCheck, HiOutlineTruck } from 'react-icons/hi';
import { createOrder } from '../../redux/slices/orderSlice';
import { formatPrice, getImageUrl } from '../../utils/helpers';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const { creating } = useSelector((state) => state.orders);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [formData, setFormData] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
    phone: user?.phone || '',
  });

  const items = cart?.items || [];
  const subtotal = cart?.totalPrice || 0;
  const discount = cart?.coupon?.discount || 0;
  const shipping = subtotal >= 500 ? 0 : 49;
  const total = subtotal + shipping;

  useEffect(() => {
    if (items.length === 0 && !creating) {
      navigate('/cart');
    }
  }, [items, navigate, creating]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { street, city, state: st, zipCode, country, phone } = formData;
    if (!street || !city || !st || !zipCode || !phone) {
      toast.error('Please fill all shipping fields');
      return;
    }

    try {
      const result = await dispatch(createOrder({
        shippingInfo: formData,
        paymentMethod,
      })).unwrap();
      toast.success('Order placed successfully!');
      navigate(`/order-success/${result.order._id}`);
    } catch (err) {
      toast.error(err || 'Failed to place order');
    }
  };

  return (
    <div className="section-padding py-8 lg:py-12">
      <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Info */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <HiOutlineTruck className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg">Shipping Information</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                  <input type="text" name="street" value={formData.street} onChange={handleChange} className="input-field" placeholder="123 Main St" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                  <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <input type="text" name="country" value={formData.country} onChange={handleChange} className="input-field" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+91 98765 43210" required />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <HiOutlineCreditCard className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-bold text-lg">Payment Method</h3>
              </div>
              <div className="space-y-3">
                {[
                  { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵' },
                  { value: 'stripe', label: 'Stripe', desc: 'Credit/Debit Card', icon: '💳' },
                  { value: 'razorpay', label: 'Razorpay', desc: 'UPI, Net Banking, Cards', icon: '🏦' },
                ].map((method) => (
                  <label key={method.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === method.value ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input type="radio" name="payment" value={method.value} checked={paymentMethod === method.value} onChange={(e) => setPaymentMethod(e.target.value)} className="sr-only" />
                    <span className="text-2xl">{method.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{method.label}</p>
                      <p className="text-xs text-gray-500">{method.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.value ? 'border-primary-500' : 'border-gray-300'}`}>
                      {paymentMethod === method.value && <div className="w-3 h-3 rounded-full bg-primary-500" />}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-6">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                      <img src={getImageUrl(item.product?.images)} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.product?.title}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                <div className="border-t pt-2"><div className="flex justify-between text-lg"><span className="font-bold">Total</span><span className="font-bold text-primary-500">{formatPrice(total)}</span></div></div>
              </div>
              <button type="submit" disabled={creating} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                {creating ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><HiOutlineLockClosed className="w-5 h-5" /> Place Order - {formatPrice(total)}</>
                )}
              </button>
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 justify-center">
                <HiOutlineShieldCheck className="w-4 h-4 text-green-500" /> Secured with SSL
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
