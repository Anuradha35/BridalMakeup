import { useState, useEffect } from 'react';
import { supabase, PortfolioImage } from '../lib/supabase';
import { Save, Trash2, Plus, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminPortfolio() {
  const [images, setImages] = useState<PortfolioImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchPortfolioImages();
  }, []);

  const fetchPortfolioImages = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolio_images')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setImages(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load portfolio images' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddImage = async () => {
    setSaving(true);
    try {
      const newImage: Partial<PortfolioImage> = {
        title: 'New Portfolio Image',
        description: 'Image description',
        image_url: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
        category: 'Bridal',
        display_order: Math.max(...images.map(i => i.display_order), 0) + 1,
        is_active: true,
      };

      const { data, error } = await supabase
        .from('portfolio_images')
        .insert([newImage])
        .select()
        .single();

      if (error) throw error;
      setImages([...images, data]);
      setMessage({ type: 'success', text: 'Image added successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add image' });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateImage = async (image: PortfolioImage) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('portfolio_images')
        .update({
          title: image.title,
          description: image.description,
          image_url: image.image_url,
          category: image.category,
          display_order: image.display_order,
          is_active: image.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq('id', image.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'Image updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update image' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      const { error } = await supabase
        .from('portfolio_images')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setImages(images.filter(i => i.id !== id));
      setMessage({ type: 'success', text: 'Image deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete image' });
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Portfolio Gallery</h2>
        <button
          onClick={handleAddImage}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Image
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {images.map((image) => (
          <div key={image.id} className="bg-gray-800 p-4 rounded-lg space-y-3">
            {image.image_url && (
              <img src={image.image_url} alt={image.title} className="w-full h-48 object-cover rounded-lg" />
            )}

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={image.title}
                onChange={(e) => {
                  const updated = { ...image, title: e.target.value };
                  setImages(images.map(i => i.id === image.id ? updated : i));
                }}
                className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Description</label>
              <textarea
                value={image.description}
                onChange={(e) => {
                  const updated = { ...image, description: e.target.value };
                  setImages(images.map(i => i.id === image.id ? updated : i));
                }}
                rows={2}
                className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">Category</label>
                <input
                  type="text"
                  value={image.category}
                  onChange={(e) => {
                    const updated = { ...image, category: e.target.value };
                    setImages(images.map(i => i.id === image.id ? updated : i));
                  }}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={image.display_order}
                  onChange={(e) => {
                    const updated = { ...image, display_order: parseInt(e.target.value) || 0 };
                    setImages(images.map(i => i.id === image.id ? updated : i));
                  }}
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Image URL</label>
              <input
                type="text"
                value={image.image_url}
                onChange={(e) => {
                  const updated = { ...image, image_url: e.target.value };
                  setImages(images.map(i => i.id === image.id ? updated : i));
                }}
                placeholder="https://example.com/image.jpg"
                className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none text-sm"
              />
              <p className="text-gray-400 text-xs mt-1">Recommended: 600x600px (JPG or PNG)</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={image.is_active}
                onChange={(e) => {
                  const updated = { ...image, is_active: e.target.checked };
                  setImages(images.map(i => i.id === image.id ? updated : i));
                }}
                className="w-4 h-4"
              />
              <label className="text-gray-300 text-sm">Active</label>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => handleUpdateImage(image)}
                disabled={saving}
                className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 text-sm"
              >
                <Save size={16} /> Save
              </button>
              <button
                onClick={() => handleDeleteImage(image.id)}
                className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-2 rounded-lg flex items-center gap-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
