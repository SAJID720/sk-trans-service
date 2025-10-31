import React from 'react';
import { BookingDetails, TransportType } from '../types';

interface PrintTicketProps {
    booking: BookingDetails;
    onClose: () => void;
}

const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18M5 11.753v-2.5a2.5 2.5 0 012.5-2.5h9a2.5 2.5 0 012.5 2.5v2.5M5 11.753h14M19 17.253a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-11 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 2h12v12H6V6zm2 2v8m4-8v8m4-8v8" /></svg>;
const ShipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-8l-4 4h8l-4-4zm0 12l4-4H8l4 4z" /></svg>;
const AirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const MetroIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2c-3.31 0-6 2.69-6 6v4h12V8c0-3.31-2.69-6-6-6zM4 14v-2h16v2H4zm2 4h12v-2H6v2zm-2 2h16v-2H4v2z" /></svg>;
const MonorailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3M12 21v-3M5 12H3M21 12h-2M12 18a6 6 0 100-12 6 6 0 000 12zM12 15v-6" /></svg>;
const GovtIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><path d="M6 4v16"/><path d="M18 4v16"/></svg>;
const CabIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.163 7.84A2 2 0 0019.5 7h-15a2 2 0 00-1.663.84L1 12v6a2 2 0 002 2h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a2 2 0 002-2v-6l-1.837-4.16zM5 16a1 1 0 100-2 1 1 0 000 2zm14 0a1 1 0 100-2 1 1 0 000 2zM5 11V9h14v2H5z" /></svg>;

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

const DetailItem: React.FC<{ label: string, value: string | React.ReactNode, className?: string }> = ({ label, value, className = '' }) => (
    <div className={className}>
        <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-base font-semibold">{value}</p>
    </div>
);

const PrintTicket: React.FC<PrintTicketProps> = ({ booking, onClose }) => {
    const handlePrint = () => {
        window.print();
    };

    const { trip, passenger, seats, bookingId, from, to } = booking;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 no-print">
            <div className="bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full p-4 relative print-container text-gray-100">
                {/* Close Button */}
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors no-print">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {/* Ticket Content */}
                <div id="ticket-to-print" className="bg-gray-900 border border-gray-700 rounded-md p-6">
                    <header className="flex justify-between items-center border-b border-dashed border-gray-600 pb-4">
                        <div>
                            <h1 className="text-2xl font-bold text-white tracking-wider">S K Trans Service</h1>
                            <p className="text-sm text-indigo-400">Your E-Ticket / Boarding Pass</p>
                        </div>
                        <TransportIcon type={trip.type} />
                    </header>
                    <main className="flex flex-col md:flex-row mt-4">
                        {/* Main Details */}
                        <div className="flex-grow pr-6">
                            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-4">
                                <DetailItem label="Passenger" value={passenger.name} className="col-span-2" />
                                <DetailItem label="From" value={from} />
                                <DetailItem label="To" value={to} />
                                <DetailItem label="Date" value={trip.date} />
                                <DetailItem label="Departure" value={trip.departureTime} />
                                <DetailItem label="Operator" value={trip.operator} />
                                <DetailItem label="Vehicle No." value={trip.vehicleNumber || 'N/A'} />
                                {trip.driverName && <DetailItem label="Driver" value={trip.driverName} />}
                                {trip.driverContact && <DetailItem label="Driver Contact" value={trip.driverContact} />}
                                <DetailItem label="Status" value={<span className="font-bold">{booking.status}</span>} className="col-span-2" />
                            </div>
                        </div>

                        {/* Right Stub */}
                        <div className="w-full md:w-1/3 md:border-l md:border-dashed md:border-gray-600 md:pl-6 mt-4 md:mt-0 flex flex-col justify-between">
                            <DetailItem label="Booking ID" value={bookingId} />
                            <DetailItem label="Seats" value={<span className="font-mono">{seats.map(s => s.id).join(', ')}</span>} />
                            <div className="text-center mt-4">
                                <p className="text-xs text-gray-400 uppercase">Booking ID</p>
                                <p className="font-mono text-3xl tracking-widest text-white break-all">{bookingId}</p>
                                <div className="h-10 bg-white mt-1" style={{clipPath: `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0 50%, 5% 50%, 5% 0, 10% 0, 10% 100%, 15% 100%, 15% 0, 20% 0, 20% 100%, 25% 100%, 25% 0, 30% 0, 30% 100%, 35% 100%, 35% 0, 40% 0, 40% 100%, 45% 100%, 45% 0, 50% 0, 50% 100%, 55% 100%, 55% 0, 60% 0, 60% 100%, 65% 100%, 65% 0, 70% 0, 70% 100%, 75% 100%, 75% 0, 80% 0, 80% 100%, 85% 100%, 85% 0, 90% 0, 90% 100%, 95% 100%, 95% 0)`}}></div>
                            </div>
                        </div>
                    </main>
                     <footer className="border-t border-dashed border-gray-600 mt-4 pt-4 text-center text-xs text-gray-500">
                        <p>Please present this ticket (digital or printed) at the time of boarding. We wish you a safe and pleasant journey!</p>
                        <p>It is recommended to arrive at the departure point at least 30 minutes in advance.</p>
                    </footer>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-4 no-print">
                    <button onClick={onClose} className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 transition duration-300">Close</button>
                    <button onClick={handlePrint} className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition duration-300">Print</button>
                </div>
            </div>
        </div>
    );
};

export default PrintTicket;