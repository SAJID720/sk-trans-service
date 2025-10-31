import React, { useState, useCallback, useEffect } from 'react';
import { AppState, Trip, BookingDetails, Seat, TransportType, FavoriteRoute, TripStatus, User } from './types';
import { findTrips } from './services/geminiService';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import TripResults from './components/TripResults';
import SeatSelection from './components/SeatSelection';
import BookingForm from './components/BookingForm';
import Confirmation from './components/Confirmation';
import FindBooking from './components/FindBooking';
import CancelBooking from './components/CancelBooking';
import CancellationConfirmed from './components/CancellationConfirmed';
import PrintTicket from './components/PrintTicket';
import FAQ from './components/FAQ';
import ErrorDisplay from './components/ErrorDisplay';
import TripDetailsModal from './components/TripDetailsModal';
import Profile from './components/Profile';
import CreateProfile from './components/CreateProfile';
import DeleteProfileModal from './components/DeleteProfileModal';


const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SEARCH);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [allBookings, setAllBookings] = useState<BookingDetails[]>([]);
  const [foundBookings, setFoundBookings] = useState<BookingDetails[] | null>(null);
  const [bookingToCancel, setBookingToCancel] = useState<BookingDetails | null>(null);
  const [currentSearchType, setCurrentSearchType] = useState<TransportType>(TransportType.BUS);
  const [currentSearch, setCurrentSearch] = useState<{from: string, to: string} | null>(null);
  const [ticketToPrint, setTicketToPrint] = useState<BookingDetails | null>(null);
  const [isFindingBooking, setIsFindingBooking] = useState<boolean>(false);
  const [isCancelling, setIsCancelling] = useState<boolean>(false);
  const [isBooking, setIsBooking] = useState<boolean>(false);
  const [favoriteRoutes, setFavoriteRoutes] = useState<FavoriteRoute[]>([]);
  const [tripDetailsToShow, setTripDetailsToShow] = useState<Trip | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [initialSearch, setInitialSearch] = useState<FavoriteRoute | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    try {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            setCurrentUser(JSON.parse(savedUser));
        }
        const savedFavorites = localStorage.getItem('favoriteRoutes');
        if (savedFavorites) {
            setFavoriteRoutes(JSON.parse(savedFavorites));
        }
        // Bookings are not persisted for this simple case.
    } catch (e) {
        console.error("Could not load data from local storage", e);
    }
  }, []);
  
  useEffect(() => {
      try {
          if (currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
          } else {
            localStorage.removeItem('currentUser');
          }
      } catch (e) {
          console.error("Could not save user to local storage", e);
      }
    }, [currentUser]);

  useEffect(() => {
      try {
          localStorage.setItem('favoriteRoutes', JSON.stringify(favoriteRoutes));
      } catch (e) {
          console.error("Could not save favorite routes to local storage", e);
      }
  }, [favoriteRoutes]);

  // Effect to simulate real-time trip status updates
  useEffect(() => {
    const statusFlow = [
        TripStatus.SCHEDULED,
        TripStatus.ON_TIME,
        TripStatus.DEPARTED,
        TripStatus.ARRIVED,
    ];

    const interval = setInterval(() => {
        setAllBookings(currentBookings => {
            if (currentBookings.length === 0) return currentBookings;

            const bookingIndex = Math.floor(Math.random() * currentBookings.length);
            const bookingToUpdate = currentBookings[bookingIndex];
            const currentStatusIndex = statusFlow.indexOf(bookingToUpdate.status);

            if (currentStatusIndex === statusFlow.length - 1 || bookingToUpdate.status === TripStatus.DELAYED && Math.random() < 0.5) {
                return currentBookings;
            }

            let nextStatus: TripStatus;

            if (bookingToUpdate.status === TripStatus.SCHEDULED) {
                 nextStatus = Math.random() < 0.2 ? TripStatus.DELAYED : TripStatus.ON_TIME;
            } else if (bookingToUpdate.status === TripStatus.DELAYED) {
                nextStatus = TripStatus.DEPARTED;
            } else {
                 nextStatus = statusFlow[currentStatusIndex + 1];
            }
            
            if (!nextStatus) return currentBookings;

            const newBookings = [...currentBookings];
            newBookings[bookingIndex] = { ...bookingToUpdate, status: nextStatus };
            
            return newBookings;
        });
    }, 7000);

    return () => clearInterval(interval);
  }, []);


  const handleSearch = useCallback(async (from: string, to: string, date: string, type: TransportType) => {
    setIsLoading(true);
    setError(null);
    setCurrentSearch({ from, to });
    setCurrentSearchType(type);
    setTrips([]);
    setAppState(AppState.RESULTS); // Switch to results view to show skeleton

    try {
      const results = await findTrips(from, to, date, type);
      setTrips(results);
    } catch (err) {
      setError(`Failed to fetch ${type} routes. Please try again.`);
      setAppState(AppState.SEARCH); // Go back to search on failure so the error can be shown
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectTrip = useCallback((trip: Trip) => {
    setTripDetailsToShow(trip);
  }, []);
  
  const handleProceedFromDetails = useCallback(() => {
    if (tripDetailsToShow) {
        setSelectedTrip(tripDetailsToShow);
        setAppState(AppState.SEAT_SELECTION);
        setTripDetailsToShow(null);
    }
  }, [tripDetailsToShow]);

  const handleCloseTripDetailsModal = useCallback(() => {
    setTripDetailsToShow(null);
  }, []);

  const handleSeatsSelected = useCallback((seats: Seat[]) => {
    setSelectedSeats(seats);
    setAppState(AppState.BOOKING);
  }, []);

  const handleBookingConfirmed = useCallback((passengerDetails: { name: string; email: string }) => {
    if (selectedTrip && selectedSeats.length > 0 && currentSearch) {
      setIsBooking(true);
      // Simulate API call for booking
      setTimeout(() => {
        const newBooking: BookingDetails = {
          trip: selectedTrip,
          seats: selectedSeats,
          passenger: passengerDetails,
          totalFare: selectedTrip.price * selectedSeats.length,
          bookingId: `GEM-${Date.now()}`,
          from: currentSearch.from,
          to: currentSearch.to,
          status: TripStatus.SCHEDULED,
        };
        setBookingDetails(newBooking);
        setAllBookings(prev => [...prev, newBooking]);
        setAppState(AppState.CONFIRMATION);
        setIsBooking(false);
      }, 1500);
    }
  }, [selectedTrip, selectedSeats, currentSearch]);
  
  const handleToggleFavorite = useCallback(() => {
    if (!currentSearch) return;

    const { from, to } = currentSearch;
    const type = currentSearchType;
    const id = `${from}-${to}-${type}`;

    setFavoriteRoutes(prev => {
        const isAlreadyFavorite = prev.some(f => f.id === id);
        if (isAlreadyFavorite) {
            return prev.filter(f => f.id !== id);
        } else {
            return [...prev, { id, from, to, type }];
        }
    });
  }, [currentSearch, currentSearchType]);

  const handleRemoveFavorite = useCallback((id: string) => {
      setFavoriteRoutes(prev => prev.filter(f => f.id !== id));
  }, []);

  const handleGoBack = useCallback(() => {
    switch (appState) {
        case AppState.RESULTS:
            setAppState(AppState.SEARCH);
            setTrips([]);
            break;
        case AppState.SEAT_SELECTION:
            setAppState(AppState.RESULTS);
            setSelectedTrip(null);
            break;
        case AppState.BOOKING:
            setAppState(AppState.SEAT_SELECTION);
            setSelectedSeats([]);
            break;
        case AppState.FIND_BOOKING:
        case AppState.FAQ:
        case AppState.PROFILE:
        case AppState.CREATE_PROFILE:
            setAppState(AppState.SEARCH);
            setFoundBookings(null);
            break;
        case AppState.CANCELLING:
            setAppState(AppState.FIND_BOOKING);
            setBookingToCancel(null);
            break;
        default:
            setAppState(AppState.SEARCH);
    }
  }, [appState]);


  const handleBookAnother = useCallback(() => {
    setAppState(AppState.SEARCH);
    setTrips([]);
    setSelectedTrip(null);
    setSelectedSeats([]);
    setBookingDetails(null);
    setError(null);
    setFoundBookings(null);
    setBookingToCancel(null);
    setCurrentSearch(null);
    setTicketToPrint(null);
  }, []);

  const handleGoToFindBooking = useCallback(() => {
    setFoundBookings(null);
    setAppState(AppState.FIND_BOOKING);
  }, []);

  const handleGoToFAQ = useCallback(() => {
    setAppState(AppState.FAQ);
  }, []);
  
  const handleGoToProfile = useCallback(() => {
    if (currentUser) {
        setAppState(AppState.PROFILE);
    } else {
        setAppState(AppState.CREATE_PROFILE);
    }
  }, [currentUser]);
  
  const handleCreateProfile = useCallback((details: { name: string, email: string }) => {
    const newUser: User = {
        id: `user-${Date.now()}`,
        name: details.name,
        email: details.email
    };
    setCurrentUser(newUser);
    setAppState(AppState.PROFILE);
  }, []);

  const handleDeleteProfileRequest = useCallback(() => {
    setIsDeleteModalOpen(true);
  }, []);
  
  const handleCloseDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
  }, []);

  const handleConfirmProfileDeletion = useCallback(() => {
    setCurrentUser(null);
    setAllBookings([]);
    setFavoriteRoutes([]);
    try {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('favoriteRoutes');
    } catch (e) {
        console.error("Could not clear local storage", e);
    }
    setIsDeleteModalOpen(false);
    setAppState(AppState.SEARCH);
  }, []);


  const handleViewFavorite = useCallback((fav: FavoriteRoute) => {
    setInitialSearch(fav);
    setAppState(AppState.SEARCH);
  }, []);

  const handleInitialSearchApplied = useCallback(() => {
    setInitialSearch(null);
  }, []);

  const handleFindBooking = useCallback((query: string) => {
      setIsFindingBooking(true);
      setFoundBookings(null);
      // Simulate API call to find booking
      setTimeout(() => {
        const lowerCaseQuery = query.toLowerCase();
        const results = allBookings.filter(booking => 
            booking.passenger.name.toLowerCase().includes(lowerCaseQuery) ||
            booking.bookingId.toLowerCase().includes(lowerCaseQuery)
        );
        setFoundBookings(results);
        setIsFindingBooking(false);
      }, 1000);
  }, [allBookings]);
    
  const handleGoToCancelBooking = useCallback((booking: BookingDetails) => {
    setBookingToCancel(booking);
    setAppState(AppState.CANCELLING);
  }, []);

  const handleConfirmCancellation = useCallback(() => {
    if (bookingToCancel) {
        setIsCancelling(true);
        // Simulate API call for cancellation
        setTimeout(() => {
            setAllBookings(prev => prev.filter(b => b.bookingId !== bookingToCancel.bookingId));
            setAppState(AppState.CANCELLED);
            setBookingToCancel(null);
            setFoundBookings(null);
            setIsCancelling(false);
        }, 1000);
    }
  }, [bookingToCancel]);

  const handlePrintTicket = useCallback((booking: BookingDetails) => {
    setTicketToPrint(booking);
  }, []);

  const handleClosePrint = useCallback(() => {
    setTicketToPrint(null);
  }, []);


  const renderContent = () => {
    // Check for error state first
    if (error && appState === AppState.SEARCH) {
        return <ErrorDisplay error={error} onRetry={handleBookAnother} />;
    }

    switch (appState) {
      case AppState.SEARCH:
        return <SearchForm onSearch={handleSearch} onFindBookingClick={handleGoToFindBooking} onFAQClick={handleGoToFAQ} favoriteRoutes={favoriteRoutes} onRemoveFavorite={handleRemoveFavorite} initialSearch={initialSearch} onInitialSearchApplied={handleInitialSearchApplied} />;
      case AppState.RESULTS:
        const isFavorite = currentSearch ? favoriteRoutes.some(f => f.id === `${currentSearch.from}-${currentSearch.to}-${currentSearchType}`) : false;
        return <TripResults trips={trips} onSelectTrip={handleSelectTrip} onBack={handleGoBack} isLoading={isLoading} searchType={currentSearchType} onToggleFavorite={handleToggleFavorite} isFavorite={isFavorite} />;
      case AppState.SEAT_SELECTION:
        if (selectedTrip) {
          return <SeatSelection trip={selectedTrip} onSeatsSelected={handleSeatsSelected} onBack={handleGoBack} />;
        }
        return null;
      case AppState.BOOKING:
        if (selectedTrip && selectedSeats.length > 0) {
          return <BookingForm trip={selectedTrip} seats={selectedSeats} onConfirm={handleBookingConfirmed} onBack={handleGoBack} isLoading={isBooking} />;
        }
        return null;
      case AppState.CONFIRMATION:
        if (bookingDetails) {
          return <Confirmation details={bookingDetails} onBookAnother={handleBookAnother} onPrint={handlePrintTicket} />;
        }
        return null;
      case AppState.FIND_BOOKING:
        return <FindBooking onFind={handleFindBooking} results={foundBookings} onBack={handleGoBack} onCancelClick={handleGoToCancelBooking} onPrintClick={handlePrintTicket} isLoading={isFindingBooking} />;
      case AppState.CANCELLING:
        if (bookingToCancel) {
            return <CancelBooking booking={bookingToCancel} onConfirm={handleConfirmCancellation} onBack={handleGoBack} isLoading={isCancelling} />
        }
        return null;
      case AppState.CANCELLED:
        return <CancellationConfirmed onBookAnother={handleBookAnother} />;
      case AppState.FAQ:
        return <FAQ onBack={handleGoBack} />;
      case AppState.CREATE_PROFILE:
        return <CreateProfile onBack={handleGoBack} onCreate={handleCreateProfile} />;
      case AppState.PROFILE:
        if (currentUser) {
            return <Profile user={currentUser} bookings={allBookings} favoriteRoutes={favoriteRoutes} onBack={handleGoBack} onViewFavorite={handleViewFavorite} onRemoveFavorite={handleRemoveFavorite} onDeleteProfile={handleDeleteProfileRequest} />;
        }
        return <CreateProfile onBack={handleGoBack} onCreate={handleCreateProfile} />;
      default:
        return <SearchForm onSearch={handleSearch} onFindBookingClick={handleGoToFindBooking} onFAQClick={handleGoToFAQ} favoriteRoutes={favoriteRoutes} onRemoveFavorite={handleRemoveFavorite} initialSearch={initialSearch} onInitialSearchApplied={handleInitialSearchApplied} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header onProfileClick={handleGoToProfile} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 min-h-[60vh] flex flex-col">
          {renderContent()}
        </div>
      </main>
      {ticketToPrint && <PrintTicket booking={ticketToPrint} onClose={handleClosePrint} />}
      {tripDetailsToShow && (
        <TripDetailsModal
            trip={tripDetailsToShow}
            onClose={handleCloseTripDetailsModal}
            onProceed={handleProceedFromDetails}
        />
      )}
      <DeleteProfileModal isOpen={isDeleteModalOpen} onClose={handleCloseDeleteModal} onConfirm={handleConfirmProfileDeletion} />
    </div>
  );
};

export default App;