import { useState, useEffect } from 'react';
import { supabase, HeroContent } from '../lib/supabase';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminHero() {
  const [content, setContent] = useState<HeroContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    fetchHeroContent();
  }, []);

  const fetchHeroContent = async () => {
    try {
      const { data, error } = await supabase
        .from('hero_content')
        .select('*')
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setContent(data);
        setImagePreview(data.hero_image_url);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load hero content' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!content) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('hero_content')
        .update({
          title: content.title,
          subtitle: content.subtitle,
          description: content.description,
          cta_button_text: content.cta_button_text,
          hero_image_url: content.hero_image_url,
          updated_at: new Date().toISOString(),
        })
        .eq('id', content.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'Hero section updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update hero content' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;
  if (!content) return <div className="text-white">No content found</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Hero Section</h2>

        {message && (
          <div className={`mb-4 p-4 rounded-lg flex items-center gap-2 ${
            message.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
          }`}>
            {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            {message.text}
          </div>
        )}

        <div className="space-y-4 bg-gray-800 p-6 rounded-lg">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Main Title</label>
            <input
              type="text"
              value={content.title}
              onChange={(e) => setContent({ ...content, title: e.target.value })}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Subtitle</label>
            <input
              type="text"
              value={content.subtitle}
              onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Description</label>
            <textarea
              value={content.description}
              onChange={(e) => setContent({ ...content, description: e.target.value })}
              rows={3}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">CTA Button Text</label>
            <input
              type="text"
              value={content.cta_button_text}
              onChange={(e) => setContent({ ...content, cta_button_text: e.target.value })}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Hero Image URL</label>
            <input
              type="text"
              value={content.hero_image_url}
              onChange={(e) => {
                setContent({ ...content, hero_image_url: e.target.value });
                setImagePreview(e.target.value);
              }}
              placeholder="https://example.com/image.jpg"
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
            />
            <p className="text-gray-400 text-sm mt-1">Recommended: 1920x1080px (JPG or PNG)</p>
          </div>

          {imagePreview && (
            <div className="mt-4">
              <p className="text-gray-300 text-sm font-medium mb-2">Image Preview:</p>
              <img src={imagePreview} alt="Hero preview" className="w-full h-64 object-cover rounded-lg" />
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
    </div>
  );
}
