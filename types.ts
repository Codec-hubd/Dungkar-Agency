export interface TourPackage {
  id: string;
  title: string;
  days: number;
  price: number;
  currency: string;
  category: string;
  imageUrl: string;
  description: string;
  fullDescription?: string;
  itinerary?: { day: number; title: string; desc: string }[];
  highlights?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating?: number;
  avatar: string;
  date?: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  icon: any;
}

// For Dynamic Itinerary Builder
export interface Destination {
  id: string;
  name: string;
  baseCost: number;
  image: string;
  description: string;
}

export interface Activity {
  id: string;
  name: string;
  cost: number;
  category: 'Adventure' | 'Cultural' | 'Relaxation';
}

export interface CustomItineraryItem {
  destinationId: string;
  activityIds: string[];
}

export interface Booking {
  tourId: string;
  tourName: string;
  date: string;
  guests: number;
  totalPrice: number;
  customerName: string;
  email: string;
  status: 'confirmed' | 'pending';
}

// Chat System Types
export interface ChatMessage {
  id?: string;
  text: string;
  sender: 'user' | 'admin';
  timestamp: any; // Firestore Timestamp
}

export interface ChatSession {
  id: string;
  lastMessage: string;
  updatedAt: any;
  unreadCount: number; // For admin
  userName?: string; // Optional identifier
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  priceRange: string;
  rating: number;
  imageUrl: string;
  description: string;
  amenities: string[];
  category: 'Luxury' | 'Boutique' | 'Standard';
}