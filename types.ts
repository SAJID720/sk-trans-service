export enum AppState {
  SEARCH,
  RESULTS,
  SEAT_SELECTION,
  BOOKING,
  CONFIRMATION,
  FIND_BOOKING,
  CANCELLING,
  CANCELLED,
  FAQ,
  PROFILE,
  CREATE_PROFILE,
}

export enum TransportType {
  BUS = 'bus',
  TRAIN = 'train',
  SHIP = 'ship',
  AIR = 'air',
  METRO = 'metro',
  MONORAIL = 'monorail',
  GOVT_TRANSPORT = 'govt_transport',
  CAB = 'cab',
}

export enum TripStatus {
  SCHEDULED = 'Scheduled',
  ON_TIME = 'On Time',
  DELAYED = 'Delayed',
  DEPARTED = 'Departed',
  ARRIVED = 'Arrived',
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
}

export interface FavoriteRoute {
  id: string;
  from: string;
  to: string;
  type: TransportType;
}

export interface Trip {
  id: string;
  type: TransportType;
  operator: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  totalSeats: number;
  // Optional transport-specific details
  vehicleNumber?: string; // e.g., flight number, train number, vessel name
  amenities?: string[];
  boardingPoints?: string[];
  droppingPoints?: string[];
  driverName?: string;
  driverContact?: string;
}

export interface Seat {
  id: string;
  isBooked: boolean;
}

export interface BookingDetails {
  trip: Trip;
  seats: Seat[];
  passenger: {
    name: string;
    email: string;
  };
  totalFare: number;
  bookingId: string;
  from: string;
  to: string;
  status: TripStatus;
}