
import React from 'react';
import { Trip, TransportType } from '../types';

interface TripCardProps {
  trip: Trip;
  onSelectTrip: (trip: Trip) => void;
}

const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18M5 11.753v-2.5a2.5 2.5 0 012.5-2.5h9a2.5 2.5 0 012.5 2.5v2.5M5 11.753h14M19 17.253a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-11 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 2h12v12H6V6zm2 2v8m4-8v8m4-8v8" /></svg>;
const ShipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-8l-4 4h8l-4-4zm0 12l4-4H8l4 4z" /></svg>;
const AirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const MetroIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2c-3.31 0-6 2.69-6 6v4h12V8c0-3.31-2.69-6-6-6zM4 14v-2h16v2H4zm2 4h12v-2H6v2zm-2 2h16v-2H4v2z" /></svg>;
const MonorailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3M12 21v-3M5 12H3M21 12h-2M12 18a6 6 0 100-12 6 6 0 000 12zM12 15v-6" /></svg>;
const GovtIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><path d="M6 4v16"/><path d="M18 4v16"/></svg>;
const CabIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.163 7.84A2 2 0 0019.5 7h-15a2 2 0 00-1.663.84L1 12v6a2 2 0 002 2h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a2 2 0 002-2v-6l-1.837-4.16zM5 16a1 1 0 100-2 1 1 0 000 2zm14 0a1 1 0 100-2 1 1 0 000 2zM5 11V9h14v2H5z" /></svg>;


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

const TripCard: React.FC<TripCardProps> = ({ trip, onSelectTrip }) => {
  return (
    <div className="bg-gray-700/50 p-4 rounded-lg shadow-lg flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4 hover:bg-gray-700 transition-colors duration-300 border border-gray-600">
      <div className="w-full md:w-1/4 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start">
            <TransportIcon type={trip.type} />
            <p className="font-bold text-lg text-indigo-400">{trip.operator}</p>
        </div>
        <p className="text-sm text-gray-400 ml-7">{trip.date} &bull; {trip.vehicleNumber || 'Economy Class'}</p>
      </div>
      <div className="flex-grow flex items-center justify-around w-full md:w-auto">
        <div className="text-center">
          <p className="font-semibold text-xl">{trip.departureTime}</p>
          <p className="text-sm text-gray-300">Departure</p>
        </div>
        <div className="text-center text-gray-400 px-4">
            <p className="text-sm">{trip.duration}</p>
            <div className="w-full h-px bg-gray-500 mt-1"></div>
        </div>
        <div className="text-center">
          <p className="font-semibold text-xl">{trip.arrivalTime}</p>
          <p className="text-sm text-gray-300">Arrival</p>
        </div>
      </div>
      <div className="w-full md:w-1/4 flex flex-col items-center md:items-end space-y-2 md:space-y-0">
        <p className="text-2xl font-bold text-white">₹{trip.price.toFixed(2)}</p>
        <button
          onClick={() => onSelectTrip(trip)}
          className="w-full md:w-auto bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default TripCard;