import React, { useState } from 'react';
import HotelCard from '../components/HotelCard';
import { hotels } from '../data/mockData';
import { Hotel } from '../types';

const Hotels: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const filteredHotels = activeCategory === 'All' 
    ? hotels 
    : hotels.filter(h => h.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Luxury Accommodation</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From 5-star luxury resorts like Amankora and Six Senses to charming traditional boutique hotels, 
            we ensure your stay in Bhutan is as majestic as the landscape.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white p-1 rounded-full shadow-sm border border-gray-200">
            {['All', 'Luxury', 'Boutique', 'Standard'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-bhutan-dark text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        {/* Booking CTA */}
        <div className="mt-20 bg-bhutan-accent rounded-3xl p-10 text-center text-white relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-4">Not sure where to stay?</h2>
              <p className="mb-8 text-white/90 max-w-xl mx-auto">Our travel experts can recommend the perfect hotels based on your budget and preferences.</p>
              <a href="#/contact" className="inline-block px-8 py-3 bg-white text-bhutan-accent font-bold rounded-lg hover:bg-gray-100 transition-colors">
                 Contact an Expert
              </a>
           </div>
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
           <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-bhutan-gold/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Hotels;