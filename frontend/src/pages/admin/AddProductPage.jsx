import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../api';
import { Button } from '../../components/ui/Loading';
import toast from 'react-hot-toast';

const AddProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [formData, setFormData] = useState({
    title: '', description: '', shortDescription: '', price: '', comparePrice: '', stock: '',
    category: '', brand: '', tags: '', features: '',
    isFeatured: false, isActive: true,
  });

  useEffect(() => {
    categoryAPI.getAll().then(({ data }) => setCategories(data.categories)).catch(() => {});
    if (isEditing) {
      productAPI.getById(id).then(({ data }) => {
        const p = data.product;
        setFormData({
          title: p.title, description: p.description, shortDescription: p.shortDescription || '',
          price: p.price, comparePrice: p.comparePrice || '', stock: p.stock,
          category: p.category?._id || '', brand: p.brand || '', tags: p.tags?.join(', ') || '',
          features: p.features?.join('\n') || '', isFeatured: p.isFeatured, isActive: p.isActive,
        });
      }).finally(() => setFetching(false));
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        comparePrice: parseFloat(formData.comparePrice) || 0,
        stock: parseInt(formData.stock),
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
        features: formData.features.split('\n').filter(Boolean),
      };
      if (isEditing) {
        await productAPI.update(id, data);
        toast.success('Product updated!');
      } else {
        await productAPI.create(data);
        toast.success('Product created!');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save product');
    }
    setLoading(false);
  };

  if (fetching) return <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-display font-bold text-gray-900 mb-6">{isEditing ? 'Edit Product' : 'Add Product'}</h1>

      <form onSubmit={handleSubmit} className="card p-6 lg:p-8 space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="input-field" required />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea rows={4} name="description" value={formData.description} onChange={handleChange} className="input-field resize-none" required />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
            <input type="text" name="shortDescription" value={formData.shortDescription} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className="input-field" step="0.01" min="0" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Compare Price</label>
            <input type="number" name="comparePrice" value={formData.comparePrice} onChange={handleChange} className="input-field" step="0.01" min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} className="input-field" min="0" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select name="category" value={formData.category} onChange={handleChange} className="input-field" required>
              <option value="">Select category</option>
              {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
            <input type="text" name="brand" value={formData.brand} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} className="input-field" placeholder="electronics, audio, wireless" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Features (one per line)</label>
            <textarea rows={3} name="features" value={formData.features} onChange={handleChange} className="input-field resize-none" />
          </div>
          <div className="sm:col-span-2 flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} className="rounded border-gray-300 text-primary-500" />
              <span className="text-sm">Featured Product</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="rounded border-gray-300 text-primary-500" />
              <span className="text-sm">Active</span>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" loading={loading}>{isEditing ? 'Update Product' : 'Create Product'}</Button>
          <button type="button" onClick={() => navigate('/admin/products')} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;
