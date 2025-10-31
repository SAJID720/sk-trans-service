import React, { useState } from 'react';
import { Trip, Seat } from '../types';
import Loader from './Loader';

interface BookingFormProps {
  trip: Trip;
  seats: Seat[];
  onConfirm: (passengerDetails: { name: string; email: string }) => void;
  onBack: () => void;
  isLoading: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({ trip, seats, onConfirm, onBack, isLoading }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const totalFare = seats.length * trip.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      onConfirm({ name, email });
    }
  };
  
  if (isLoading) {
    return <Loader message="Confirming your booking..." />;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            Back to Seat Selection
        </button>
        <h2 className="text-2xl font-bold text-white">Passenger Details</h2>
        <div/>
      </div>

      <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-bold border-b border-gray-600 pb-2 mb-4">Trip Summary</h3>
        <p><span className="font-semibold text-gray-400">Operator:</span> {trip.operator} ({trip.type})</p>
        <p><span className="font-semibold text-gray-400">Date:</span> {trip.date}</p>
        <p><span className="font-semibold text-gray-400">Seats:</span> {seats.map(s => s.id).join(', ')}</p>
        <p className="mt-4 text-xl"><span className="font-bold text-gray-300">Total Fare:</span> <span className="font-extrabold text-indigo-400">₹{totalFare.toFixed(2)}</span></p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full pl-3 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full pl-3 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
            required
          />
        </div>
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition-transform transform hover:scale-105 duration-300"
          >
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;