import { useState, useEffect } from 'react';
import { supabase, Service } from '../lib/supabase';
import { Save, Trash2, Plus, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load services' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddService = async () => {
    setSaving(true);
    try {
      const newService: Partial<Service> = {
        name: 'New Service',
        description: 'Service description',
        price: 0,
        image_url: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
        category: 'Category',
        display_order: Math.max(...services.map(s => s.display_order), 0) + 1,
        is_active: true,
      };

      const { data, error } = await supabase
        .from('services')
        .insert([newService])
        .select()
        .single();

      if (error) throw error;
      setServices([...services, data]);
      setMessage({ type: 'success', text: 'Service added successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add service' });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateService = async (service: Service) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('services')
        .update({
          name: service.name,
          description: service.description,
          price: service.price,
          image_url: service.image_url,
          category: service.category,
          display_order: service.display_order,
          is_active: service.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq('id', service.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'Service updated successfully!' });
      setEditingId(null);
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update service' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setServices(services.filter(s => s.id !== id));
      setMessage({ type: 'success', text: 'Service deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete service' });
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Services</h2>
        <button
          onClick={handleAddService}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Service
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg flex items-center gap-2 ${
          message.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
        }`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {message.text}
        </div>
      )}

      <div className="space-y-4">
        {services.map((service) => (
          <div key={service.id} className="bg-gray-800 p-6 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Service Name</label>
                <input
                  type="text"
                  value={service.name}
                  onChange={(e) => {
                    const updated = { ...service, name: e.target.value };
                    setServices(services.map(s => s.id === service.id ? updated : s));
                  }}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Category</label>
                <input
                  type="text"
                  value={service.category}
                  onChange={(e) => {
                    const updated = { ...service, category: e.target.value };
                    setServices(services.map(s => s.id === service.id ? updated : s));
                  }}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Description</label>
              <textarea
                value={service.description}
                onChange={(e) => {
                  const updated = { ...service, description: e.target.value };
                  setServices(services.map(s => s.id === service.id ? updated : s));
                }}
                rows={3}
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Price (₹)</label>
                <input
                  type="number"
                  value={service.price}
                  onChange={(e) => {
                    const updated = { ...service, price: parseInt(e.target.value) || 0 };
                    setServices(services.map(s => s.id === service.id ? updated : s));
                  }}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Display Order</label>
                <input
                  type="number"
                  value={service.display_order}
                  onChange={(e) => {
                    const updated = { ...service, display_order: parseInt(e.target.value) || 0 };
                    setServices(services.map(s => s.id === service.id ? updated : s));
                  }}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Image URL</label>
              <input
                type="text"
                value={service.image_url}
                onChange={(e) => {
                  const updated = { ...service, image_url: e.target.value };
                  setServices(services.map(s => s.id === service.id ? updated : s));
                }}
                placeholder="https://example.com/image.jpg"
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
              />
              <p className="text-gray-400 text-sm mt-1">Recommended: 500x400px (JPG or PNG)</p>
            </div>

            {service.image_url && (
              <img src={service.image_url} alt={service.name} className="w-full h-48 object-cover rounded-lg" />
            )}

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={service.is_active}
                onChange={(e) => {
                  const updated = { ...service, is_active: e.target.checked };
                  setServices(services.map(s => s.id === service.id ? updated : s));
                }}
                className="w-5 h-5"
              />
              <label className="text-gray-300">Active</label>
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={() => handleUpdateService(service)}
                disabled={saving}
                className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <Save size={18} /> {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={() => handleDeleteService(service.id)}
                className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
