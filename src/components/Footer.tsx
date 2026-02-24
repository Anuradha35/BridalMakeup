import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent mb-4">
              Glamour Studio
            </h3>
            <p className="text-gray-400">
              Professional makeup artistry for all your special occasions. Bringing beauty and confidence to life.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-rose-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-rose-400 transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-rose-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-rose-400 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-rose-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Working Hours</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Monday - Sunday</li>
              <li>10:30 AM - 7:00 PM</li>
              <li className="pt-2">
                <span className="text-rose-400">Call for appointments</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center space-x-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span>Glamour Studio 2024. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
