import { TourPackage, Testimonial, Destination, Activity, Hotel } from '../types';

export const tours: TourPackage[] = [
  {
    id: '1',
    title: 'Luxury Holidays in Bhutan',
    days: 6,
    price: 1715,
    currency: 'US $',
    category: 'Luxury',
    imageUrl: 'https://picsum.photos/id/1018/800/600',
    description: 'Experience the ultimate comfort while exploring the Dragon Kingdom.',
    fullDescription: 'Indulge in a 6-day luxury escape to Bhutan, staying in the finest 5-star properties like Aman, Six Senses, or Como. This tour blends spiritual immersion with opulent comfort.',
    highlights: ['Stay in 5-star luxury hotels', 'Private guided tour of Tiger’s Nest', 'Traditional Hot Stone Bath', 'Exclusive cultural performance'],
    itinerary: [
      { day: 1, title: 'Arrival in Paro - Thimphu', desc: 'Land at Paro International Airport. Drive to Thimphu. Check into your luxury hotel.' },
      { day: 2, title: 'Thimphu Sightseeing', desc: 'Visit the Great Buddha Dordenma, Tashichho Dzong, and the Folk Heritage Museum.' },
      { day: 3, title: 'Thimphu to Punakha', desc: 'Drive over Dochula Pass (3,100m) with stunning Himalayan views. Visit Punakha Dzong.' },
      { day: 4, title: 'Punakha to Paro', desc: 'Return to Paro. Visit the National Museum and Rinpung Dzong.' },
      { day: 5, title: 'Tiger’s Nest Hike', desc: 'Hike to the iconic Taktsang Monastery. Evening farewell dinner.' },
      { day: 6, title: 'Departure', desc: 'Transfer to airport for your onward flight.' }
    ]
  },
  {
    id: '2',
    title: 'Feel the Freshness of Bhutan',
    days: 8,
    price: 2385,
    currency: 'US $',
    category: 'Leisure',
    imageUrl: 'https://picsum.photos/id/1036/800/600',
    description: 'A perfect blend of nature, culture, and relaxation.',
    fullDescription: 'An 8-day journey designed to rejuvenate your soul. Walk through pristine pine forests, visit ancient temples, and breathe the cleanest air in the world.',
    itinerary: [
      { day: 1, title: 'Arrival', desc: 'Welcome to Paro.' },
      { day: 2, title: 'Thimphu Valley', desc: 'Explore the capital city.' },
      { day: 3, title: 'Phobjikha Valley', desc: 'Drive to the valley of Black-Necked Cranes.' }
    ]
  },
  {
    id: '3',
    title: 'Jomolhari Yaksa Trek',
    days: 12,
    price: 3725,
    currency: 'US $',
    category: 'Trekking',
    imageUrl: 'https://picsum.photos/id/1015/800/600',
    description: 'Challenge yourself with high-altitude trekking and stunning mountain views.',
  },
  {
    id: '4',
    title: 'Nature Walks in Bhutan',
    days: 8,
    price: 2385,
    currency: 'US $',
    category: 'Hiking',
    imageUrl: 'https://picsum.photos/id/1016/800/600',
    description: 'Gentle hikes through pine forests and rhododendron valleys.',
  },
  {
    id: '5',
    title: 'Photo Tours of Bhutan',
    days: 7,
    price: 2050,
    currency: 'US $',
    category: 'Photography',
    imageUrl: 'https://picsum.photos/id/1025/800/600',
    description: 'Capture the vibrant colors of Bhutanese festivals and landscapes.',
  },
  {
    id: '6',
    title: 'Village Homestay Journeys',
    days: 8,
    price: 2385,
    currency: 'US $',
    category: 'Cultural',
    imageUrl: 'https://picsum.photos/id/1020/800/600',
    description: 'Live like a local and experience authentic Bhutanese hospitality.',
  },
  {
    id: '7',
    title: 'Honeymoon Tours',
    days: 7,
    price: 2050,
    currency: 'US $',
    category: 'Honeymoon',
    imageUrl: 'https://picsum.photos/id/1040/800/600',
    description: 'Romantic getaways in the serene Himalayas.',
  },
  {
    id: '8',
    title: 'Cycling Tours in Bhutan',
    days: 9,
    price: 2720,
    currency: 'US $',
    category: 'Adventure',
    imageUrl: 'https://picsum.photos/id/1043/800/600',
    description: 'Ride through high passes and winding roads.',
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'The Four Friends',
    role: 'Travelers',
    text: 'Magical trip with Dungkar Tour. We travelled in luxury and felt taken care of every step of the way.',
    rating: 5,
    avatar: 'https://picsum.photos/id/1005/100/100',
    date: 'Oct 2023'
  },
  {
    id: '2',
    name: 'Mr. Alok',
    role: 'Adventure Enthusiast',
    text: 'The guide was excellent. Our tour operator Dungkar Bhutan Travels went above and beyond.',
    rating: 5,
    avatar: 'https://picsum.photos/id/1012/100/100',
    date: 'Nov 2023'
  },
  {
    id: '3',
    name: 'Ms. Diony',
    role: 'Solo Traveler',
    text: 'Travelling with Dungkar was safe and enlightening. Highly recommended for solo female travelers.',
    rating: 4,
    avatar: 'https://picsum.photos/id/1027/100/100',
    date: 'Dec 2023'
  }
];

