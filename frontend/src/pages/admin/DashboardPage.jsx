import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineCurrencyRupee, HiOutlineShoppingBag, HiOutlineCube, HiOutlineUsers, HiOutlineTrendingUp, HiOutlineClock, HiOutlineExclamationCircle } from 'react-icons/hi';
import { fetchDashboard } from '../../redux/slices/adminSlice';
import { formatPrice } from '../../utils/helpers';
import { PageLoader } from '../../components/ui/Loading';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((state) => state.admin);

  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  if (loading || !stats) return <PageLoader />;

  const cards = [
    { label: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: HiOutlineCurrencyRupee, color: 'from-green-500 to-emerald-600', bg: 'bg-green-50 text-green-600' },
    { label: 'Monthly Revenue', value: formatPrice(stats.monthlyRevenue), icon: HiOutlineTrendingUp, color: 'from-primary-500 to-secondary-500', bg: 'bg-primary-50 text-primary-600' },
    { label: 'Total Orders', value: stats.totalOrders, icon: HiOutlineShoppingBag, color: 'from-orange-500 to-red-500', bg: 'bg-orange-50 text-orange-600' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: HiOutlineClock, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 text-yellow-600' },
    { label: 'Total Products', value: stats.totalProducts, icon: HiOutlineCube, color: 'from-purple-500 to-indigo-600', bg: 'bg-purple-50 text-purple-600' },
    { label: 'Low Stock Items', value: stats.lowStockProducts, icon: HiOutlineExclamationCircle, color: 'from-red-500 to-pink-600', bg: 'bg-red-50 text-red-600' },
    { label: 'Total Users', value: stats.totalUsers, icon: HiOutlineUsers, color: 'from-teal-500 to-cyan-600', bg: 'bg-teal-50 text-teal-600' },
    { label: 'New Users (Month)', value: stats.newUsersThisMonth, icon: HiOutlineTrendingUp, color: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs badge ${card.bg}`}>{card.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
