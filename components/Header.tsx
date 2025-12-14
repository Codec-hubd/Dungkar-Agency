import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Search } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Check if we are on the homepage
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Determine styles based on route and scroll state
  // If NOT home, always look "scrolled" (white bg, dark text)
  const isTransparent = isHome && !scrolled;
  
  const headerBgClass = isTransparent 
    ? 'bg-transparent py-4' 
    : 'bg-white/95 backdrop-blur-md shadow-md py-2';
    
  const textColorClass = isTransparent 
    ? 'text-white' 
    : 'text-gray-900';

  const iconColorClass = isTransparent
    ? 'text-white hover:bg-white/20'
    : 'text-gray-600 hover:bg-gray-100';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      {/* Top Bar (Hidden on mobile) */}
      <div className={`container mx-auto px-4 mb-2 hidden md:flex justify-between items-center text-sm transition-opacity duration-300 ${!isTransparent ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="flex space-x-6 text-white/90">
          <span className="flex items-center gap-2"><Phone size={14} /> +975-17617107</span>
          <span className="flex items-center gap-2"><Mail size={14} /> info@dungkartour.bt</span>
        </div>
        <div className="flex space-x-4">
           {/* Placeholder for Social Icons */}
           <div className="w-4 h-4 bg-white/30 rounded-full hover:bg-white/50 cursor-pointer"></div>
           <div className="w-4 h-4 bg-white/30 rounded-full hover:bg-white/50 cursor-pointer"></div>
           <div className="w-4 h-4 bg-white/30 rounded-full hover:bg-white/50 cursor-pointer"></div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
             <div className="w-10 h-10 bg-bhutan-accent rounded-lg flex items-center justify-center shadow-lg group-hover:bg-bhutan-orange transition-colors">
                <span className="text-white font-serif font-bold text-xl">D</span>
             </div>
             <span className={`font-serif text-2xl font-bold tracking-tight ${textColorClass}`}>
               Dungkar<span className="text-bhutan-orange">Tour</span>
             </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'Tours', path: '/tours' },
              { name: 'Plan Trip', path: '/plan' }, // New Link
              { name: 'Hotels', path: '/hotels' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-sm font-medium tracking-wide hover:text-bhutan-orange transition-colors ${textColorClass} ${location.pathname === link.path ? 'text-bhutan-orange font-semibold' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <button className={`p-2 rounded-full transition-colors ${iconColorClass}`}>
              <Search size={20} />
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden p-2 rounded-lg ${isTransparent ? 'text-white' : 'text-gray-800'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="flex flex-col p-4 space-y-4">
          <Link to="/" className="text-gray-800 font-medium hover:text-bhutan-accent">Home</Link>
          <Link to="/tours" className="text-gray-800 font-medium hover:text-bhutan-accent">All Holidays</Link>
          <Link to="/plan" className="text-gray-800 font-medium hover:text-bhutan-accent">Plan Trip</Link>
          <Link to="/hotels" className="text-gray-800 font-medium hover:text-bhutan-accent">Hotels</Link>
          <Link to="/contact" className="text-gray-800 font-medium hover:text-bhutan-accent">Contact Us</Link>
          <div className="h-px bg-gray-100 my-2"></div>
          <a href="tel:+97517617107" className="flex items-center gap-2 text-sm text-gray-500">
            <Phone size={16} /> +975-17617107
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;