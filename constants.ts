
import { ServiceCategory, Vendor, BookingSlot } from './types';

export const VENDORS: Vendor[] = [
  {
    id: '1',
    name: 'Reliable Drivers Ltd.',
    category: ServiceCategory.DRIVERS,
    description: 'Professional & Verified Chauffeurs for city and outstation trips.',
    rating: 4.8,
    reviewsCount: 120,
    distance: '1.2 km away',
    imageUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
    pricePerHour: 25
  },
  {
    id: '2',
    name: 'Elite Sports Arena',
    category: ServiceCategory.TURFS,
    description: 'International Standard Cricket and Football Turfs.',
    rating: 4.9,
    reviewsCount: 250,
    distance: '0.8 km away',
    imageUrl: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
    pricePerHour: 45
  },
  {
    id: '3',
    name: 'ShineOn Cleaning',
    category: ServiceCategory.MAIDS,
    description: 'Deep cleaning and daily housekeeping specialists.',
    rating: 4.6,
    reviewsCount: 85,
    distance: '2.4 km away',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
    pricePerHour: 15
  },
  {
    id: '4',
    name: 'QuickMove Logistics',
    category: ServiceCategory.TRANSPORTERS,
    description: 'Bikes, Vans, and Trucks for all your moving needs.',
    rating: 4.7,
    reviewsCount: 45,
    distance: '3.1 km away',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400',
    isVerified: true,
    pricePerHour: 30
  },
  {
    id: '5',
    name: 'Green Field Turfs',
    category: ServiceCategory.TURFS,
    description: 'Affordable community turfs for friendly matches.',
    rating: 4.5,
    reviewsCount: 98,
    distance: '1.5 km away',
    imageUrl: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&q=80&w=400',
    isVerified: false,
    pricePerHour: 35
  }
];

export const MOCK_SLOTS: BookingSlot[] = [
  { time: '06:00 AM', isAvailable: true, period: 'Morning' },
  { time: '07:30 AM', isAvailable: true, period: 'Morning' },
  { time: '09:00 AM', isAvailable: false, period: 'Morning' },
  { time: '04:00 PM', isAvailable: true, period: 'Evening' },
  { time: '06:30 PM', isAvailable: true, period: 'Evening' },
  { time: '08:00 PM', isAvailable: true, period: 'Evening' }
];

export const DASHBOARD_SCHEDULE = [
  { id: 1, client: 'Aman Gupta', task: 'Airport Drop', time: '02:30 PM', location: 'Terminal 3', status: 'In-Progress', icon: 'airport_shuttle' },
  { id: 2, client: 'Sita Sharma', task: 'Yoga Session', time: '04:00 PM', location: 'Community Center', status: 'Upcoming', icon: 'self_improvement' },
  { id: 3, client: 'John Doe', task: 'City Tour', time: '09:00 AM', location: 'Downtown Plaza', status: 'Completed', icon: 'event_available' }
];
