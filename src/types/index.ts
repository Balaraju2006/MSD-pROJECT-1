export interface User {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}

export interface Car {
  _id: string;
  name: string;
  image: string;
  fuelType: 'Petrol' | 'Diesel' | 'Electric';
  rentPerHour: number;
  capacity: number;
  carType: 'Sedan' | 'SUV' | 'Hatchback' | 'Luxury';
  location: string;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  _id: string;
  car: Car;
  user: User;
  bookedTimeSlots: {
    from: string;
    to: string;
  };
  totalHours: number;
  totalAmount: number;
  driverRequired: boolean;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  transactionId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface CarFilters {
  fuelType: string;
  carType: string;
  location: string;
  search: string;
}

export interface BookingFormData {
  carId: string;
  bookedTimeSlots: {
    from: string;
    to: string;
  };
  driverRequired: boolean;
}
