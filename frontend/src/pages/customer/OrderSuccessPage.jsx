import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle, HiOutlineShoppingBag, HiOutlineArrowRight } from 'react-icons/hi';
import { fetchOrderById, clearRecentOrder } from '../../redux/slices/orderSlice';
import { PageLoader } from '../../components/ui/Loading';
import { formatPrice } from '../../utils/helpers';

const OrderSuccessPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    if (id) dispatch(fetchOrderById(id));
    return () => dispatch(clearRecentOrder());
  }, [dispatch, id]);

  if (loading) return <PageLoader />;
  if (!order) return null;

  return (
    <div className="section-padding py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto text-center"
      >
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <HiOutlineCheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-2">Thank you for your purchase.</p>
        <p className="text-sm text-gray-400 mb-8">
          Order #{order.orderNumber} - {formatPrice(order.totalAmount)}
        </p>

        <div className="bg-green-50 rounded-2xl p-6 mb-8">
          <p className="text-sm text-green-800">
            We've sent a confirmation to your email. Your order will be delivered within 5-7 business days.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to={`/orders/${order._id}`} className="btn-primary flex items-center gap-2">
            Track Order <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/products" className="btn-secondary flex items-center gap-2">
            Continue Shopping <HiOutlineShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccessPage;
