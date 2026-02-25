import { useState, useEffect } from 'react';
import { supabase, AboutContent } from '../lib/supabase';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminAbout() {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    fetchAboutContent();
  }, []);

  const fetchAboutContent = async () => {
    try {
      const { data, error } = await supabase
        .from('about_content')
        .select('*')
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setContent(data);
        setImagePreview(data.about_image_url);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load about content' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!content) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('about_content')
        .update({
          title: content.title,
          description: content.description,
          experience_years: content.experience_years,
          clients_served: content.clients_served,
          certifications: content.certifications,
          about_image_url: content.about_image_url,
          updated_at: new Date().toISOString(),
        })
        .eq('id', content.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'About section updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update about content' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;
  if (!content) return <div className="text-white">No content found</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">About Section</h2>

      {message && (
        <div className={`p-4 rounded-lg flex items-center gap-2 ${
          message.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
        }`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {message.text}
        </div>
      )}

      <div className="space-y-4 bg-gray-800 p-6 rounded-lg">
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Section Title</label>
          <input
            type="text"
            value={content.title}
            onChange={(e) => setContent({ ...content, title: e.target.value })}
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Description</label>
          <textarea
            value={content.description}
            onChange={(e) => setContent({ ...content, description: e.target.value })}
            rows={5}
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Years of Experience</label>
            <input
              type="number"
              value={content.experience_years}
              onChange={(e) => setContent({ ...content, experience_years: parseInt(e.target.value) || 0 })}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Clients Served</label>
            <input
              type="number"
              value={content.clients_served}
              onChange={(e) => setContent({ ...content, clients_served: parseInt(e.target.value) || 0 })}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Certifications</label>
          <textarea
            value={content.certifications}
            onChange={(e) => setContent({ ...content, certifications: e.target.value })}
            rows={3}
            placeholder="e.g., Professional Makeup Artist, Bridal Specialist"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">About Image URL</label>
          <input
            type="text"
            value={content.about_image_url}
            onChange={(e) => {
              setContent({ ...content, about_image_url: e.target.value });
              setImagePreview(e.target.value);
            }}
            placeholder="https://example.com/image.jpg"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
          />
          <p className="text-gray-400 text-sm mt-1">Recommended: 600x400px (JPG or PNG)</p>
        </div>

        {imagePreview && (
          <div className="mt-4">
            <p className="text-gray-300 text-sm font-medium mb-2">Image Preview:</p>
            <img src={imagePreview} alt="About preview" className="w-full h-64 object-cover rounded-lg" />
          </div>
        )}

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition"
        >
          <Save size={20} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
