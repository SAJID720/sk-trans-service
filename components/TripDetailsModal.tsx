import React, { useEffect } from 'react';
import { Trip } from '../types';

// Amenity Icons (simple SVG components)
const WifiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15.243a8.026 8.026 0 0112.828 0M8.414 12.414a3.989 3.989 0 015.172 0M12 18h.01" /></svg>;
const AcIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m-4.5-7.5h9m-11.25-2.25l2.25-2.25m13.5 0l-2.25 2.25m-11.25 9l2.25 2.25m13.5 0l-2.25-2.25" /></svg>;
const PowerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const SnackIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 12.75l-7.5 7.5-7.5-7.5" /></svg>;
const BlanketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 0v12m4-12v12m4-12v12" /></svg>;
const TvIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m6 2v-2M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3m-2-3h-2m-8 0H7" /></svg>;
const GenericIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;


const getAmenityIcon = (amenity: string) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes('wi-fi')) return <WifiIcon />;
    if (lowerAmenity.includes('ac') || lowerAmenity.includes('air condition')) return <AcIcon />;
    if (lowerAmenity.includes('charg') || lowerAmenity.includes('power')) return <PowerIcon />;
    if (lowerAmenity.includes('snack') || lowerAmenity.includes('meal') || lowerAmenity.includes('food')) return <SnackIcon />;
    if (lowerAmenity.includes('blanket')) return <BlanketIcon />;
    if (lowerAmenity.includes('tv') || lowerAmenity.includes('entertainment')) return <TvIcon />;
    return <GenericIcon />;
};

interface TripDetailsModalProps {
    trip: Trip;
    onClose: () => void;
    onProceed: () => void;
}

const TripDetailsModal: React.FC<TripDetailsModalProps> = ({ trip, onClose, onProceed }) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-opacity"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="trip-details-title"
        >
            <div 
                className="bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full m-4 text-gray-100 transform transition-all"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <header className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 id="trip-details-title" className="text-xl font-bold text-indigo-400">{trip.operator}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors" aria-label="Close trip details">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>

                {/* Body */}
                <main className="p-6 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6 pb-6 border-b border-gray-700">
                        <div>
                            <p className="text-sm text-gray-400">Date</p>
                            <p className="font-semibold">{trip.date}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Departure</p>
                            <p className="font-semibold">{trip.departureTime}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Arrival</p>
                            <p className="font-semibold">{trip.arrivalTime}</p>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <p className="text-sm text-gray-400">Duration</p>
                            <p className="font-semibold">{trip.duration}</p>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <p className="text-sm text-gray-400">Vehicle No.</p>
                            <p className="font-semibold">{trip.vehicleNumber || 'N/A'}</p>
                        </div>
                    </div>

                    {trip.amenities && trip.amenities.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold mb-3 text-gray-300">Amenities</h3>
                            <div className="flex flex-wrap gap-4">
                                {trip.amenities.map((amenity, index) => (
                                    <div key={index} className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1.5 rounded-full text-sm">
                                        {getAmenityIcon(amenity)}
                                        <span>{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         {trip.boardingPoints && trip.boardingPoints.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-gray-300">Boarding Points</h3>
                                <ul className="list-disc list-inside space-y-1 text-gray-400">
                                    {trip.boardingPoints.map((point, index) => <li key={index}>{point}</li>)}
                                </ul>
                            </div>
                         )}
                         {trip.droppingPoints && trip.droppingPoints.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-gray-300">Dropping Points</h3>
                                <ul className="list-disc list-inside space-y-1 text-gray-400">
                                    {trip.droppingPoints.map((point, index) => <li key={index}>{point}</li>)}
                                </ul>
                            </div>
                         )}
                    </div>
                    
                    {trip.driverName && (
                        <div className="mt-6 pt-6 border-t border-gray-700">
                            <h3 className="text-lg font-semibold mb-3 text-gray-300">Driver Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm text-gray-400">Name</p>
                                <p className="font-semibold">{trip.driverName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Contact</p>
                                <p className="font-semibold">{trip.driverContact}</p>
                            </div>
                            </div>
                        </div>
                    )}

                     <div className="mt-6 pt-6 border-t border-gray-700">
                         <h3 className="text-lg font-semibold mb-3 text-gray-300">Cancellation Policy</h3>
                         <p className="text-sm text-gray-400">Cancellation charges are based on the operator's policy and time of cancellation. Please refer to the operator's website for exact details. A nominal service fee may apply.</p>
                    </div>

                </main>

                {/* Footer */}
                <footer className="flex justify-between items-center p-4 bg-gray-900/50 rounded-b-lg">
                    <div>
                         <p className="text-sm text-gray-400">Price per seat</p>
                         <p className="text-2xl font-bold text-white">₹{trip.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={onClose} className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 transition duration-300">
                            Close
                        </button>
                        <button
                          onClick={onProceed}
                          className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition duration-300"
                        >
                          Select Seats
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default TripDetailsModal;