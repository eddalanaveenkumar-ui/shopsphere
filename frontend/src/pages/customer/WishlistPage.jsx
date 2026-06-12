import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HiOutlineHeart } from 'react-icons/hi';
import { fetchWishlist } from '../../redux/slices/wishlistSlice';
import { PageLoader } from '../../components/ui/Loading';
import ProductCard from '../../components/product/ProductCard';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { wishlist, loading } = useSelector((state) => state.wishlist);

  useEffect(() => { dispatch(fetchWishlist()); }, [dispatch]);

  if (loading) return <PageLoader />;

  const products = wishlist?.products || [];

  return (
    <div className="section-padding py-8 lg:py-12">
      <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mb-8">
        My Wishlist <span className="text-lg text-gray-400">({products.length} items)</span>
      </h1>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <HiOutlineHeart className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-500 mb-6">Save your favorite items here.</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
