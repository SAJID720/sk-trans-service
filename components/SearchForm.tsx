import React, { useState, useEffect } from 'react';
import { TransportType, FavoriteRoute } from '../types';

interface SearchFormProps {
  onSearch: (from: string, to: string, date: string, type: TransportType) => void;
  onFindBookingClick: () => void;
  onFAQClick: () => void;
  favoriteRoutes: FavoriteRoute[];
  onRemoveFavorite: (id: string) => void;
  initialSearch: FavoriteRoute | null;
  onInitialSearchApplied: () => void;
}

const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 transform -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 transform -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18M5 11.753v-2.5a2.5 2.5 0 012.5-2.5h9a2.5 2.5 0 012.5 2.5v2.5M5 11.753h14M19 17.253a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-11 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 2h12v12H6V6zm2 2v8m4-8v8m4-8v8" /></svg>;
const ShipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-8l-4 4h8l-4-4zm0 12l4-4H8l4 4z" /></svg>;
const AirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const MetroIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2c-3.31 0-6 2.69-6 6v4h12V8c0-3.31-2.69-6-6-6zM4 14v-2h16v2H4zm2 4h12v-2H6v2zm-2 2h16v-2H4v2z" /></svg>;
const MonorailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3M12 21v-3M5 12H3M21 12h-2M12 18a6 6 0 100-12 6 6 0 000 12zM12 15v-6" /></svg>;
const GovtIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><path d="M6 4v16"/><path d="M18 4v16"/></svg>;
const CabIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.163 7.84A2 2 0 0019.5 7h-15a2 2 0 00-1.663.84L1 12v6a2 2 0 002 2h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a2 2 0 002-2v-6l-1.837-4.16zM5 16a1 1 0 100-2 1 1 0 000 2zm14 0a1 1 0 100-2 1 1 0 000 2zM5 11V9h14v2H5z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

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

const transportOptions = [
    { type: TransportType.BUS, label: 'Bus', icon: <BusIcon /> },
    { type: TransportType.TRAIN, label: 'Train', icon: <TrainIcon /> },
    { type: TransportType.SHIP, label: 'Ship', icon: <ShipIcon /> },
    { type: TransportType.AIR, label: 'Air', icon: <AirIcon /> },
    { type: TransportType.METRO, label: 'Metro', icon: <MetroIcon /> },
    { type: TransportType.MONORAIL, label: 'Monorail', icon: <MonorailIcon /> },
    { type: TransportType.GOVT_TRANSPORT, label: 'Govt.', icon: <GovtIcon /> },
    { type: TransportType.CAB, label: 'Cab', icon: <CabIcon /> },
];

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, onFindBookingClick, onFAQClick, favoriteRoutes, onRemoveFavorite, initialSearch, onInitialSearchApplied }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [transportType, setTransportType] = useState<TransportType>(TransportType.BUS);
  
  useEffect(() => {
    if (initialSearch) {
        setFrom(initialSearch.from);
        setTo(initialSearch.to);
        setTransportType(initialSearch.type);
        onInitialSearchApplied();
    }
  }, [initialSearch, onInitialSearchApplied]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (from && to && date) {
      onSearch(from, to, date, transportType);
    }
  };

  const getPlaceholder = (field: 'from' | 'to') => {
    const examples = {
        [TransportType.BUS]: { from: 'Mumbai', to: 'Pune' },
        [TransportType.TRAIN]: { from: 'CST Mumbai', to: 'New Delhi' },
        [TransportType.SHIP]: { from: 'Port of Mumbai', to: 'Goa' },
        [TransportType.AIR]: { from: 'BOM Airport', to: 'DEL Airport' },
        [TransportType.METRO]: { from: 'Rajiv Chowk', to: 'Huda City Centre' },
        [TransportType.MONORAIL]: { from: 'Chembur', to: 'Wadala Depot' },
        [TransportType.GOVT_TRANSPORT]: { from: 'ISBT Delhi', to: 'Jaipur Bus Stand' },
        [TransportType.CAB]: { from: 'Mumbai Airport', to: 'Pune City' },
    };
    return `e.g., ${examples[transportType][field]}`;
  }

  const handleSelectFavorite = (fav: FavoriteRoute) => {
    setFrom(fav.from);
    setTo(fav.to);
    setTransportType(fav.type);
  };

  return (
    <div className="w-full flex-grow flex flex-col justify-center items-center">
        <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Find Your Next Journey</h2>
            <p className="mt-2 text-lg text-gray-400">Book tickets for buses, trains, ships, and flights with ease.</p>
        </div>
      <form onSubmit={handleSubmit} className="w-full max-w-4xl bg-gray-900/50 p-6 rounded-xl shadow-md border border-gray-700">
        <div className="mb-6">
            <div className="flex justify-center items-center bg-gray-800/50 rounded-lg p-1 space-x-1 flex-wrap">
                {transportOptions.map(opt => (
                    <button
                        key={opt.type}
                        type="button"
                        onClick={() => setTransportType(opt.type)}
                        className={`flex-1 min-w-[80px] flex items-center justify-center space-x-2 py-2 px-3 rounded-md transition-colors duration-300 ${transportType === opt.type ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:bg-gray-700'}`}
                        aria-pressed={transportType === opt.type}
                    >
                        {opt.icon}
                        <span className="font-medium text-sm sm:text-base">{opt.label}</span>
                    </button>
                ))}
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <label htmlFor="from" className="block text-sm font-medium text-gray-300 mb-1">From</label>
            <div className="relative">
                <LocationIcon />
                <input
                  type="text"
                  id="from"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder={getPlaceholder('from')}
                  required
                />
            </div>
          </div>
          <div className="relative">
            <label htmlFor="to" className="block text-sm font-medium text-gray-300 mb-1">To</label>
            <div className="relative">
                <LocationIcon />
                <input
                  type="text"
                  id="to"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder={getPlaceholder('to')}
                  required
                />
            </div>
          </div>
          <div className="relative">
            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Date</label>
            <div className="relative">
                <CalendarIcon />
                <input
                  type="date"
                  id="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                  required
                />
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <button
            type="submit"
            className="w-full md:w-auto bg-indigo-600 text-white font-bold py-3 px-10 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105 duration-300"
          >
            Search
          </button>
        </div>
        <div className="mt-6 text-center">
            <p className="text-gray-400">
                Already have a ticket?{' '}
                <button
                    type="button"
                    onClick={onFindBookingClick}
                    className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                    Find My Booking
                </button>
                <span className="mx-2 text-gray-500">|</span>
                <button
                    type="button"
                    onClick={onFAQClick}
                    className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                    Read our FAQ
                </button>
            </p>
        </div>
      </form>
      
      <div className="w-full max-w-4xl mt-12">
        <h3 className="text-xl font-bold text-white mb-4">⭐ Favorite Routes</h3>
        {favoriteRoutes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteRoutes.map(fav => (
                    <div key={fav.id} className="group relative bg-gray-800 border border-gray-700 rounded-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-colors" onClick={() => handleSelectFavorite(fav)}>
                        <div className="flex items-center">
                            <div className="p-2 bg-gray-900 rounded-full mr-3">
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
            <div className="text-center py-6 bg-gray-900/30 rounded-lg border border-dashed border-gray-700">
                <p className="text-gray-500">You haven't saved any routes yet.</p>
                <p className="text-sm text-gray-600">Save a route after searching to see it here!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SearchForm;