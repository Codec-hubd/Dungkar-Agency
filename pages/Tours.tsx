import React, { useState } from 'react';
import TourCard from '../components/TourCard';
import { tours } from '../data/mockData';

const Tours: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(tours.map(t => t.category)))];

  const filteredTours = filter === 'All' 
    ? tours 
    : tours.filter(t => t.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Explore Our Packages</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Find the perfect itinerary for your Bhutanese adventure.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-bhutan-accent text-white shadow-lg' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
        
        {filteredTours.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No tours found in this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default Tours;