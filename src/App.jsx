import { useState, useEffect } from "react";
import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import AuthModal from "./components/AuthModal";
import BookingModal from "./components/BookingModal";
import BookingHistory from "./components/BookingHistory";
import Support from "./components/Support";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aero_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('aero_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('aero_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aero_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aero_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleRentClick = (vehicle) => {
    if (!user) {
      setIsAuthOpen(true);
    } else {
      setSelectedVehicle(vehicle);
      setIsBookingOpen(true);
    }
  };

  const handleConfirmBooking = (bookingData) => {
    const newBooking = { ...bookingData, userEmail: user.email, status: "Confirmed" };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleUpdateBookingStatus = (bookingId, newStatus) => {
    setBookings((prev) => 
      prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b)
    );
  };

  return (
    <div className="bg-[#fbfbfd] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] min-h-screen transition-colors duration-300">
      <Navbar 
        user={user} 
        onLoginClick={() => setIsAuthOpen(true)} 
        onLogout={() => setUser(null)} 
        onOpenHistory={() => setIsHistoryOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      
      <Hero />
      <Projects onRent={handleRentClick} />
      <About />
      <Support />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLogin={(userData) => setUser(userData)} 
      />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        vehicle={selectedVehicle}
        userName={user?.name}
        onConfirm={handleConfirmBooking}
      />

      <BookingHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        bookings={user ? bookings.filter(b => b.userEmail === user.email) : []}
        onUpdateBookingStatus={handleUpdateBookingStatus}
      />
    </div>
  );
}

export default App;