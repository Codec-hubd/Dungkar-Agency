import React from 'react';
import { MapPin, Star, Wifi, Coffee } from 'lucide-react';
import { Hotel } from '../types';

interface HotelCardProps {
  hotel: Hotel;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={hotel.imageUrl} 
          alt={hotel.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-xl font-serif font-bold text-white mb-1">{hotel.name}</h3>
          <div className="flex items-center text-white/80 text-sm">
            <MapPin size={14} className="mr-1 text-bhutan-orange" />
            {hotel.location}
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-bhutan-dark shadow-sm">
          {hotel.priceRange}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-block px-2 py-1 bg-bhutan-accent/10 text-bhutan-accent text-xs font-semibold rounded">
            {hotel.category}
          </span>
          <div className="flex items-center gap-1 text-bhutan-gold">
             <span className="text-gray-900 font-bold text-sm mr-1">{hotel.rating}.0</span>
             <Star size={14} fill="currentColor" />
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-6 line-clamp-3">
          {hotel.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="text-xs text-gray-500 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded border border-gray-100">
               {amenity === 'Wifi' ? <Wifi size={10}/> : <Coffee size={10}/>} {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && <span className="text-xs text-gray-400 self-center">+{hotel.amenities.length - 3} more</span>}
        </div>

        <button className="w-full py-3 border border-bhutan-dark text-bhutan-dark font-semibold rounded-lg hover:bg-bhutan-dark hover:text-white transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default HotelCard;