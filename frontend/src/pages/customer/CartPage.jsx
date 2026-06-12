import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineMinus, HiOutlinePlus, HiOutlineTrash, HiOutlineTag, HiOutlineX, HiOutlineShieldCheck, HiOutlineTruck, HiOutlineArrowLeft } from 'react-icons/hi';
import { fetchCart, updateCartItem, removeFromCart, clearCart, applyCoupon, removeCoupon, clearError } from '../../redux/slices/cartSlice';
import { PageLoader } from '../../components/ui/Loading';
import { formatPrice, getImageUrl } from '../../utils/helpers';
import toast from 'react-hot-toast';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, loading, error } = useSelector((state) => state.cart);
  const [couponCode, setCouponCode] = useState('');
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  useEffect(() => { dispatch(fetchCart()); }, [dispatch]);

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearError()); }
  }, [error, dispatch]);

  const handleQuantityChange = async (itemId, quantity) => {
    if (quantity < 1) return;
    try { await dispatch(updateCartItem({ itemId, quantity })).unwrap(); }
    catch (err) { toast.error(err || 'Failed'); }
  };

  const handleRemoveItem = async (itemId) => {
    try { await dispatch(removeFromCart(itemId)).unwrap(); toast.success('Removed'); }
    catch (err) { toast.error(err || 'Failed'); }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setApplyingCoupon(true);
    try { await dispatch(applyCoupon(couponCode.trim())).unwrap(); toast.success('Coupon applied!'); setCouponCode(''); }
    catch (err) { toast.error(err || 'Invalid coupon'); }
    setApplyingCoupon(false);
  };

  if (loading) return <PageLoader />;
  const items = cart?.items || [];

  const subtotal = cart?.totalPrice || 0;
  const discount = cart?.coupon?.discount || 0;
  const shipping = subtotal >= 500 ? 0 : 49;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="section-padding py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <HiOutlineShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding py-8 lg:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900">
          Shopping Cart <span className="text-lg text-gray-400">({items.length} items)</span>
        </h1>
        <button onClick={() => dispatch(clearCart())} className="text-sm text-danger hover:text-red-600 font-medium">Clear All</button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div key={item._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-4 lg:p-6 flex gap-4">
              <Link to={`/products/${item.product?._id}`} className="w-24 h-24 lg:w-28 lg:h-28 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                <img src={getImageUrl(item.product?.images)} alt={item.product?.title} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to={`/products/${item.product?._id}`} className="font-semibold line-clamp-1 hover:text-primary-500">{item.product?.title}</Link>
                    {item.size && <p className="text-xs text-gray-500">Size: {item.size}</p>}
                  </div>
                  <p className="font-bold whitespace-nowrap">{formatPrice(item.price * item.quantity)}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center bg-gray-100 rounded-lg">
                    <button onClick={() => handleQuantityChange(item._id, item.quantity - 1)} className="p-1.5 hover:bg-gray-200 rounded-l-lg"><HiOutlineMinus className="w-4 h-4" /></button>
                    <span className="px-4 text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(item._id, item.quantity + 1)} className="p-1.5 hover:bg-gray-200 rounded-r-lg"><HiOutlinePlus className="w-4 h-4" /></button>
                  </div>
                  <button onClick={() => handleRemoveItem(item._id)} className="p-2 text-gray-400 hover:text-danger hover:bg-red-50 rounded-lg"><HiOutlineTrash className="w-5 h-5" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div>
          <div className="card p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-6">Order Summary</h3>
            {cart?.coupon?.code ? (
              <div className="flex items-center justify-between bg-green-50 rounded-xl px-4 py-3 mb-6">
                <div className="flex items-center gap-2">
                  <HiOutlineTag className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-700">{cart.coupon.code}</span>
                </div>
                <button onClick={() => dispatch(removeCoupon())}><HiOutlineX className="w-4 h-4" /></button>
              </div>
            ) : (
              <div className="flex gap-2 mb-6">
                <input type="text" placeholder="Coupon code" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} className="input-field flex-1 !py-2 !text-sm" />
                <button onClick={handleApplyCoupon} disabled={!couponCode.trim() || applyingCoupon} className="btn-primary !py-2 !px-4 !text-sm">{applyingCoupon ? '...' : 'Apply'}</button>
              </div>
            )}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-medium">{formatPrice(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="border-t pt-3"><div className="flex justify-between text-lg"><span className="font-bold">Total</span><span className="font-bold text-primary-500">{formatPrice(total)}</span></div></div>
            </div>
            <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-6">Proceed to Checkout</button>
            <div className="mt-4 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-2"><HiOutlineShieldCheck className="w-4 h-4 text-green-500" /> Secure checkout</div>
              <div className="flex items-center gap-2"><HiOutlineTruck className="w-4 h-4 text-primary-500" /> Free shipping above ₹500</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
