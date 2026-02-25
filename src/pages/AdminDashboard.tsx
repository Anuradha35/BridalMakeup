import { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import AdminHero from '../admin/AdminHero';
import AdminAbout from '../admin/AdminAbout';
import AdminServices from '../admin/AdminServices';
import AdminPortfolio from '../admin/AdminPortfolio';
import AdminTestimonials from '../admin/AdminTestimonials';
import AdminContact from '../admin/AdminContact';

export default function AdminDashboard() {
  const [currentTab, setCurrentTab] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
              <LogOut size={18} /> Logout
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row min-h-screen">
        <aside className={`${isMenuOpen ? 'block' : 'hidden'} md:block md:w-48 bg-gray-800 border-r border-gray-700`}>
          <nav className="p-4 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setCurrentTab(tab.id);
                  setIsMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2 rounded-lg transition ${
                  currentTab === tab.id
                    ? 'bg-rose-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button onClick={handleLogout} className="w-full mt-8 md:hidden flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <div className="max-w-5xl">
            {currentTab === 'hero' && <AdminHero />}
            {currentTab === 'about' && <AdminAbout />}
            {currentTab === 'services' && <AdminServices />}
            {currentTab === 'portfolio' && <AdminPortfolio />}
            {currentTab === 'testimonials' && <AdminTestimonials />}
            {currentTab === 'contact' && <AdminContact />}
          </div>
        </main>
      </div>
    </div>
  );
}
