import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HiArrowRight, HiOutlineShieldCheck, HiOutlineTruck, HiOutlineRefresh, HiOutlineSupport } from 'react-icons/hi';
import { fetchFeaturedProducts, fetchCategories } from '../redux/slices/productSlice';
import ProductCard from '../components/product/ProductCard';
import { Spinner } from '../components/ui/Loading';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true },
};

const LandingPage = () => {
  const dispatch = useDispatch();
  const { featuredProducts, categories, loading } = useSelector((state) => state.products);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  // Floating items for hero
  const floatingItems = ['🛍️', '🚀', '💎', '✨', '🎯'];

  return (
    <div className="overflow-hidden">
      {/* ===================== HERO SECTION ===================== */}
      <motion.section style={{ opacity: heroOpacity, scale: heroScale }} className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50" />
        <div className="absolute top-20 -left-32 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-32 w-96 h-96 bg-secondary-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary-500/5 via-secondary-500/5 to-accent-500/5 rounded-full blur-3xl" />

        {/* Floating Elements */}
        {floatingItems.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl hidden lg:block"
            style={{
              top: `${15 + i * 18}%`,
              left: `${5 + (i % 3) * 40}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          >
            {emoji}
          </motion.div>
        ))}

        <div className="section-padding relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/80 backdrop-blur-sm rounded-full text-sm font-medium text-primary-700 mb-6"
              >
                <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                Premium E-Commerce Experience
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold leading-tight mb-6"
              >
                <span className="gradient-text">Shop Smarter</span>
                <br />
                <span className="text-gray-900">Live Better</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8"
              >
                Discover curated products with AI-powered recommendations. Experience the future of online shopping.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link to="/products" className="btn-primary text-lg !px-8 !py-4 group">
                  Shop Now
                  <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="btn-secondary text-lg !px-8 !py-4">
                  Learn More
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
              >
                {[
                  { value: '10K+', label: 'Products' },
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '100+', label: 'Brands' },
                  { value: '4.9★', label: 'Average Rating' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ===================== FEATURES SECTION ===================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-padding">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-gray-900 mt-3 mb-4">
              Designed for the <span className="gradient-text">Modern Shopper</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Every detail crafted to give you the best shopping experience possible.</p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HiOutlineTruck, title: 'Free Shipping', description: 'Free delivery on orders above ₹500 with real-time tracking' },
              { icon: HiOutlineShieldCheck, title: 'Secure Payment', description: '256-bit SSL encrypted payments with multiple options' },
              { icon: HiOutlineRefresh, title: 'Easy Returns', description: '30-day hassle-free return policy with free pickup' },
              { icon: HiOutlineSupport, title: '24/7 Support', description: 'Round-the-clock customer support via chat & email' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0, transition: { delay: i * 0.1 } },
                }}
                className="card p-6 lg:p-8 text-center group hover:border-primary-500/20"
              >
                <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== FEATURED PRODUCTS ===================== */}
      <section className="py-20 lg:py-28">
        <div className="section-padding">
          <motion.div {...fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12">
            <div>
              <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Featured Products</span>
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-gray-900 mt-3">
                Trending Now
              </h2>
            </div>
            <Link to="/products" className="btn-secondary !rounded-xl mt-4 sm:mt-0 group">
              View All
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-12"><Spinner size="xl" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product, index) => (
                <ProductCard key={product._id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================== CATEGORIES ===================== */}
      {categories?.length > 0 && (
        <section className="py-20 lg:py-28 bg-white">
          <div className="section-padding">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Categories</span>
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-gray-900 mt-3">
                Shop by <span className="gradient-text">Category</span>
              </h2>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat._id}
                  variants={{
                    initial: { opacity: 0, scale: 0.9 },
                    whileInView: { opacity: 1, scale: 1, transition: { delay: i * 0.05 } },
                  }}
                >
                  <Link
                    to={`/products?category=${cat._id}`}
                    className="card p-6 text-center hover:border-primary-500/30 group block"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">{cat.icon || '📦'}</div>
                    <h3 className="font-semibold text-sm">{cat.name}</h3>
                    <p className="text-xs text-gray-400 mt-1">{cat.productCount || 0} items</p>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="section-padding">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">Join thousands of happy customers who love shopping with us.</p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Priya Sharma', role: 'Regular Customer', text: 'The quality of products exceeded my expectations. Fast delivery and excellent customer service!', rating: 5 },
              { name: 'Rahul Verma', role: 'Premium Member', text: 'ShopSphere has become my go-to for shopping. The curated collections save me so much time.', rating: 5 },
              { name: 'Ananya Patel', role: 'First-time Buyer', text: 'Amazing first experience! The product recommendations were spot-on. Will definitely shop again.', rating: 5 },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0, transition: { delay: i * 0.1 } },
                }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-white/90 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-white/60 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== TRUST BADGES ===================== */}
      <section className="py-16 bg-gray-50">
        <div className="section-padding">
          <motion.div {...fadeInUp} className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {['Trustpilot 4.9★', 'SSL Secure', '100% Authentic', 'Fast Delivery', 'Easy Returns'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <span className="w-2 h-2 bg-success rounded-full" />
                {badge}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-20 lg:py-28">
        <div className="section-padding">
          <motion.div {...fadeInUp} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 p-8 lg:p-16 text-center text-white">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">
                Ready to Transform Your Shopping Experience?
              </h2>
              <p className="text-white/90 mb-8 text-lg">
                Join ShopSphere today and get exclusive access to premium products, deals, and a seamless shopping experience.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl group">
                Get Started Free
                <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
