import React, { useState, useMemo } from 'react';
import { Trip, Seat, TransportType } from '../types';

interface SeatSelectionProps {
  trip: Trip;
  onSeatsSelected: (seats: Seat[]) => void;
  onBack: () => void;
}

// Icons for seat states
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
const LockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v2H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V10a2 2 0 00-2-2h-2V6a4 4 0 00-4-4zm2 6V6a2 2 0 10-4 0v2h4z" clipRule="evenodd" /></svg>;

const SeatIcon: React.FC<{ isSelected: boolean; isBooked: boolean; label?: string; transportType: TransportType }> = ({ isSelected, isBooked, label, transportType }) => {
    const isCompact = transportType === TransportType.TRAIN || transportType === TransportType.AIR || transportType === TransportType.SHIP;
    const baseSize = isCompact ? "w-7 h-7 sm:w-8 sm:h-8" : "w-8 h-8 sm:w-10 sm:h-10";
    const labelSize = isCompact ? "text-[8px] sm:text-[10px]" : "text-[10px] sm:text-xs";
    
    const baseClasses = `${baseSize} m-1 rounded-md transition-all duration-200 flex flex-col items-center justify-center font-bold`;

    // Booked Seat
    if (isBooked) {
        return (
            <div className={`${baseClasses} bg-gray-800 border border-gray-600 text-gray-500 cursor-not-allowed`} title="Booked">
                <LockIcon />
                <span className={`${labelSize} mt-0.5`}>{label}</span>
            </div>
        );
    }
    
    // Selected Seat
    if (isSelected) {
        return (
            <div className={`${baseClasses} bg-indigo-600 text-white shadow-lg ring-2 ring-offset-2 ring-offset-gray-800 ring-indigo-500 cursor-pointer`} title={`Seat ${label} (Selected)`}>
                <CheckIcon />
                <span className={`${labelSize} mt-0.5`}>{label}</span>
            </div>
        );
    }
    
    // Available Seat
    return (
        <div className={`${baseClasses} bg-gray-700/50 border border-gray-600 text-gray-300 hover:bg-indigo-500/50 hover:border-indigo-500 cursor-pointer`} title={`Seat ${label} (Available)`}>
            <span className={isCompact ? 'text-xs' : 'text-sm'}>{label}</span>
        </div>
    );
};

const AisleIndicator = () => (
    <div className="w-4 sm:w-8 h-full flex items-center justify-center self-stretch">
        <div className="text-[10px] text-gray-500 transform -rotate-90 whitespace-nowrap tracking-wider">AISLE</div>
    </div>
);


const SeatLayout = ({ trip, seats, selectedSeats, onToggleSeat }: { trip: Trip, seats: Seat[], selectedSeats: Seat[], onToggleSeat: (seat: Seat) => void }) => {
    const renderSeat = (seat: Seat) => (
         <button
            type="button"
            key={seat.id}
            onClick={() => onToggleSeat(seat)}
            disabled={seat.isBooked}
            aria-label={`Seat ${seat.id}, status: ${
                seat.isBooked ? 'Booked' : selectedSeats.some(s => s.id === seat.id) ? 'Selected' : 'Available'
            }`}
            aria-pressed={selectedSeats.some(s => s.id === seat.id)}
            className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 rounded-lg"
        >
            <SeatIcon
                isSelected={selectedSeats.some((s) => s.id === seat.id)}
                isBooked={seat.isBooked}
                label={seat.id}
                transportType={trip.type}
            />
        </button>
    );
    
    const renderSeatGroup = (seatGroup: Seat[], count: number, type: TransportType) => {
        const placeholders = Array(count - seatGroup.length).fill(null);
        const isCompact = type === TransportType.TRAIN || type === TransportType.AIR || type === TransportType.SHIP;
        const size = isCompact ? "w-7 h-7 sm:w-8 sm:h-8" : "w-8 h-8 sm:w-10 sm:h-10";

        return (
            <div className="flex gap-x-1 sm:gap-x-2">
                {seatGroup.map(seat => seat && renderSeat(seat))}
                {placeholders.map((_, i) => <div key={`ph-${i}`} className={`${size} m-1`} />)}
            </div>
        );
    };

    switch (trip.type) {
        case TransportType.GOVT_TRANSPORT:
        case TransportType.BUS: {
            const busRows: Seat[][] = [];
            for (let i = 0; i < seats.length; i += 4) {
                busRows.push(seats.slice(i, i + 4));
            }
            return (
                <div className="flex flex-col items-center gap-y-2">
                    {busRows.map((row, rowIndex) => (
                        <div key={`row-${rowIndex}`} className="flex items-center">
                            {renderSeatGroup(row.slice(0, 2), 2, trip.type)}
                            <AisleIndicator />
                            {renderSeatGroup(row.slice(2, 4), 2, trip.type)}
                        </div>
                    ))}
                </div>
            );
        }
        case TransportType.TRAIN:
            return (
                <div className="grid grid-cols-9 gap-x-0.5 sm:gap-x-1 gap-y-2 justify-items-center">
                    {seats.map((seat, index) => {
                         const inBayIndex = index % 8;
                         let colStart = '';
                         if (inBayIndex < 3) {
                            colStart = `col-start-${inBayIndex + 1}`;
                         } else if (inBayIndex < 6) {
                            colStart = `col-start-${inBayIndex + 2}`;
                         } else {
                            colStart = `col-start-9`;
                         }
                         return <div key={seat.id} className={colStart}>{renderSeat(seat)}</div>
                    })}
                </div>
            );
        case TransportType.AIR:
        case TransportType.SHIP: {
             const airRows: Seat[][] = [];
             for (let i = 0; i < seats.length; i += 6) {
                 airRows.push(seats.slice(i, i + 6));
             }
             return (
                 <div className="flex flex-col items-center gap-y-2">
                     {airRows.map((row, rowIndex) => (
                         <div key={`row-${rowIndex}`} className="flex items-center">
                             {renderSeatGroup(row.slice(0, 3), 3, trip.type)}
                             <AisleIndicator />
                             {renderSeatGroup(row.slice(3, 6), 3, trip.type)}
                         </div>
                     ))}
                 </div>
             );
        }
        case TransportType.METRO:
        case TransportType.MONORAIL: {
            const half = Math.ceil(seats.length / 2);
            const upperSeats = seats.slice(0, half);
            const lowerSeats = seats.slice(half);
             return (
                 <div className="flex flex-col h-full justify-between">
                    <div className="flex flex-wrap justify-center">{upperSeats.map(renderSeat)}</div>
                    <div className="text-center text-gray-500 my-4">--- Standing Area ---</div>
                    <div className="flex flex-wrap justify-center">{lowerSeats.map(renderSeat)}</div>
                 </div>
             );
        }
        case TransportType.CAB: {
            const cabRows: Seat[][] = [];
            for (let i = 0; i < seats.length; i += 2) {
                cabRows.push(seats.slice(i, i + 2));
            }
            return (
                <div className="flex flex-col items-center gap-y-2">
                    {cabRows.map((row, rowIndex) => (
                        <div key={`row-${rowIndex}`} className="flex items-center">
                            {renderSeatGroup(row, 2, trip.type)}
                        </div>
                    ))}
                </div>
            );
        }
        default:
            return <div className="flex flex-wrap">{seats.map(renderSeat)}</div>;
    }
};

