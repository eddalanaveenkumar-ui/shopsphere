import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchCategories } from '../../redux/slices/productSlice';
import { PageLoader } from '../../components/ui/Loading';

const CategoryPage = () => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.products);

  useEffect(() => { dispatch(fetchCategories()); }, [dispatch]);

  if (loading) return <PageLoader />;

  return (
    <div className="section-padding py-8 lg:py-12">
      <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mb-8">Shop by Category</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={`/products?category=${cat._id}`} className="card p-8 text-center hover:border-primary-500/30 group block h-full">
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{cat.icon || '📦'}</div>
              <h3 className="font-semibold text-lg">{cat.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{cat.productCount || 0} Products</p>
              {cat.description && <p className="text-xs text-gray-400 mt-2 line-clamp-2">{cat.description}</p>}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
