import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';

const fadeInUp = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

const AboutPage = () => (
  <div className="overflow-hidden">
    <section className="section-padding py-20 lg:py-28">
      <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
        <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">About Us</span>
        <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-900 mt-3 mb-6">
          We're on a mission to redefine <span className="gradient-text">online shopping</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          ShopSphere is a premium e-commerce platform that brings together the best products from around the world. 
          We believe in quality, convenience, and exceptional customer experience.
        </p>
      </motion.div>
    </section>

    <section className="py-20 bg-white">
      <div className="section-padding">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2024, ShopSphere started with a simple idea: make premium products accessible to everyone. 
              What began as a small online store has grown into a trusted marketplace serving thousands of customers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We partner with top brands and artisans to curate a collection that combines quality, style, and value. 
              Every product on our platform goes through a rigorous selection process.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800" alt="About ShopSphere" className="w-full h-80 object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="section-padding py-20">
      <div className="grid sm:grid-cols-3 gap-8 text-center">
        {[
          { value: '10K+', label: 'Products' },
          { value: '50K+', label: 'Happy Customers' },
          { value: '100+', label: 'Brand Partners' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="text-4xl font-display font-bold gradient-text">{stat.value}</div>
            <p className="text-gray-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="py-20 bg-gradient-to-br from-primary-500 to-secondary-500">
      <div className="section-padding text-center text-white">
        <motion.div {...fadeInUp}>
          <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">Ready to Shop?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">Join thousands of happy customers and discover products you'll love.</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
            Start Shopping <HiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  </div>
);

export default AboutPage;