const SeatSelection: React.FC<SeatSelectionProps> = ({ trip, onSeatsSelected, onBack }) => {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  const seats = useMemo(() => {
    return Array.from({ length: trip.totalSeats }, (_, i) => {
      const seatId = `${String.fromCharCode(65 + Math.floor(i / 10))}${i % 10 + 1}`;
      const isBooked = Math.random() < 0.2;
      return { id: seatId, isBooked };
    });
  }, [trip.totalSeats]);

  const toggleSeat = (seat: Seat) => {
    if (seat.isBooked) return;

    setSelectedSeats((prev) =>
      prev.some((s) => s.id === seat.id)
        ? prev.filter((s) => s.id !== seat.id)
        : [...prev, seat]
    );
  };
  
  const totalFare = selectedSeats.length * trip.price;

  return (
    <div className="w-full flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-2/3">
            <div className="flex justify-between items-center mb-4">
                 <button onClick={onBack} className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Back
                </button>
                <h2 className="text-xl font-bold text-white">Select Your Seats</h2>
                <div/>
            </div>
            <div className="p-4 bg-gray-900/50 border border-gray-700 rounded-lg min-h-[300px] overflow-x-auto">
               <SeatLayout trip={trip} seats={seats} selectedSeats={selectedSeats} onToggleSeat={toggleSeat} />
            </div>
            <div className="flex justify-center items-center space-x-6 mt-6 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-md bg-gray-700/50 border border-gray-600"></div>
                    <span>Available</span>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-md bg-indigo-600 flex items-center justify-center text-white">
                        <CheckIcon />
                    </div>
                    <span>Selected</span>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-md bg-gray-800 border border-gray-600 flex items-center justify-center">
                        <LockIcon />
                    </div>
                    <span>Booked</span>
                </div>
            </div>
        </div>

        <div className="w-full md:w-1/3 p-6 bg-gray-900/50 border border-gray-700 rounded-lg flex flex-col justify-between">
            <div>
                <h3 className="text-lg font-bold border-b border-gray-600 pb-2 mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                    <p><span className="font-semibold text-gray-400">Operator:</span> {trip.operator}</p>
                    <p><span className="font-semibold text-gray-400">Date:</span> {trip.date}</p>
                    <p><span className="font-semibold text-gray-400">Time:</span> {trip.departureTime} - {trip.arrivalTime}</p>
                    <p><span className="font-semibold text-gray-400">Price per seat:</span> ₹{trip.price.toFixed(2)}</p>
                </div>
                <div className="mt-4">
                    <h4 className="font-semibold text-gray-300">Selected Seats ({selectedSeats.length}):</h4>
                    <p className="text-indigo-400 font-mono text-sm break-words">
                        {selectedSeats.length > 0 ? selectedSeats.map(s => s.id).join(', ') : 'None'}
                    </p>
                </div>
            </div>
            <div>
                <div className="border-t border-gray-600 pt-4 mt-4 flex justify-between items-center">
                    <span className="text-xl font-bold">Total Fare:</span>
                    <span className="text-2xl font-extrabold text-indigo-400">₹{totalFare.toFixed(2)}</span>
                </div>
                <button
                    onClick={() => onSeatsSelected(selectedSeats)}
                    disabled={selectedSeats.length === 0}
                    className="w-full mt-4 bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition duration-300"
                >
                    Proceed to Booking
                </button>
            </div>
        </div>
    </div>
  );
};

export default SeatSelection;