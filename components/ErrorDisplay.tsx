import React from 'react';

interface ErrorDisplayProps {
    error: string;
    onRetry: () => void;
}

const ErrorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500/80 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, onRetry }) => {
    return (
        <div className="text-center p-8 flex-grow flex flex-col justify-center items-center">
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-8 max-w-lg w-full">
                <ErrorIcon />
                <h3 className="text-2xl font-bold text-red-400 mt-4">Oops! Something went wrong.</h3>
                <p className="text-red-300 mt-2">{error}</p>

                <div className="text-left mt-6 text-gray-300">
                    <p className="font-semibold mb-2">Here are a few things you can try:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
                        <li>Double-check your departure and destination.</li>
                        <li>Ensure you have a stable internet connection.</li>
                        <li>The selected route may not be available.</li>
                        <li>Try searching again in a few moments.</li>
                    </ul>
                </div>

                <button
                    onClick={onRetry}
                    className="mt-8 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default ErrorDisplay;
