import React, { useState } from 'react';
import { BookingDetails } from '../types';
import Loader from './Loader';
import TripStatusBadge from './TripStatusBadge';

interface FindBookingProps {
    onFind: (query: string) => void;
    results: BookingDetails[] | null;
    onBack: () => void;
    onCancelClick: (booking: BookingDetails) => void;
    onPrintClick: (booking: BookingDetails) => void;
    isLoading: boolean;
}

const BookingResultCard: React.FC<{ details: BookingDetails; onCancelClick: (booking: BookingDetails) => void; onPrintClick: (booking: BookingDetails) => void; }> = ({ details, onCancelClick, onPrintClick }) => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 text-left space-y-4 mb-4">
        <div className="flex justify-between items-start flex-col sm:flex-row gap-4">
            <div>
                <h3 className="text-lg font-bold text-indigo-400">Booking ID: <span className="font-mono text-white">{details.bookingId}</span></h3>
                <div className="mt-2">
                    <TripStatusBadge status={details.status} />
                </div>
            </div>
            <div className="flex items-center space-x-2 flex-shrink-0">
                <button 
                    onClick={() => onPrintClick(details)}
                    className="bg-indigo-600/80 text-white text-xs font-bold py-1 px-3 rounded-md hover:bg-indigo-700 transition-colors"
                    aria-label={`Print ticket for booking ${details.bookingId}`}
                >
                    Print
                </button>
                <button 
                    onClick={() => onCancelClick(details)}
                    className="bg-red-600/80 text-white text-xs font-bold py-1 px-3 rounded-md hover:bg-red-700 transition-colors"
                    aria-label={`Cancel booking ${details.bookingId}`}
                >
                    Cancel
                </button>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-700">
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
);


const FindBooking: React.FC<FindBookingProps> = ({ onFind, results, onBack, onCancelClick, onPrintClick, isLoading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onFind(query.trim());
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto flex flex-col flex-grow">
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Back to Main Search
                </button>
            </div>

            <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Find Your Booking</h2>
                <p className="mt-2 text-lg text-gray-400">Enter the passenger name or booking ID to retrieve your booking details.</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full bg-gray-900/50 p-6 rounded-xl shadow-md border border-gray-700 mb-8">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <label htmlFor="searchQuery" className="sr-only">Passenger Name or Booking ID</label>
                        <input
                            type="text"
                            id="searchQuery"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-3 pr-3 py-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="Enter passenger name or booking ID..."
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105 duration-300 disabled:bg-indigo-800 disabled:cursor-wait"
                    >
                        {isLoading ? 'Searching...' : 'Search'}
                    </button>
                </div>
            </form>

            {isLoading && <Loader message="Searching for booking..." />}

            {results !== null && !isLoading && (
                <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-4 text-white">{results.length} Booking(s) Found</h3>
                    {results.length > 0 ? (
                        <div className="space-y-4 overflow-y-auto max-h-[40vh] pr-2">
                            {results.map(booking => <BookingResultCard key={booking.bookingId} details={booking} onCancelClick={onCancelClick} onPrintClick={onPrintClick} />)}
                        </div>
                    ) : (
                        <div className="text-center py-10 bg-gray-900/30 rounded-lg">
                            <p className="text-gray-400">No bookings found for "{query}".</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default FindBooking;