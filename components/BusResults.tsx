import React, { useState, useEffect, useMemo } from 'react';
import { Trip, TransportType } from '../types';
import TripCard from './TripCard';

const timeToMinutes = (timeStr: string): number => {
    if (!timeStr || !timeStr.includes(' ')) return 0;
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (hours === 12) {
        hours = modifier.toUpperCase() === 'AM' ? 0 : 12;
    } else if (modifier.toUpperCase() === 'PM') {
        hours += 12;
    }
    return hours * 60 + minutes;
};

const minutesToTime = (minutes: number): string => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const hours = h % 12 === 0 ? 12 : h % 12;
    const displayHours = hours < 10 ? `0${hours}` : hours;
    const displayMinutes = m < 10 ? `0${m}` : m;
    const modifier = h < 12 || h === 24 ? 'AM' : 'PM';
    return `${displayHours}:${displayMinutes} ${modifier}`;
};

const TripCardSkeleton: React.FC = () => {
  return (
    <div className="bg-gray-700/50 p-4 rounded-lg shadow-lg flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4 border border-gray-600 animate-pulse">
      <div className="w-full md:w-1/4">
        <div className="flex items-center justify-center md:justify-start">
          <div className="w-5 h-5 bg-gray-600 rounded mr-2"></div>
          <div className="h-4 bg-gray-600 rounded w-3/4"></div>
        </div>
        <div className="h-3 bg-gray-600 rounded w-1/2 mt-2 ml-7"></div>
      </div>
      <div className="flex-grow flex items-center justify-around w-full md:w-auto">
        <div className="text-center">
          <div className="h-5 bg-gray-600 rounded w-20 mx-auto"></div>
          <div className="h-3 bg-gray-600 rounded w-16 mx-auto mt-2"></div>
        </div>
        <div className="text-center text-gray-400 px-4">
            <div className="h-3 bg-gray-600 rounded w-12"></div>
            <div className="w-full h-px bg-gray-500 mt-1"></div>
        </div>
        <div className="text-center">
          <div className="h-5 bg-gray-600 rounded w-20 mx-auto"></div>
          <div className="h-3 bg-gray-600 rounded w-16 mx-auto mt-2"></div>
        </div>
      </div>
      <div className="w-full md:w-1/4 flex flex-col items-center md:items-end space-y-2">
        <div className="h-7 bg-gray-600 rounded w-24"></div>
        <div className="h-10 bg-indigo-800 rounded-lg w-32 mt-1"></div>
      </div>
    </div>
  );
};

interface TripResultsProps {
  trips: Trip[];
  onSelectTrip: (trip: Trip) => void;
  onBack: () => void;
  isLoading: boolean;
  searchType: TransportType;
}

