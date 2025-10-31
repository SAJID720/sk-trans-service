import React from 'react';
import { User, BookingDetails, FavoriteRoute, TripStatus, TransportType } from '../types';
import TripStatusBadge from './TripStatusBadge';

interface ProfileProps {
    user: User;
    bookings: BookingDetails[];
    favoriteRoutes: FavoriteRoute[];
    onBack: () => void;
    onViewFavorite: (fav: FavoriteRoute) => void;
    onRemoveFavorite: (id: string) => void;
    onDeleteProfile: () => void;
}

const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18M5 11.753v-2.5a2.5 2.5 0 012.5-2.5h9a2.5 2.5 0 012.5 2.5v2.5M5 11.753h14M19 17.253a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-11 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 2h12v12H6V6zm2 2v8m4-8v8m4-8v8" /></svg>;
const ShipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-8l-4 4h8l-4-4zm0 12l4-4H8l4 4z" /></svg>;
const AirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const MetroIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2c-3.31 0-6 2.69-6 6v4h12V8c0-3.31-2.69-6-6-6zM4 14v-2h16v2H4zm2 4h12v-2H6v2zm-2 2h16v-2H4v2z" /></svg>;
const MonorailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3M12 21v-3M5 12H3M21 12h-2M12 18a6 6 0 100-12 6 6 0 000 12zM12 15v-6" /></svg>;
const GovtIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><path d="M6 4v16"/><path d="M18 4v16"/></svg>;
const CabIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.163 7.84A2 2 0 0019.5 7h-15a2 2 0 00-1.663.84L1 12v6a2 2 0 002 2h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a2 2 0 002-2v-6l-1.837-4.16zM5 16a1 1 0 100-2 1 1 0 000 2zm14 0a1 1 0 100-2 1 1 0 000 2zM5 11V9h14v2H5z" /></svg>;

const TransportIcon: React.FC<{ type: TransportType }> = ({ type }) => {
    switch (type) {
        case TransportType.TRAIN: return <TrainIcon />;
        case TransportType.SHIP: return <ShipIcon />;
        case TransportType.AIR: return <AirIcon />;
        case TransportType.METRO: return <MetroIcon />;
        case TransportType.MONORAIL: return <MonorailIcon />;
        case TransportType.GOVT_TRANSPORT: return <GovtIcon />;
        case TransportType.CAB: return <CabIcon />;
        case TransportType.BUS:
        default: return <BusIcon />;
    }
};

const BookingSummaryCard: React.FC<{ booking: BookingDetails }> = ({ booking }) => (
    <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 space-y-3">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-bold text-lg">{booking.from} <span className="text-gray-400 font-normal">to</span> {booking.to}</p>
                <p className="text-sm text-gray-400">{booking.trip.operator} - {booking.trip.date}</p>
            </div>
            <TripStatusBadge status={booking.status} />
        </div>
        <div className="text-sm">
            <p><span className="text-gray-400">Booking ID:</span> <span className="font-mono">{booking.bookingId}</span></p>
            <p><span className="text-gray-400">Seats:</span> <span className="font-mono">{booking.seats.map(s => s.id).join(', ')}</span></p>
        </div>
    </div>
);

const EmptyState: React.FC<{ title: string, message: string }> = ({ title, message }) => (
    <div className="text-center py-8 bg-gray-900/30 rounded-lg border border-dashed border-gray-700">
        <h4 className="text-lg font-semibold text-gray-400">{title}</h4>
        <p className="text-sm text-gray-500">{message}</p>
    </div>
);

const Profile: React.FC<ProfileProps> = ({ user, bookings, favoriteRoutes, onBack, onViewFavorite, onRemoveFavorite, onDeleteProfile }) => {
    const upcomingTrips = bookings.filter(b => b.status !== TripStatus.ARRIVED).sort((a,b) => new Date(a.trip.date).getTime() - new Date(b.trip.date).getTime());
    const pastTrips = bookings.filter(b => b.status === TripStatus.ARRIVED).sort((a,b) => new Date(b.trip.date).getTime() - new Date(a.trip.date).getTime());
    
    return (
        <div className="w-full">
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Back to Main Search
                </button>
            </div>

            {/* User Info Header */}
            <div className="flex flex-col sm:flex-row items-center bg-gray-900/50 p-6 rounded-xl shadow-md border border-gray-700 mb-8">
                <div className="w-20 h-20 bg-indigo-500/30 rounded-full flex items-center justify-center p-2 mr-0 sm:mr-6 mb-4 sm:mb-0 border-2 border-indigo-500 flex-shrink-0">
                    <UserIcon />
                </div>
                <div className="flex-grow text-center sm:text-left">
                    <h2 className="text-3xl font-bold">{user.name}</h2>
                    <p className="text-gray-400">{user.email}</p>
                </div>
                 <button
                    onClick={onDeleteProfile}
                    className="mt-4 sm:mt-0 ml-0 sm:ml-4 bg-red-600/80 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300 flex items-center gap-2 flex-shrink-0"
                    aria-label="Delete profile"
                >
                     <TrashIcon />
                     Delete Profile
                </button>
            </div>

            {/* Content Sections */}
            <div className="space-y-10">
                {/* Upcoming Trips */}
                <section>
                    <h3 className="text-2xl font-bold text-white mb-4">Upcoming Trips</h3>
                    {upcomingTrips.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {upcomingTrips.map(booking => <BookingSummaryCard key={booking.bookingId} booking={booking} />)}
                        </div>
                    ) : (
                        <EmptyState title="No Upcoming Trips" message="When you book a new trip, it will appear here." />
                    )}
                </section>
                
                 {/* Favorite Routes */}
                <section>
                    <h3 className="text-2xl font-bold text-white mb-4">⭐ Favorite Routes</h3>
                    {favoriteRoutes.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {favoriteRoutes.map(fav => (
                                <div key={fav.id} className="group relative bg-gray-800 border border-gray-700 rounded-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-colors" onClick={() => onViewFavorite(fav)}>
                                    <div className="flex items-center">
                                        <div className="p-2 bg-gray-900 rounded-full mr-3 text-indigo-400">
                                            <TransportIcon type={fav.type} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white truncate" title={fav.from}>{fav.from}</p>
                                            <p className="text-xs text-gray-400">to</p>
                                            <p className="font-semibold text-white truncate" title={fav.to}>{fav.to}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onRemoveFavorite(fav.id); }}
                                        className="absolute top-2 right-2 p-1.5 bg-gray-700 rounded-full text-gray-400 hover:bg-red-500/50 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                        aria-label={`Remove favorite route from ${fav.from} to ${fav.to}`}
                                    >
                                        <TrashIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState title="No Favorite Routes" message="Save a route after searching to see it here!" />
                    )}
                </section>

                {/* Past Trips */}
                <section>
                    <h3 className="text-2xl font-bold text-white mb-4">Past Trips</h3>
                    {pastTrips.length > 0 ? (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pastTrips.map(booking => <BookingSummaryCard key={booking.bookingId} booking={booking} />)}
                        </div>
                    ) : (
                        <EmptyState title="No Past Trips" message="Completed trips from your travel history will be shown here." />
                    )}
                </section>
            </div>
        </div>
    );
};

export default Profile;