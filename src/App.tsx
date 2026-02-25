import { useState, useEffect } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'admin' | 'login'>('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    setIsAdminLoggedIn(loggedIn);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleAdminLogin = () => {
    localStorage.setItem('adminLoggedIn', 'true');
    setIsAdminLoggedIn(true);
    setCurrentPage('admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    setIsAdminLoggedIn(false);
    setCurrentPage('home');
  };

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleAdminLogin} />;
  }

  if (currentPage === 'admin' && isAdminLoggedIn) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-white">
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
              Glamour Studio
            </div>

            <nav className="hidden md:flex space-x-8">
              {['home', 'about', 'services', 'portfolio', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-colors ${
                    isScrolled ? 'text-gray-700 hover:text-rose-500' : 'text-white hover:text-rose-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage(isAdminLoggedIn ? 'admin' : 'login')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  isScrolled
                    ? 'text-gray-700 hover:text-rose-500'
                    : 'text-white hover:text-rose-300'
                }`}
              >
                <Settings size={20} />
              </button>

              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className={isScrolled ? 'text-gray-700' : 'text-white'} />
                ) : (
                  <Menu className={isScrolled ? 'text-gray-700' : 'text-white'} />
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <nav className="flex flex-col p-4 space-y-4">
              {['home', 'about', 'services', 'portfolio', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-left text-gray-700 hover:text-rose-500 font-medium"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
