import React from 'react';
import { TripStatus } from '../types';

interface TripStatusBadgeProps {
    status: TripStatus;
}

const TripStatusBadge: React.FC<TripStatusBadgeProps> = ({ status }) => {
    const baseClasses = "text-xs font-bold px-3 py-1 rounded-full inline-flex items-center capitalize leading-none";
    
    const statusStyles: { [key in TripStatus]: { classes: string, animate?: boolean } } = {
        [TripStatus.SCHEDULED]: { classes: 'bg-gray-600 text-gray-100' },
        [TripStatus.ON_TIME]: { classes: 'bg-green-600 text-white', animate: true },
        [TripStatus.DELAYED]: { classes: 'bg-yellow-500 text-black', animate: true },
        [TripStatus.DEPARTED]: { classes: 'bg-indigo-600 text-white', animate: true },
        [TripStatus.ARRIVED]: { classes: 'bg-blue-600 text-white' },
    };

    const style = statusStyles[status] || statusStyles[TripStatus.SCHEDULED];
    
    return (
        <span className={`${baseClasses} ${style.classes}`}>
            {style.animate && (
                <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
            )}
            {status}
        </span>
    );
};

export default TripStatusBadge;
