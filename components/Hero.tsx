import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/id/1018/1920/1080")', 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-sm font-medium tracking-widest uppercase mb-6 animate-fade-in-up">
          Welcome to the Kingdom of Happiness
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Discover the Magic <br/> of <span className="text-bhutan-gold">Bhutan</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light animate-fade-in-up delay-200">
          Your trusted partner for luxury tours, trekking adventures, and cultural immersions in the Himalayas.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <Link 
            to="/tours" 
            className="px-8 py-4 bg-bhutan-accent hover:bg-bhutan-accent/90 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-bhutan-accent/30 transform hover:-translate-y-1"
          >
            View Packages
          </Link>
          <Link 
            to="/contact" 
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white rounded-lg font-semibold transition-all"
          >
            Plan Your Trip
          </Link>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;