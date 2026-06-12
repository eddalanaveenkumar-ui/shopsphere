import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineLockClosed, HiOutlineCamera } from 'react-icons/hi';
import { updateProfile } from '../../redux/slices/authSlice';
import { Button } from '../../components/ui/Loading';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateProfile({
        name: formData.name,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
      })).unwrap();
      toast.success('Profile updated!');
      setIsEditing(false);
    } catch (err) {
      toast.error(err || 'Update failed');
    }
  };

  return (
    <div className="section-padding py-8 lg:py-12">
      <h1 className="text-2xl lg:text-4xl font-display font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <HiOutlineUser className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg">Personal Information</h3>
              </div>
              {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="btn-secondary !py-2 !px-4 !text-sm">Edit</button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" value={user?.email} disabled className="input-field bg-gray-50 cursor-not-allowed" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                    <input type="text" name="street" value={formData.street} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                    <input type="text" name="state" value={formData.state} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                    <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} className="input-field" />
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Button type="submit" loading={loading}>Save Changes</Button>
                  <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><p className="text-xs text-gray-500 uppercase tracking-wider">Name</p><p className="font-medium">{user?.name}</p></div>
                  <div><p className="text-xs text-gray-500 uppercase tracking-wider">Email</p><p className="font-medium">{user?.email}</p></div>
                  <div><p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p><p className="font-medium">{user?.phone || 'Not set'}</p></div>
                  <div><p className="text-xs text-gray-500 uppercase tracking-wider">Member Since</p><p className="font-medium">{new Date(user?.createdAt).toLocaleDateString()}</p></div>
                </div>
                {user?.address?.street && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Address</p>
                    <p className="text-sm text-gray-700">{user.address.street}, {user.address.city}, {user.address.state} {user.address.zipCode}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card p-6 text-center">
            <div className="w-24 h-24 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-3xl font-bold">{user?.name?.charAt(0)?.toUpperCase()}</span>
            </div>
            <h3 className="font-semibold text-lg">{user?.name}</h3>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className="inline-block mt-2 badge bg-primary-100 text-primary-700">
              {user?.role === 'admin' ? 'Admin' : 'Customer'}
            </span>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <div className="space-y-2">
              <a href="/orders" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">My Orders</a>
              <a href="/wishlist" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Wishlist</a>
              <a href="/cart" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Cart</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
