import React from 'react';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { TourPackage } from '../types';
import { Link } from 'react-router-dom';

interface TourCardProps {
  tour: TourPackage;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={tour.imageUrl} 
          alt={tour.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-bhutan-accent uppercase tracking-wider shadow-sm">
          {tour.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
            <Clock size={14} className="text-bhutan-orange" /> {tour.days} Days
          </span>
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
             <Tag size={14} className="text-bhutan-orange" /> Package
          </span>
        </div>
        
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-bhutan-accent transition-colors line-clamp-2">
          {tour.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {tour.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-500 block">Starting from</span>
            <span className="text-lg font-bold text-bhutan-dark">
              {tour.currency}{tour.price}
            </span>
          </div>
          
          <Link 
            to={`/tours/${tour.id}`} 
            className="flex items-center justify-center w-10 h-10 rounded-full bg-bhutan-accent/10 text-bhutan-accent group-hover:bg-bhutan-accent group-hover:text-white transition-all"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;