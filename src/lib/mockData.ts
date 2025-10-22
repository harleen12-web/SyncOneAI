// Mock data for ParkShare app

export interface ParkingSpace {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  pricePerHour: number;
  image: string;
  hostName: string;
  hostVerified: boolean;
  rating: number;
  reviews: number;
  features: string[];
  availability: 'available' | 'booked' | 'unavailable';
  description: string;
}

export interface Booking {
  id: string;
  spaceId: string;
  spaceName: string;
  spaceImage: string;
  spaceAddress: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: 'active' | 'completed' | 'cancelled';
  bookingDate: string;
  qrCode?: string;
}

export const mockParkingSpaces: ParkingSpace[] = [
  {
    id: '1',
    name: 'Premium Covered Parking',
    address: 'Connaught Place, Block A',
    city: 'New Delhi',
    latitude: 28.6315,
    longitude: 77.2167,
    pricePerHour: 80,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800',
    hostName: 'Arjun Mehta',
    hostVerified: true,
    rating: 4.8,
    reviews: 124,
    features: ['Covered', 'EV Charging', '24x7', 'CCTV'],
    availability: 'available',
    description: 'Secure covered parking space in the heart of Connaught Place. EV charging available.'
  },
  {
    id: '2',
    name: 'Sector 17 Open Parking',
    address: 'Sector 17, Market Road',
    city: 'Chandigarh',
    latitude: 30.7411,
    longitude: 76.7791,
    pricePerHour: 50,
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800',
    hostName: 'Priya Sharma',
    hostVerified: true,
    rating: 4.5,
    reviews: 89,
    features: ['Gated', '24x7', 'Security Guard'],
    availability: 'available',
    description: 'Well-maintained open parking near Sector 17 market with 24x7 security.'
  },
  {
    id: '3',
    name: 'MG Road Premium Spot',
    address: 'MG Road, Brigade Gateway',
    city: 'Bengaluru',
    latitude: 12.9716,
    longitude: 77.5946,
    pricePerHour: 100,
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800',
    hostName: 'Aman Singh',
    hostVerified: true,
    rating: 4.9,
    reviews: 156,
    features: ['Covered', 'EV Charging', 'Gated', 'CCTV'],
    availability: 'booked',
    description: 'Premium covered parking in the heart of MG Road with all amenities.'
  },
  {
    id: '4',
    name: 'Phoenix MarketCity Parking',
    address: 'Phoenix MarketCity, Lower Parel',
    city: 'Mumbai',
    latitude: 19.0104,
    longitude: 72.8408,
    pricePerHour: 120,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800',
    hostName: 'Rajesh Kumar',
    hostVerified: false,
    rating: 4.6,
    reviews: 92,
    features: ['Covered', '24x7', 'Valet Available'],
    availability: 'available',
    description: 'Convenient parking near Phoenix MarketCity mall with valet service.'
  }
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    spaceId: '1',
    spaceName: 'Premium Covered Parking',
    spaceImage: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400',
    spaceAddress: 'Connaught Place, Block A',
    startTime: '2025-10-21T14:00:00',
    endTime: '2025-10-21T18:00:00',
    totalPrice: 320,
    status: 'active',
    bookingDate: '2025-10-20',
    qrCode: 'QR-PARK-001'
  },
  {
    id: 'b2',
    spaceId: '2',
    spaceName: 'Sector 17 Open Parking',
    spaceImage: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=400',
    spaceAddress: 'Sector 17, Market Road',
    startTime: '2025-10-18T10:00:00',
    endTime: '2025-10-18T14:00:00',
    totalPrice: 200,
    status: 'completed',
    bookingDate: '2025-10-17'
  }
];

export const mockUser = {
  name: 'Rahul Verma',
  email: 'rahul.verma@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
  isHost: true,
  totalBookings: 24,
  totalEarnings: 12400
};
