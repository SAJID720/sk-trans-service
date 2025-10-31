import React from 'react';

const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18M5 11.753v-2.5a2.5 2.5 0 012.5-2.5h9a2.5 2.5 0 012.5 2.5v2.5M5 11.753h14M19 17.253a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-11 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 2h12v12H6V6zm2 2v8m4-8v8m4-8v8" /></svg>;
const ShipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-8l-4 4h8l-4-4zm0 12l4-4H8l4 4z" /></svg>;
const AirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;

interface HeaderProps {
    onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onProfileClick }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
            <div className="w-1/3">
                 {/* Empty div for spacing */}
            </div>
            <div className="w-1/3 flex items-center justify-center">
                <div className="flex items-center space-x-3">
                     <div className="flex items-center space-x-2">
                        <BusIcon />
                        <TrainIcon />
                        <ShipIcon />
                        <AirIcon />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                        S K Trans Service
                    </h1>
                </div>
            </div>
            <div className="w-1/3 flex justify-end">
                <button 
                    onClick={onProfileClick} 
                    className="p-2 rounded-full text-gray-300 hover:bg-gray-700/50 hover:text-white transition-colors"
                    aria-label="View user profile"
                >
                    <UserIcon />
                </button>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;