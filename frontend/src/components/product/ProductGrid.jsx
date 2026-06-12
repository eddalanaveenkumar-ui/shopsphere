import ProductCard from './ProductCard';
import { ProductGridSkeleton } from '../ui/Loading';
import { motion } from 'framer-motion';

const ProductGrid = ({ products, loading, emptyMessage = 'No products found' }) => {
  if (loading) return <ProductGridSkeleton />;

  if (!products || products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="text-6xl mb-4">📦</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{emptyMessage}</h3>
        <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
      {products.map((product, index) => (
        <ProductCard key={product._id} product={product} index={index} />
      ))}
    </div>
  );
};

export default ProductGrid;
