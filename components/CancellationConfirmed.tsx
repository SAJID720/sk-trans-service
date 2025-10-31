import React from 'react';

interface CancellationConfirmedProps {
    onBookAnother: () => void;
}

const CancellationConfirmed: React.FC<CancellationConfirmedProps> = ({ onBookAnother }) => {
  return (
    <div className="w-full max-w-3xl mx-auto text-center flex-grow flex flex-col justify-center">
        <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-4xl font-extrabold text-white mt-4">Booking Cancelled</h2>
            <p className="text-gray-400 mt-2">Your booking has been successfully cancelled. Any applicable refund will be processed shortly.</p>
        </div>
      
      <div className="mt-8">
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

export default CancellationConfirmed;
