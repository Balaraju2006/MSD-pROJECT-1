import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Car } from '../types';
import { carsAPI, bookingsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CarDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [availabilityMessage, setAvailabilityMessage] = useState('');
  const [bookingForm, setBookingForm] = useState({
    from: '',
    to: '',
    driverRequired: false
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchCar();
    }
  }, [id]);

  const fetchCar = async () => {
    try {
      setLoading(true);
      const response = await carsAPI.getCar(id!);
      setCar(response.data);
    } catch (error) {
      console.error('Error fetching car:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const checkAvailability = async () => {
    if (!bookingForm.from || !bookingForm.to) {
      setError('Please select both start and end times');
      return;
    }

    if (new Date(bookingForm.from) >= new Date(bookingForm.to)) {
      setError('End time must be after start time');
      return;
    }

    if (new Date(bookingForm.from) < new Date()) {
      setError('Cannot book for past dates');
      return;
    }

    try {
      setAvailabilityLoading(true);
      setError('');
      const response = await carsAPI.checkAvailability(id!, {
        from: bookingForm.from,
        to: bookingForm.to
      });
      setIsAvailable(response.available);
      setAvailabilityMessage(response.message);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Error checking availability');
    } finally {
      setAvailabilityLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!isAvailable) {
      setError('Car is not available for the selected time slot');
      return;
    }

    try {
      setBookingLoading(true);
      setError('');
      await bookingsAPI.bookCar({
        carId: id!,
        bookedTimeSlots: {
          from: bookingForm.from,
          to: bookingForm.to
        },
        driverRequired: bookingForm.driverRequired
      });
      navigate('/bookings');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Error booking car');
    } finally {
      setBookingLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!car || !bookingForm.from || !bookingForm.to) return 0;
    const from = new Date(bookingForm.from);
    const to = new Date(bookingForm.to);
    const hours = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60));
    return car.rentPerHour * hours;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Car not found</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Car Image and Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-96 object-cover"
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{car.name}</h1>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span className="text-gray-600">Location: {car.location}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <span className="text-gray-600">Capacity: {car.capacity} seats</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                  <span className="text-gray-600">Fuel: {car.fuelType}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                  <span className="text-gray-600">Type: {car.carType}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-primary-600">
                  ${car.rentPerHour}/hour
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    car.isAvailable 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {car.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Book This Car</h2>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-4">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="input-field"
                  value={bookingForm.from}
                  onChange={(e) => setBookingForm({ ...bookingForm, from: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="input-field"
                  value={bookingForm.to}
                  onChange={(e) => setBookingForm({ ...bookingForm, to: e.target.value })}
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="driverRequired"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={bookingForm.driverRequired}
                  onChange={(e) => setBookingForm({ ...bookingForm, driverRequired: e.target.checked })}
                />
                <label htmlFor="driverRequired" className="ml-2 block text-sm text-gray-900">
                  I need a driver
                </label>
              </div>
              
              <button
                onClick={checkAvailability}
                disabled={availabilityLoading || !bookingForm.from || !bookingForm.to}
                className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {availabilityLoading ? 'Checking...' : 'Check Availability'}
              </button>
              
              {isAvailable !== null && (
                <div className={`p-4 rounded-md ${
                  isAvailable ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                }`}>
                  <p className={`text-sm ${
                    isAvailable ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {availabilityMessage}
                  </p>
                </div>
              )}
              
              {bookingForm.from && bookingForm.to && (
                <div className="bg-gray-50 p-4 rounded-md">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Total Hours:</span>
                    <span className="font-medium">
                      {Math.ceil((new Date(bookingForm.to).getTime() - new Date(bookingForm.from).getTime()) / (1000 * 60 * 60))} hours
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Rate per hour:</span>
                    <span className="font-medium">${car.rentPerHour}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                    <span>Total Amount:</span>
                    <span className="text-primary-600">${calculateTotal()}</span>
                  </div>
                </div>
              )}
              
              <button
                onClick={handleBooking}
                disabled={bookingLoading || !isAvailable || !bookingForm.from || !bookingForm.to}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {bookingLoading ? 'Booking...' : 'Book Now'}
              </button>
              
              {!isAuthenticated && (
                <p className="text-sm text-gray-600 text-center">
                  <button
                    onClick={() => navigate('/login')}
                    className="text-primary-600 hover:text-primary-500 font-medium"
                  >
                    Sign in
                  </button>
                  {' '}to book this car
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetailPage;
