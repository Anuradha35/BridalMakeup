import { useState, useEffect } from 'react';
import { supabase, Testimonial } from '../lib/supabase';
import { Save, Trash2, Plus, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load testimonials' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddTestimonial = async () => {
    setSaving(true);
    try {
      const newTestimonial: Partial<Testimonial> = {
        client_name: 'New Client',
        content: 'Testimonial content',
        rating: 5,
        image_url: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
        service_type: 'Bridal',
        is_active: true,
      };

      const { data, error } = await supabase
        .from('testimonials')
        .insert([newTestimonial])
        .select()
        .single();

      if (error) throw error;
      setTestimonials([data, ...testimonials]);
      setMessage({ type: 'success', text: 'Testimonial added successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add testimonial' });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateTestimonial = async (testimonial: Testimonial) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({
          client_name: testimonial.client_name,
          content: testimonial.content,
          rating: testimonial.rating,
          image_url: testimonial.image_url,
          service_type: testimonial.service_type,
          is_active: testimonial.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq('id', testimonial.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'Testimonial updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update testimonial' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTestimonials(testimonials.filter(t => t.id !== id));
      setMessage({ type: 'success', text: 'Testimonial deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete testimonial' });
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Client Testimonials</h2>
        <button
          onClick={handleAddTestimonial}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Testimonial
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
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-gray-800 p-6 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Client Name</label>
                <input
                  type="text"
                  value={testimonial.client_name}
                  onChange={(e) => {
                    const updated = { ...testimonial, client_name: e.target.value };
                    setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                  }}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Service Type</label>
                <input
                  type="text"
                  value={testimonial.service_type}
                  onChange={(e) => {
                    const updated = { ...testimonial, service_type: e.target.value };
                    setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                  }}
                  placeholder="e.g., Bridal, Party, Photoshoot"
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Testimonial Content</label>
              <textarea
                value={testimonial.content}
                onChange={(e) => {
                  const updated = { ...testimonial, content: e.target.value };
                  setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                }}
                rows={3}
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Rating (1-5)</label>
              <select
                value={testimonial.rating}
                onChange={(e) => {
                  const updated = { ...testimonial, rating: parseInt(e.target.value) };
                  setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                }}
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
              >
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r} value={r}>{'⭐'.repeat(r)} {r} Star{r > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Client Image URL</label>
              <input
                type="text"
                value={testimonial.image_url}
                onChange={(e) => {
                  const updated = { ...testimonial, image_url: e.target.value };
                  setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                }}
                placeholder="https://example.com/image.jpg"
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
              />
              <p className="text-gray-400 text-sm mt-1">Recommended: 200x200px (JPG or PNG)</p>
            </div>

            {testimonial.image_url && (
              <img src={testimonial.image_url} alt={testimonial.client_name} className="w-32 h-32 object-cover rounded-lg" />
            )}

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={testimonial.is_active}
                onChange={(e) => {
                  const updated = { ...testimonial, is_active: e.target.checked };
                  setTestimonials(testimonials.map(t => t.id === testimonial.id ? updated : t));
                }}
                className="w-5 h-5"
              />
              <label className="text-gray-300">Active</label>
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={() => handleUpdateTestimonial(testimonial)}
                disabled={saving}
                className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <Save size={18} /> {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={() => handleDeleteTestimonial(testimonial.id)}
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
