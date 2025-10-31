import React from 'react';
import { BookingDetails } from '../types';
import TripStatusBadge from './TripStatusBadge';

interface ConfirmationProps {
    details: BookingDetails;
    onBookAnother: () => void;
    onPrint: (details: BookingDetails) => void;
}

const Confirmation: React.FC<ConfirmationProps> = ({ details, onBookAnother, onPrint }) => {
  return (
    <div className="w-full max-w-3xl mx-auto text-center flex-grow flex flex-col justify-center">
        <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-4xl font-extrabold text-white mt-4">Booking Confirmed!</h2>
            <p className="text-gray-400 mt-2">Your ticket has been successfully booked. A confirmation has been sent to your email.</p>
        </div>
      
      <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-left space-y-4">
        <div>
            <h3 className="text-lg font-bold text-indigo-400">Booking ID: <span className="font-mono text-white">{details.bookingId}</span></h3>
            <div className="mt-2">
                <TripStatusBadge status={details.status} />
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <p className="text-sm font-semibold text-gray-400">Passenger</p>
                <p>{details.passenger.name}</p>
                <p>{details.passenger.email}</p>
            </div>
            <div>
                <p className="text-sm font-semibold text-gray-400">Operator ({details.trip.type})</p>
                <p>{details.trip.operator} {details.trip.vehicleNumber && `(${details.trip.vehicleNumber})`}</p>
            </div>
            <div>
                <p className="text-sm font-semibold text-gray-400">Departure</p>
                <p>{details.trip.date} at {details.trip.departureTime}</p>
            </div>
             <div>
                <p className="text-sm font-semibold text-gray-400">Arrival</p>
                <p>{details.trip.arrivalTime}</p>
            </div>
             <div>
                <p className="text-sm font-semibold text-gray-400">Seats</p>
                <p className="font-mono">{details.seats.map(s => s.id).join(', ')}</p>
            </div>
            <div>
                <p className="text-sm font-semibold text-gray-400">Total Fare</p>
                <p className="font-bold text-xl">₹{details.totalFare.toFixed(2)}</p>
            </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center items-center space-x-4">
         <button
          onClick={() => onPrint(details)}
          className="bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition duration-300"
        >
          Print Ticket
        </button>
        <button
          onClick={onBookAnother}
          className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition duration-300"
        >
          Book Another Ticket
        </button>
      </div>
    </div>
  );
};

export default Confirmation;