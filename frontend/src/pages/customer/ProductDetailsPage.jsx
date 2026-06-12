import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineHeart, HiHeart, HiStar, HiOutlineMinus, HiOutlinePlus, HiOutlineCheck, HiOutlineShare, HiOutlineArrowLeft } from 'react-icons/hi';
import { fetchProductById, clearProduct } from '../../redux/slices/productSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import { addToWishlistAsync, removeFromWishlistAsync } from '../../redux/slices/wishlistSlice';
import { PageLoader } from '../../components/ui/Loading';
import { formatPrice, calculateDiscount, getStockStatus, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, relatedProducts, productLoading } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  const wishlistProducts = useSelector((state) => state.wishlist.wishlist?.products || []);
  const isInWishlist = product && wishlistProducts.some((p) => p._id === product._id);
  const discount = product ? calculateDiscount(product.price, product.comparePrice) : 0;
  const stockStatus = product ? getStockStatus(product.stock) : {};

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => dispatch(clearProduct());
  }, [dispatch, id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) { toast.error('Please login first'); return; }
    setAddingToCart(true);
    try {
      await dispatch(addToCart({ productId: product._id, quantity })).unwrap();
      toast.success('Added to cart!');
    } catch (err) { toast.error(err || 'Failed'); }
    setAddingToCart(false);
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) { toast.error('Please login first'); return; }
    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlistAsync(product._id)).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlistAsync(product._id)).unwrap();
        toast.success('Added to wishlist!');
      }
    } catch (err) { toast.error(err || 'Failed'); }
  };

  if (productLoading) return <PageLoader />;
  if (!product) return <div className="section-padding py-20 text-center"><p className="text-gray-500">Product not found.</p></div>;

  const images = product.images?.length > 0 ? product.images : [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' }];

  return (
    <div className="section-padding py-8 lg:py-12">
      {/* Back Link */}
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6">
        <HiOutlineArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={images[selectedImage]?.url}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 badge bg-danger text-white text-sm shadow-lg">
                -{discount}%
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-primary-500' : 'border-gray-200'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            {product.category?.name && (
              <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                {product.category.name}
              </span>
            )}
            <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mt-2">
              {product.title}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} ({product.numReviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
            {product.comparePrice > product.price && (
              <>
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>
                <span className="badge bg-green-100 text-green-800">Save {formatPrice(product.comparePrice - product.price)}</span>
              </>
            )}
          </div>

          {/* Stock Status */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
            stockStatus.label === 'In Stock' ? 'bg-green-50 text-green-700' :
            stockStatus.label.includes('left') ? 'bg-orange-50 text-orange-700' : 'bg-red-50 text-red-700'
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              stockStatus.label === 'In Stock' ? 'bg-green-500' :
              stockStatus.label.includes('left') ? 'bg-orange-500' : 'bg-red-500'
            }`} />
            {stockStatus.label}
          </div>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-gray-600 leading-relaxed">{product.shortDescription}</p>
          )}

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Colors</h3>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.hex}
                    className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-primary-500 transition-all"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Size</h3>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button key={size} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:border-primary-500 hover:text-primary-500 transition-all">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-xl">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-200 rounded-l-xl transition-all"
              >
                <HiOutlineMinus className="w-5 h-5" />
              </button>
              <span className="px-6 font-semibold min-w-[3rem] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="p-3 hover:bg-gray-200 rounded-r-xl transition-all"
              >
                <HiOutlinePlus className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || addingToCart}
              className="btn-primary flex-1 !py-3.5 flex items-center justify-center gap-2"
            >
              {addingToCart ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <HiOutlineShoppingBag className="w-5 h-5" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </>
              )}
            </button>

            <button
              onClick={handleToggleWishlist}
              className="p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
            >
              {isInWishlist ? <HiHeart className="w-5 h-5 text-danger" /> : <HiOutlineHeart className="w-5 h-5" />}
            </button>
          </div>

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="border-t border-gray-100 pt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <HiOutlineCheck className="w-5 h-5 text-success flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Description */}
          {product.description && (
            <div className="border-t border-gray-100 pt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      {product.reviews?.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-8">Customer Reviews</h2>
          <div className="space-y-6 max-w-2xl">
            {product.reviews.map((review) => (
              <div key={review._id} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold">
                    {review.user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{review.user?.name || 'Anonymous'}</p>
                    <p className="text-xs text-gray-400">{formatDate(review.createdAt)}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <HiStar key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </div>
                {review.title && <h4 className="font-semibold text-sm mb-1">{review.title}</h4>}
                <p className="text-sm text-gray-600">{review.comment}</p>
                {review.isVerifiedPurchase && (
                  <span className="inline-flex items-center gap-1 text-xs text-green-600 mt-2">
                    <HiOutlineCheck className="w-3 h-3" /> Verified Purchase
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts?.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-8">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.slice(0, 4).map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/products/${product._id}`} className="card p-3 group block">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3">
                    <img
                      src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-medium text-sm text-gray-900 line-clamp-2">{product.title}</h3>
                  <p className="font-bold text-primary-500 mt-1">{formatPrice(product.price)}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
