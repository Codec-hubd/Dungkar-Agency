import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tours, testimonials } from '../data/mockData';
import { Clock, MapPin, Check, Star, Calendar, Users, Shield, ArrowLeft } from 'lucide-react';
import { createBooking, addReview, getReviewsByTourId } from '../services/firebase';

const TourDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tour = tours.find(t => t.id === id);
  const [activeTab, setActiveTab] = useState('itinerary');
  
  // Booking State
  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  // Review State
  const [localReviews, setLocalReviews] = useState(testimonials); // Start with mocks
  const [newReviewText, setNewReviewText] = useState('');
  const [newRating, setNewRating] = useState(5);

  useEffect(() => {
    if(id) {
        // Load reviews from "Firebase" (or mock)
        getReviewsByTourId(id).then((fetched: any) => {
           if(fetched.length > 0) setLocalReviews([...testimonials, ...fetched]);
        });
    }
  }, [id]);

  if (!tour) {
    return <div className="pt-32 text-center">Tour not found</div>;
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStatus('processing');
    
    // Simulate API Call
    await createBooking({
        tourId: tour.id,
        tourName: tour.title,
        date: selectedDate,
        guests,
        totalPrice: guests * tour.price,
        email: 'demo@test.com'
    });
    
    setBookingStatus('success');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!newReviewText) return;

    const review = {
        tourId: tour.id,
        name: "Guest User", // In real app, get from Auth
        role: "Traveler",
        text: newReviewText,
        rating: newRating,
        avatar: `https://ui-avatars.com/api/?name=Guest+User&background=random`,
        date: new Date().toLocaleDateString()
    };

    await addReview(review);
    setLocalReviews(prev => [review as any, ...prev]);
    setNewReviewText('');
    alert("Review submitted!");
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 mb-6">
        <Link to="/tours" className="inline-flex items-center text-sm text-gray-500 hover:text-bhutan-accent">
            <ArrowLeft size={16} className="mr-1"/> Back to Tours
        </Link>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Main Content */}
            <div className="lg:w-2/3">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-8">
                    <img src={tour.imageUrl} alt={tour.title} className="w-full h-96 object-cover" />
                    <div className="p-8">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                            <span className="bg-bhutan-accent/10 text-bhutan-accent px-3 py-1 rounded-full font-semibold">{tour.category}</span>
                            <span className="flex items-center gap-1"><Clock size={16}/> {tour.days} Days</span>
                            <span className="flex items-center gap-1"><MapPin size={16}/> Paro, Thimphu, Punakha</span>
                        </div>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">{tour.title}</h1>
                        <p className="text-gray-600 leading-relaxed mb-6">{tour.fullDescription || tour.description}</p>
                        
                        {/* Highlights */}
                        {tour.highlights && (
                            <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                                <h3 className="font-serif font-bold text-lg mb-4">Tour Highlights</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {tour.highlights.map((h, i) => (
                                        <li key={i} className="flex items-start gap-2 text-gray-700">
                                            <Check size={18} className="text-bhutan-orange mt-1 shrink-0"/> {h}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Tabs */}
                        <div className="border-b border-gray-200 mb-6">
                            <button 
                                onClick={() => setActiveTab('itinerary')}
                                className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'itinerary' ? 'border-bhutan-accent text-bhutan-accent' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Itinerary
                            </button>
                            <button 
                                onClick={() => setActiveTab('reviews')}
                                className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-bhutan-accent text-bhutan-accent' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Reviews ({localReviews.length})
                            </button>
                        </div>

                        {/* Itinerary Content */}
                        {activeTab === 'itinerary' && (
                            <div className="space-y-6">
                                {tour.itinerary ? tour.itinerary.map((day) => (
                                    <div key={day.day} className="flex gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-bhutan-accent text-white rounded-full flex items-center justify-center font-bold shadow-md">
                                            Day {day.day}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900 mb-1">{day.title}</h4>
                                            <p className="text-gray-600">{day.desc}</p>
                                        </div>
                                    </div>
                                )) : <p className="text-gray-500 italic">Detailed itinerary available upon request.</p>}
                            </div>
                        )}

                        {/* Reviews Content */}
                        {activeTab === 'reviews' && (
                            <div>
                                <div className="mb-8">
                                    <h3 className="font-bold text-lg mb-4">Leave a Review</h3>
                                    <form onSubmit={handleSubmitReview} className="bg-gray-50 p-4 rounded-xl">
                                        <div className="flex gap-2 mb-4">
                                            {[1,2,3,4,5].map(star => (
                                                <button key={star} type="button" onClick={() => setNewRating(star)}>
                                                    <Star size={24} className={star <= newRating ? "fill-bhutan-gold text-bhutan-gold" : "text-gray-300"} />
                                                </button>
                                            ))}
                                        </div>
                                        <textarea 
                                            value={newReviewText}
                                            onChange={e => setNewReviewText(e.target.value)}
                                            className="w-full p-3 border border-gray-200 rounded-lg mb-3 focus:outline-none focus:border-bhutan-accent"
                                            placeholder="How was your experience?"
                                            rows={3}
                                        />
                                        <button className="px-4 py-2 bg-bhutan-dark text-white rounded-lg text-sm font-semibold">Post Review</button>
                                    </form>
                                </div>

                                <div className="space-y-6">
                                    {localReviews.map((rev, i) => (
                                        <div key={i} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full" />
                                                <div>
                                                    <h5 className="font-bold text-sm text-gray-900">{rev.name}</h5>
                                                    <div className="flex items-center gap-2">
                                                        <div className="flex text-bhutan-gold">
                                                            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < (rev.rating || 5) ? "currentColor" : "none"} />)}
                                                        </div>
                                                        <span className="text-xs text-gray-400">{rev.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 text-sm">{rev.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Sidebar / Booking Form */}
            <div className="lg:w-1/3">
                <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24 border border-gray-100">
                    <div className="flex items-end gap-2 mb-6">
                        <span className="text-3xl font-serif font-bold text-gray-900">{tour.currency}{tour.price}</span>
                        <span className="text-gray-500 mb-1">/ person</span>
                    </div>

                    {bookingStatus === 'success' ? (
                         <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Check size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
                            <p className="text-gray-600 text-sm mb-4">We have sent a confirmation email to demo@test.com.</p>
                            <button onClick={() => setBookingStatus('idle')} className="text-bhutan-accent underline">Book another</button>
                         </div>
                    ) : (
                        <form onSubmit={handleBooking} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input 
                                        type="date" 
                                        required
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-bhutan-accent/20 focus:border-bhutan-accent outline-none"
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
                                <div className="relative">
                                    <Users className="absolute left-3 top-3 text-gray-400" size={18} />
                                    <input 
                                        type="number" 
                                        min="1" 
                                        value={guests}
                                        onChange={(e) => setGuests(parseInt(e.target.value))}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-bhutan-accent/20 focus:border-bhutan-accent outline-none"
                                    />
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>{tour.currency}{tour.price} x {guests} guests</span>
                                    <span>{tour.currency}{tour.price * guests}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Service Charge (0%)</span>
                                    <span>{tour.currency}0</span>
                                </div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>{tour.currency}{tour.price * guests}</span>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={bookingStatus === 'processing'}
                                className="w-full py-3 bg-bhutan-accent hover:bg-bhutan-accent/90 text-white rounded-lg font-bold shadow-lg shadow-bhutan-accent/30 transition-all transform active:scale-95 disabled:opacity-50"
                            >
                                {bookingStatus === 'processing' ? 'Processing...' : 'Book Now'}
                            </button>
                            
                            <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1">
                                <Shield size={12} /> Secure Payment via Stripe (Demo)
                            </p>
                        </form>
                    )}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default TourDetail;