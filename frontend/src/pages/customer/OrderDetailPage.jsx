import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineClock } from 'react-icons/hi';
import { fetchOrderById, cancelOrder } from '../../redux/slices/orderSlice';
import { PageLoader, Button } from '../../components/ui/Loading';
import { formatPrice, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const statusSteps = [
  { key: 'pending', label: 'Order Placed' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'processing', label: 'Processing' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'delivered', label: 'Delivered' },
];

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, loading } = useSelector((state) => state.orders);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => { if (id) dispatch(fetchOrderById(id)); }, [dispatch, id]);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(true);
    try { await dispatch(cancelOrder({ id, reason: 'Cancelled by user' })).unwrap(); toast.success('Order cancelled'); }
    catch (err) { toast.error(err || 'Failed'); }
    setCancelling(false);
  };

  if (loading) return <PageLoader />;
  if (!order) return <div className="section-padding py-20 text-center"><p>Order not found.</p></div>;

  const currentStepIndex = statusSteps.findIndex((s) => s.key === order.orderStatus);
  const isCancelled = order.orderStatus === 'cancelled';

  return (
    <div className="section-padding py-8 lg:py-12">
      <Link to="/orders" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6">
        <HiOutlineArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Order Status */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Order #{order.orderNumber}</h2>
                <p className="text-sm text-gray-500">Placed on {formatDate(order.createdAt)}</p>
              </div>
              {!isCancelled && ['pending', 'confirmed'].includes(order.orderStatus) && (
                <Button variant="danger" size="sm" loading={cancelling} onClick={handleCancel}>Cancel Order</Button>
              )}
            </div>

            {/* Progress Steps */}
            {isCancelled ? (
              <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl">
                <HiOutlineXCircle className="w-6 h-6 text-danger" />
                <div>
                  <p className="font-semibold text-red-700">Order Cancelled</p>
                  <p className="text-sm text-red-600">{order.cancellationReason}</p>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="flex items-center justify-between">
                  {statusSteps.map((step, i) => {
                    const isCompleted = i <= currentStepIndex;
                    const isCurrent = i === currentStepIndex;
                    return (
                      <div key={step.key} className="flex flex-col items-center relative z-10">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                          isCompleted ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' :
                          'bg-gray-100 text-gray-400'
                        }`}>
                          {isCompleted ? <HiOutlineCheckCircle className="w-5 h-5" /> : i + 1}
                        </div>
                        <p className={`text-xs mt-2 font-medium ${isCompleted ? 'text-primary-500' : 'text-gray-400'}`}>{step.label}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-0">
                  <div className="h-full bg-primary-500 transition-all duration-500" style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="card p-6">
            <h3 className="font-bold text-lg mb-4">Items</h3>
            <div className="divide-y divide-gray-100">
              {order.items?.map((item) => (
                <div key={item._id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link to={`/products/${item.product}`} className="font-semibold text-sm hover:text-primary-500">{item.name}</Link>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
          </div>

          {order.trackingNumber && (
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">Tracking</h3>
              <p className="text-sm text-gray-600">Tracking Number: <span className="font-mono font-medium">{order.trackingNumber}</span></p>
              {order.estimatedDelivery && (
                <p className="text-sm text-gray-500 mt-1">Estimated Delivery: {formatDate(order.estimatedDelivery)}</p>
              )}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{order.shippingCost === 0 ? 'FREE' : formatPrice(order.shippingCost)}</span></div>
              {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>}
              <div className="border-t pt-2"><div className="flex justify-between text-lg"><span className="font-bold">Total</span><span className="font-bold text-primary-500">{formatPrice(order.totalAmount)}</span></div></div>
            </div>

            <div className="border-t mt-4 pt-4 space-y-3">
              <h4 className="font-semibold text-sm">Shipping Address</h4>
              <div className="text-sm text-gray-600">
                <p>{order.shippingInfo?.street}</p>
                <p>{order.shippingInfo?.city}, {order.shippingInfo?.state} {order.shippingInfo?.zipCode}</p>
                <p>{order.shippingInfo?.country}</p>
                <p className="mt-1">Phone: {order.shippingInfo?.phone}</p>
              </div>
            </div>

            <div className="border-t mt-4 pt-4">
              <h4 className="font-semibold text-sm mb-2">Payment</h4>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Method: {order.paymentInfo?.method?.toUpperCase()}</span>
                <span className={`badge ${order.paymentInfo?.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {order.paymentInfo?.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
