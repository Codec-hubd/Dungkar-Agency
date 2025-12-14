import React from 'react';
import Hero from '../components/Hero';
import TourCard from '../components/TourCard';
import { tours, testimonials } from '../data/mockData';
import { CheckCircle, Globe, Shield, Star, ThumbsUp } from 'lucide-react';

const Home: React.FC = () => {
  // Feature/Why Choose Us List
  const features = [
    { icon: <ThumbsUp />, title: 'Top Rated Agency', desc: 'Consistently rated best tour company in Bhutan.' },
    { icon: <CheckCircle />, title: 'Complete Customization', desc: 'Tailor-made itineraries to suit your style.' },
    { icon: <Globe />, title: 'Local Expertise', desc: '100% Bhutanese owned and operated.' },
    { icon: <Shield />, title: 'Secure Booking', desc: 'Guaranteed services and safe transactions.' },
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-bhutan-accent/30 hover:shadow-lg transition-all group text-center md:text-left">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-bhutan-accent mb-4 mx-auto md:mx-0 group-hover:bg-bhutan-accent group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold font-serif text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Tours Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Popular Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our most sought-after itineraries, crafted to show you the very best of Bhutan's culture and nature.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {tours.slice(0, 8).map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="#/tours" className="inline-flex items-center gap-2 text-bhutan-accent font-semibold hover:text-bhutan-orange transition-colors">
              View All Packages <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Info Grid (Based on original HTML "Travel Information") */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-12 text-center">Travel Essentials</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
               {['Travel Guides', 'Visa Info', 'Flights', 'Hotels', 'Festivals', 'Trekking Info'].map((item, i) => (
                 <div key={i} className="group cursor-pointer">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-3 relative">
                       <img 
                          src={`https://picsum.photos/300/300?random=${i + 20}`} 
                          alt={item} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                       />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                    </div>
                    <h4 className="text-center font-medium text-gray-800 group-hover:text-bhutan-accent">{item}</h4>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-bhutan-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-serif font-bold text-center mb-16">Stories from Our Travelers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl">
                <div className="flex items-center gap-1 text-bhutan-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-bhutan-gold" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <span className="text-sm text-gray-400">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;