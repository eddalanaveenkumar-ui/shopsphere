import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineCube } from 'react-icons/hi';
import { fetchOrders } from '../../redux/slices/orderSlice';
import { PageLoader } from '../../components/ui/Loading';
import { formatPrice, formatDate, getOrderStatusColor } from '../../utils/helpers';

const OrderHistoryPage = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => { dispatch(fetchOrders({})); }, [dispatch]);

  if (loading) return <PageLoader />;

  return (
    <div className="section-padding py-8 lg:py-12">
      <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <HiOutlineCube className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
          <Link to="/products" className="btn-primary inline-flex mt-4">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <Link to={`/orders/${order._id}`} className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">#{order.orderNumber}</h3>
                    <span className={`badge ${getOrderStatusColor(order.orderStatus)}`}>
                      {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{order.items.length} items • {formatDate(order.createdAt)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    {order.items.slice(0, 4).map((item) => (
                      <div key={item._id} className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {order.items.length > 4 && <span className="text-xs text-gray-400">+{order.items.length - 4}</span>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{formatPrice(order.totalAmount)}</p>
                  <span className="text-sm text-primary-500 font-medium hover:underline">View Details</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
