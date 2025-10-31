import React from 'react';
import { BookingDetails } from '../types';
import Loader from './Loader';

interface CancelBookingProps {
    booking: BookingDetails;
    onConfirm: () => void;
    onBack: () => void;
    isLoading: boolean;
}

const CancelBooking: React.FC<CancelBookingProps> = ({ booking, onConfirm, onBack, isLoading }) => {
    if (isLoading) {
        return <Loader message="Cancelling your booking..." />;
    }
    
    return (
        <div className="w-full max-w-3xl mx-auto flex flex-col flex-grow justify-center">
            <div className="text-center mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-red-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-4">Confirm Cancellation</h2>
                <p className="mt-2 text-lg text-gray-400">Are you sure you want to cancel this booking? This action cannot be undone.</p>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-left space-y-4 mb-8">
                <div>
                    <h3 className="text-lg font-bold text-indigo-400">Booking ID: <span className="font-mono text-white">{booking.bookingId}</span></h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm font-semibold text-gray-400">Passenger</p>
                        <p>{booking.passenger.name}</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-400">Operator ({booking.trip.type})</p>
                        <p>{booking.trip.operator}</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-400">Departure</p>
                        <p>{booking.trip.date} at {booking.trip.departureTime}</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-400">Seats</p>
                        <p className="font-mono">{booking.seats.map(s => s.id).join(', ')}</p>
                    </div>
                </div>
                 <div className="border-t border-gray-600 pt-4 mt-4">
                    <p className="text-sm font-semibold text-gray-400">Total Fare</p>
                    <p className="font-bold text-xl">₹{booking.totalFare.toFixed(2)}</p>
                </div>
            </div>
            
            <div className="flex justify-center items-center space-x-4">
                <button
                    onClick={onBack}
                    className="bg-gray-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-700 transition duration-300"
                >
                    Go Back
                </button>
                <button
                    onClick={onConfirm}
                    className="bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105 duration-300"
                >
                    Yes, Cancel Booking
                </button>
            </div>
        </div>
    );
};

export default CancelBooking;