const TripResults: React.FC<TripResultsProps> = ({ trips, onSelectTrip, onBack, isLoading, searchType }) => {
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [dateRange, setDateRange] = useState<[string, string]>(['', '']);
  const [departureTimeRange, setDepartureTimeRange] = useState<[number, number]>([0, 1439]);
  const [arrivalTimeRange, setArrivalTimeRange] = useState<[number, number]>([0, 1439]);
  const [sortBy, setSortBy] = useState<string>('default');
  const [showFilters, setShowFilters] = useState(false);

  const { minPrice, maxPrice, minDate, maxDate } = useMemo(() => {
    if (trips.length === 0) return { minPrice: 0, maxPrice: 1000, minDate: '', maxDate: '' };
    const prices = trips.map(t => t.price);
    const dates = trips.map(t => t.date);
    return {
      minPrice: Math.floor(Math.min(...prices)),
      maxPrice: Math.ceil(Math.max(...prices)),
      minDate: dates.reduce((a, b) => a < b ? a : b, dates[0]),
      maxDate: dates.reduce((a, b) => a > b ? a : b, dates[0])
    };
  }, [trips]);

  const resetFilters = () => {
    setPriceRange([minPrice, maxPrice]);
    setDepartureTimeRange([0, 1439]);
    setArrivalTimeRange([0, 1439]);
    setDateRange([minDate, maxDate]);
    setSortBy('default');
  };

  useEffect(() => {
    if (trips.length > 0) {
      resetFilters();
    }
  }, [trips, minPrice, maxPrice, minDate, maxDate]);

  useEffect(() => {
    if (isLoading) return;

    let results = trips.filter(trip => {
      if (trip.price < priceRange[0] || trip.price > priceRange[1]) {
        return false;
      }
       if (dateRange[0] && trip.date < dateRange[0]) {
        return false;
      }
      if (dateRange[1] && trip.date > dateRange[1]) {
        return false;
      }
      const departureMinutes = timeToMinutes(trip.departureTime);
      if (departureMinutes < departureTimeRange[0] || departureMinutes > departureTimeRange[1]) {
        return false;
      }
      const arrivalMinutes = timeToMinutes(trip.arrivalTime);
      if (arrivalMinutes < arrivalTimeRange[0] || arrivalMinutes > arrivalTimeRange[1]) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
        results.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
        results.sort((a, b) => b.price - a.price);
    }

    setFilteredTrips(results);
  }, [priceRange, dateRange, departureTimeRange, arrivalTimeRange, trips, isLoading, sortBy]);

  const type = trips.length > 0 ? trips[0].type : searchType;
  const title = isLoading
    ? `Searching for ${type}s...`
    : `Available ${type.charAt(0).toUpperCase() + type.slice(1)}s`;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to Search
        </button>
        <h2 className="text-2xl font-bold text-center text-white">{title}</h2>
        <div>
          {!isLoading && trips.length > 0 && (
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" /></svg>
              Filters
            </button>
          )}
        </div>
      </div>
      {showFilters && !isLoading && (
        <div className="bg-gray-900/50 p-4 rounded-lg mb-6 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Price Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300">Price Range: <span className="font-bold text-indigo-400">₹{priceRange[0]} - ₹{priceRange[1]}</span></label>
                    <div className="mt-2 space-y-2">
                        <input type="range" min={minPrice} max={maxPrice} value={priceRange[0]} onChange={(e) => setPriceRange(v => [Number(e.target.value), Math.max(Number(e.target.value), v[1])])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                        <input type="range" min={minPrice} max={maxPrice} value={priceRange[1]} onChange={(e) => setPriceRange(v => [Math.min(v[0], Number(e.target.value)), Number(e.target.value)])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
                 {/* Date Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300">Date Range</label>
                    <div className="mt-2 space-y-2">
                        <input type="date" value={dateRange[0]} min={minDate} max={maxDate} onChange={e => setDateRange(v => [e.target.value, v[1] > e.target.value ? v[1] : e.target.value])} className="w-full py-1 px-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition text-sm" aria-label="Start Date" />
                        <input type="date" value={dateRange[1]} min={minDate} max={maxDate} onChange={e => setDateRange(v => [v[0] < e.target.value ? v[0] : e.target.value, e.target.value])} className="w-full py-1 px-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition text-sm" aria-label="End Date" />
                    </div>
                </div>
                {/* Departure Time Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-300">Departure Time: <span className="font-bold text-indigo-400">{minutesToTime(departureTimeRange[0])} - {minutesToTime(departureTimeRange[1])}</span></label>
                    <div className="mt-2 space-y-2">
                         <input type="range" min={0} max={1439} value={departureTimeRange[0]} onChange={(e) => setDepartureTimeRange(v => [Number(e.target.value), Math.max(Number(e.target.value), v[1])])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                         <input type="range" min={0} max={1439} value={departureTimeRange[1]} onChange={(e) => setDepartureTimeRange(v => [Math.min(v[0], Number(e.target.value)), Number(e.target.value)])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
                {/* Arrival Time Filter */}
                 <div>
                    <label className="block text-sm font-medium text-gray-300">Arrival Time: <span className="font-bold text-indigo-400">{minutesToTime(arrivalTimeRange[0])} - {minutesToTime(arrivalTimeRange[1])}</span></label>
                    <div className="mt-2 space-y-2">
                         <input type="range" min={0} max={1439} value={arrivalTimeRange[0]} onChange={(e) => setArrivalTimeRange(v => [Number(e.target.value), Math.max(Number(e.target.value), v[1])])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                         <input type="range" min={0} max={1439} value={arrivalTimeRange[1]} onChange={(e) => setArrivalTimeRange(v => [Math.min(v[0], Number(e.target.value)), Number(e.target.value)])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
            </div>
             <div className="mt-4 pt-4 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                    <label htmlFor="sortBy" className="sr-only">Sort By</label>
                    <select
                        id="sortBy"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full sm:w-auto py-2 px-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition text-sm"
                        aria-label="Sort by"
                    >
                        <option value="default">Sort by: Recommended</option>
                        <option value="price_asc">Sort by: Price (Low to High)</option>
                        <option value="price_desc">Sort by: Price (High to Low)</option>
                    </select>
                </div>
                <button onClick={resetFilters} className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">Reset All Filters</button>
            </div>
        </div>
      )}
      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <TripCardSkeleton key={index} />
          ))}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-400">No trips found for the selected route.</p>
        </div>
      ) : filteredTrips.length > 0 ? (
        <div className="space-y-4">
          {filteredTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onSelectTrip={onSelectTrip} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-400">No trips match your current filters.</p>
        </div>
      )}
    </div>
  );
};

export default TripResults;