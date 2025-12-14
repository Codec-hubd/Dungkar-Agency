import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6">
              Dungkar<span className="text-bhutan-orange">Tour</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Established in 2009, Dungkar Tour is a premier luxury tour operator based in Thimphu. We specialize in creating unforgettable experiences in the Land of the Thunder Dragon.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-bhutan-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-bhutan-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-bhutan-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-bhutan-gold transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-3">
              <li><Link to="/tours" className="hover:text-bhutan-gold transition-colors">Holiday Packages</Link></li>
              <li><Link to="/hotels" className="hover:text-bhutan-gold transition-colors">Luxury Hotels</Link></li>
              <li><Link to="#" className="hover:text-bhutan-gold transition-colors">Visa Info</Link></li>
              <li><Link to="#" className="hover:text-bhutan-gold transition-colors">Flight Schedules</Link></li>
              <li><Link to="/blog" className="hover:text-bhutan-gold transition-colors">Travel Blog</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-bhutan-orange mt-1" size={18} />
                <span>Samteling Zur Lam 14, Bebena, Thimphu, Bhutan 1654</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-bhutan-orange" size={18} />
                <span>+975-17617107</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-bhutan-orange" size={18} />
                <span>info@dungkartour.bt</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-white mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe for the latest deals and Bhutan travel tips.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded focus:outline-none focus:border-bhutan-orange"
              />
              <button className="bg-bhutan-accent hover:bg-bhutan-accent/90 text-white px-4 py-2 rounded transition-colors font-medium">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Dungkar Tour. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;