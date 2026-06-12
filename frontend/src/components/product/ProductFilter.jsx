import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineAdjustments, HiOutlineX, HiOutlineChevronDown } from 'react-icons/hi';

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
];

const priceRanges = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 - ₹5,000', min: 1000, max: 5000 },
  { label: '₹5,000 - ₹15,000', min: 5000, max: 15000 },
  { label: '₹15,000 - ₹50,000', min: 15000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: 999999999 },
];

const ProductFilter = ({ categories, filters, onFilterChange, onClose }) => {
  const handleCategoryClick = (categoryId) => {
    onFilterChange({ ...filters, category: filters.category === categoryId ? '' : categoryId, page: 1 });
  };

  const handlePriceClick = (range) => {
    onFilterChange({
      ...filters,
      minPrice: filters.minPrice === range.min ? '' : range.min,
      maxPrice: filters.maxPrice === range.max ? '' : range.max,
      page: 1,
    });
  };

  const handleSortChange = (sort) => {
    onFilterChange({ ...filters, sort, page: 1 });
  };

  const clearFilters = () => {
    onFilterChange({ page: 1, limit: 12 });
  };

  const hasActiveFilters = filters.category || filters.minPrice || filters.search || filters.rating;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HiOutlineAdjustments className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Filters</h3>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button onClick={clearFilters} className="text-sm text-primary-500 hover:text-primary-600 font-medium">
              Clear All
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 rounded-lg">
              <HiOutlineX className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Sort */}
      <FilterSection title="Sort By" defaultOpen>
        <div className="space-y-1">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSortChange(option.value)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                filters.sort === option.value || (!filters.sort && option.value === 'newest')
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Categories */}
      {categories?.length > 0 && (
        <FilterSection title="Categories" defaultOpen>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => handleCategoryClick(cat._id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between ${
                  filters.category === cat._id
                    ? 'bg-primary-50 text-primary-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{cat.icon} {cat.name}</span>
                <span className="text-xs text-gray-400">{cat.productCount || 0}</span>
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      <FilterSection title="Price Range" defaultOpen>
        <div className="space-y-1">
          {priceRanges.map((range) => (
            <button
              key={range.label}
              onClick={() => handlePriceClick(range)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                filters.minPrice === range.min
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  );
};

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2"
      >
        <span className="font-medium text-sm text-gray-900">{title}</span>
        <HiOutlineChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductFilter;
