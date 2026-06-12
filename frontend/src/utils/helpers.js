export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateShort = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getImageUrl = (images) => {
  if (!images || images.length === 0) {
    return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';
  }
  return images[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';
};

export const calculateDiscount = (price, comparePrice) => {
  if (!comparePrice || comparePrice <= price) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
};

export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const getOrderStatusColor = (status) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    processing: 'bg-indigo-100 text-indigo-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getStockStatus = (stock, threshold = 10) => {
  if (stock === 0) return { label: 'Out of Stock', color: 'text-red-600', badge: 'bg-red-100 text-red-800' };
  if (stock <= threshold) return { label: `Only ${stock} left`, color: 'text-orange-600', badge: 'bg-orange-100 text-orange-800' };
  return { label: 'In Stock', color: 'text-green-600', badge: 'bg-green-100 text-green-800' };
};

export const generateOrderStatusSteps = (currentStatus) => {
  const steps = [
    { key: 'pending', label: 'Order Placed' },
    { key: 'confirmed', label: 'Confirmed' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
  ];

  const currentIndex = steps.findIndex((s) => s.key === currentStatus);
  if (currentStatus === 'cancelled') {
    return steps.map((s, i) => ({ ...s, completed: i <= currentIndex, cancelled: false }));
  }

  return steps.map((s, i) => ({
    ...s,
    completed: i <= currentIndex,
    cancelled: false,
  }));
};

export const getInitials = (name) => {
  if (!name) return 'U';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};
