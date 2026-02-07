
export enum ServiceCategory {
  MAIDS = 'Maids',
  DRIVERS = 'Drivers',
  TURFS = 'Turfs',
  TRANSPORTERS = 'Transporters'
}

export interface Vendor {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  rating: number;
  reviewsCount: number;
  distance: string;
  imageUrl: string;
  isVerified: boolean;
  pricePerHour?: number;
}

export interface BookingSlot {
  time: string;
  isAvailable: boolean;
  period: 'Morning' | 'Evening';
}

export interface User {
  name: string;
  location: string;
  avatarUrl: string;
}
