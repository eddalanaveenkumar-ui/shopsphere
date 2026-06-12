import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiStar } from 'react-icons/hi';
import { addToCart } from '../../redux/slices/cartSlice';
import { addToWishlistAsync, removeFromWishlistAsync } from '../../redux/slices/wishlistSlice';
import { formatPrice, getImageUrl, calculateDiscount, getStockStatus } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ProductCard = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistProducts = useSelector((state) => state.wishlist.wishlist?.products || []);
  const isInWishlist = wishlistProducts.some((p) => p._id === product._id);

  const stockStatus = getStockStatus(product.stock);
  const discount = calculateDiscount(product.price, product.comparePrice);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    setIsAddingToCart(true);
    try {
      await dispatch(addToCart({ productId: product._id, quantity: 1 })).unwrap();
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error || 'Failed to add to cart');
    }
    setIsAddingToCart(false);
  };

  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please login to manage wishlist');
      return;
    }
    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlistAsync(product._id)).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlistAsync(product._id)).unwrap();
        toast.success('Added to wishlist!');
      }
    } catch (error) {
      toast.error(error || 'Failed to update wishlist');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <Link to={`/products/${product._id}`} className="block card card-hover overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={getImageUrl(product.images)}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3">
              <span className="badge bg-danger text-white shadow-lg">
                -{discount}%
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className="absolute top-3 right-3 p-2.5 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-200"
          >
            {isInWishlist ? (
              <HiHeart className="w-5 h-5 text-danger" />
            ) : (
              <HiOutlineHeart className="w-5 h-5 text-gray-700" />
            )}
          </button>

          {/* Add to Cart Overlay */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent"
          >
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAddingToCart}
              className="w-full bg-white text-gray-900 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary-500 hover:text-white transition-all duration-200 shadow-lg disabled:opacity-50"
            >
              {isAddingToCart ? (
                <div className="w-5 h-5 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin" />
              ) : (
                <>
                  <HiOutlineShoppingBag className="w-4 h-4" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </>
              )}
            </button>
          </motion.div>

          {/* Stock Status */}
          {product.stock <= 10 && product.stock > 0 && (
            <div className="absolute bottom-3 left-3">
              <span className="badge bg-warning/90 text-white text-xs shadow-lg">
                Only {product.stock} left
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          {product.category?.name && (
            <p className="text-xs font-medium text-primary-500 uppercase tracking-wider mb-1">
              {product.category.name}
            </p>
          )}

          {/* Title */}
          <h3 className="font-semibold text-gray-900 text-sm lg:text-base mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
            {product.title}
          </h3>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <HiStar className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">{product.rating}</span>
              <span className="text-xs text-gray-400">({product.numReviews})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
