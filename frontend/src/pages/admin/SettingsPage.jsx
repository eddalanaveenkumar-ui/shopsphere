import { useState } from 'react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    siteName: 'ShopSphere',
    siteDescription: 'Premium E-Commerce Experience',
    supportEmail: 'support@shopsphere.com',
    supportPhone: '+91 1800-123-4567',
    currency: 'INR',
    freeShippingThreshold: 500,
    shippingCost: 49,
    taxRate: 18,
  });

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Settings saved!');
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-gray-900 mb-6">Settings</h1>

      <form onSubmit={handleSubmit} className="card p-6 lg:p-8 space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
            <input type="text" name="siteName" value={settings.siteName} onChange={handleChange} className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Site Description</label>
            <input type="text" name="siteDescription" value={settings.siteDescription} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
            <input type="email" name="supportEmail" value={settings.supportEmail} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Support Phone</label>
            <input type="text" name="supportPhone" value={settings.supportPhone} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
            <select name="currency" value={settings.currency} onChange={handleChange} className="input-field">
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <h3 className="font-semibold text-gray-900 mb-3">Shipping Settings</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Free Shipping Threshold (₹)</label>
                <input type="number" name="freeShippingThreshold" value={settings.freeShippingThreshold} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Cost (₹)</label>
                <input type="number" name="shippingCost" value={settings.shippingCost} onChange={handleChange} className="input-field" />
              </div>
            </div>
          </div>
          <div className="sm:col-span-2">
            <h3 className="font-semibold text-gray-900 mb-3">Tax Settings</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
              <input type="number" name="taxRate" value={settings.taxRate} onChange={handleChange} className="input-field" max="100" />
            </div>
          </div>
        </div>

        <button type="submit" className="btn-primary">Save Settings</button>
      </form>
    </div>
  );
};

export default SettingsPage;
