import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchAnalytics } from '../../redux/slices/adminSlice';
import { formatPrice } from '../../utils/helpers';
import { PageLoader } from '../../components/ui/Loading';

const AnalyticsPage = () => {
  const dispatch = useDispatch();
  const { analytics, loading } = useSelector((state) => state.admin);
  const [period, setPeriod] = useState('monthly');

  useEffect(() => { dispatch(fetchAnalytics({ period })); }, [dispatch, period]);

  if (loading || !analytics) return <PageLoader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-900">Analytics</h1>
        <div className="flex gap-2">
          {['daily', 'monthly', 'yearly'].map((p) => (
            <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${period === p ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Sales Chart */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">Sales Overview</h3>
        {analytics.salesData?.length > 0 ? (
          <div className="space-y-3">
            {analytics.salesData.slice(-10).map((sale) => (
              <div key={sale._id} className="flex items-center gap-4">
                <span className="text-sm text-gray-600 w-24">{sale._id}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, (sale.totalRevenue / Math.max(...analytics.salesData.map((s) => s.totalRevenue))) * 100)}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-24 text-right">{formatPrice(sale.totalRevenue)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No sales data available yet.</p>
        )}
      </div>

      {/* Top Products */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">Top Products</h3>
        {analytics.topProducts?.length > 0 ? (
          <div className="space-y-4">
            {analytics.topProducts.slice(0, 5).map((product, i) => (
              <div key={product._id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-50 text-primary-600 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="text-sm font-medium">{product.name}</span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-gray-500">{product.totalSold} sold</span>
                  <span className="font-medium">{formatPrice(product.totalRevenue)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No product data yet.</p>
        )}
      </div>

      {/* Category Breakdown */}
      <div className="card p-6">
        <h3 className="font-semibold text-lg mb-4">Category Performance</h3>
        {analytics.categoryBreakdown?.length > 0 ? (
          <div className="space-y-3">
            {analytics.categoryBreakdown.map((cat) => (
              <div key={cat._id || 'unknown'} className="flex items-center justify-between">
                <span className="text-sm font-medium">{cat._id || 'Uncategorized'}</span>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-gray-500">{cat.totalSold} units</span>
                  <span className="font-medium">{formatPrice(cat.totalRevenue)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No category data yet.</p>
        )}
      </div>
    </div>
  );
};

export default AnalyticsPage;
