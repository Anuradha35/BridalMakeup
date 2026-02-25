import { useState, useEffect } from 'react';
import { supabase, ContactSettings } from '../lib/supabase';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminContact() {
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchContactSettings();
  }, []);

  const fetchContactSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_settings')
        .select('*')
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setSettings(data);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load contact settings' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!settings) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('contact_settings')
        .update({
          phone: settings.phone,
          email: settings.email,
          address: settings.address,
          business_hours: settings.business_hours,
          instagram_url: settings.instagram_url,
          whatsapp_number: settings.whatsapp_number,
          updated_at: new Date().toISOString(),
        })
        .eq('id', settings.id);

      if (error) throw error;
      setMessage({ type: 'success', text: 'Contact settings updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update contact settings' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;
  if (!settings) return <div className="text-white">No contact settings found</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Contact Settings</h2>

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
          <label className="block text-gray-300 text-sm font-medium mb-2">Phone Number</label>
          <input
            type="tel"
            value={settings.phone}
            onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
            placeholder="+91-9999999999"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            placeholder="info@example.com"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Business Address</label>
          <textarea
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            rows={3}
            placeholder="Your business address"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Business Hours</label>
          <textarea
            value={settings.business_hours}
            onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
            rows={3}
            placeholder="Monday - Saturday: 10AM - 8PM, Sunday: 12PM - 6PM"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">WhatsApp Number</label>
          <input
            type="tel"
            value={settings.whatsapp_number || ''}
            onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
            placeholder="+91-9999999999"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">Instagram URL</label>
          <input
            type="url"
            value={settings.instagram_url || ''}
            onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
            placeholder="https://instagram.com/yourprofile"
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-rose-500 outline-none"
          />
        </div>

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition mt-6"
        >
          <Save size={20} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