export const destinations: Destination[] = [
  { id: 'paro', name: 'Paro', baseCost: 150, image: 'https://picsum.photos/id/1018/200/200', description: 'Home to the Tigers Nest.' },
  { id: 'thimphu', name: 'Thimphu', baseCost: 200, image: 'https://picsum.photos/id/1036/200/200', description: 'The modern capital.' },
  { id: 'punakha', name: 'Punakha', baseCost: 180, image: 'https://picsum.photos/id/1015/200/200', description: 'The old capital.' },
  { id: 'bumthang', name: 'Bumthang', baseCost: 220, image: 'https://picsum.photos/id/1016/200/200', description: 'Spiritual heartland.' }
];

export const activities: Activity[] = [
  { id: 'archery', name: 'Archery Lesson', cost: 50, category: 'Cultural' },
  { id: 'rafting', name: 'River Rafting', cost: 120, category: 'Adventure' },
  { id: 'hotstone', name: 'Hot Stone Bath', cost: 40, category: 'Relaxation' },
  { id: 'museum', name: 'Museum Entry', cost: 20, category: 'Cultural' },
  { id: 'cooking', name: 'Cooking Class', cost: 60, category: 'Cultural' },
  { id: 'hiking', name: 'Guided Hike', cost: 80, category: 'Adventure' }
];

export const hotels: Hotel[] = [
  {
    id: 'h1',
    name: 'Six Senses Bhutan',
    location: 'Thimphu, Paro, Punakha',
    priceRange: '$$$$$',
    rating: 5,
    category: 'Luxury',
    imageUrl: 'https://picsum.photos/id/1040/800/600',
    description: 'A collection of five intimate lodges set in the western and central valleys of Bhutan.',
    amenities: ['Spa', 'Fine Dining', 'Private Villa', 'Mountain View']
  },
  {
    id: 'h2',
    name: 'Amankora',
    location: 'Paro',
    priceRange: '$$$$$',
    rating: 5,
    category: 'Luxury',
    imageUrl: 'https://picsum.photos/id/1028/800/600',
    description: 'Combining the Sanskrit word for peace with the Dzongkha word for circular pilgrimage.',
    amenities: ['Wellness Center', 'Cultural Excursions', 'Library', 'Lounge']
  },
  {
    id: 'h3',
    name: 'Le Méridien Thimphu',
    location: 'Thimphu',
    priceRange: '$$$$',
    rating: 5,
    category: 'Luxury',
    imageUrl: 'https://picsum.photos/id/1035/800/600',
    description: 'Located in the heart of the capital city, offering a perfect blend of culture and modern comfort.',
    amenities: ['Indoor Pool', 'Gym', 'Asian Fusion Restaurant', 'Bar']
  },
  {
    id: 'h4',
    name: 'Dhensa Boutique Resort',
    location: 'Punakha',
    priceRange: '$$$',
    rating: 4,
    category: 'Boutique',
    imageUrl: 'https://picsum.photos/id/1048/800/600',
    description: 'Sitting in the midst of lush pine forests overlooking the Punakha valley.',
    amenities: ['Outdoor Terrace', 'Spa', 'Yoga', 'Organic Food']
  },
  {
    id: 'h5',
    name: 'Zhiwa Ling Heritage',
    location: 'Paro',
    priceRange: '$$$',
    rating: 5,
    category: 'Boutique',
    imageUrl: 'https://picsum.photos/id/1019/800/600',
    description: 'The only Bhutanese-owned 5-star hotel, blending traditional architecture with modern amenities.',
    amenities: ['Meditation House', 'Tea House', 'Hot Stone Bath', 'Temple']
  },
  {
    id: 'h6',
    name: 'Hotel Norbuling',
    location: 'Thimphu',
    priceRange: '$$',
    rating: 3,
    category: 'Standard',
    imageUrl: 'https://picsum.photos/id/1015/800/600',
    description: 'A comfortable and centrally located hotel perfect for budget-conscious travelers.',
    amenities: ['Wifi', 'Restaurant', 'Room Service']
  }
];