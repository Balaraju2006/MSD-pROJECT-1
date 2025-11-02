import axios from 'axios';
import { User, Car, Booking, CarFilters, BookingFormData } from '../types';

const API_BASE_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (userData: { name: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Cars API
export const carsAPI = {
  getCars: async (filters?: CarFilters) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== 'all') {
          params.append(key, value);
        }
      });
    }
    const response = await api.get(`/cars?${params.toString()}`);
    return response.data;
  },

  getCar: async (id: string) => {
    const response = await api.get(`/cars/${id}`);
    return response.data;
  },

  checkAvailability: async (id: string, timeSlots: { from: string; to: string }) => {
    const response = await api.post(`/cars/${id}/check-availability`, timeSlots);
    return response.data;
  },

  createCar: async (carData: FormData) => {
    const response = await api.post('/cars', carData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateCar: async (id: string, carData: FormData) => {
    const response = await api.put(`/cars/${id}`, carData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteCar: async (id: string) => {
    const response = await api.delete(`/cars/${id}`);
    return response.data;
  },
};

// Bookings API
export const bookingsAPI = {
  bookCar: async (bookingData: BookingFormData) => {
    const response = await api.post('/bookings/bookcar', bookingData);
    return response.data;
  },

  getUserBookings: async (status?: string) => {
    const params = status && status !== 'all' ? `?status=${status}` : '';
    const response = await api.get(`/bookings${params}`);
    return response.data;
  },

  getAllBookings: async (filters?: { status?: string; user?: string }) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== 'all') {
          params.append(key, value);
        }
      });
    }
    const response = await api.get(`/bookings/allbookings?${params.toString()}`);
    return response.data;
  },

  getBooking: async (id: string) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  cancelBooking: async (id: string) => {
    const response = await api.post(`/bookings/cancelbooking/${id}`);
    return response.data;
  },
};

export default api;
