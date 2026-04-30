import { useEffect, useState } from "react";

export default function BookingHistory({ isOpen, onClose, bookings, onUpdateBookingStatus }) {
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setErrorMsg("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const pendingBookings = bookings.filter(b => b.status === "Pending");
    
    if (pendingBookings.length > 0) {
      const timers = pendingBookings.map(booking => {
        return setTimeout(() => {
          onUpdateBookingStatus(booking.id, "Cancelled");
        }, 60000); // 1 minute
      });

      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [bookings, onUpdateBookingStatus]);

  if (!isOpen) return null;

  const formatAMPM = (time24) => {
    if(!time24) return "";
    const [h, m] = time24.split(":");
    const hr = parseInt(h, 10);
    const ampm = hr >= 12 ? 'PM' : 'AM';
    const hr12 = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
    return `${hr12}:${m} ${ampm}`;
  };

  const handleCancelClick = (booking) => {
    const pickupTime = new Date(`${booking.dates.start}T${booking.dates.startTime}`);
    const now = new Date();
    const diffInMs = pickupTime.getTime() - now.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 6) {
      setErrorMsg("sorry the booking cannot be cacled, only 6 hour before can be cancelled");
      setTimeout(() => setErrorMsg(""), 5000);
      return;
    }

    onUpdateBookingStatus(booking.id, "Pending");
  };

  const getStatusBadge = (booking) => {
    const status = booking.status || "Confirmed";
    
    // Check if trip is completed (Confirmed but return time passed)
    if (status === "Confirmed") {
      const returnTime = new Date(`${booking.dates.end}T${booking.dates.endTime}`);
      if (new Date() > returnTime) {
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
            Trip Completed
          </span>
        );
      }
    }

    switch (status) {
      case "Confirmed":
        return (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
            Confirmed
          </span>
        );
      case "Pending":
        return (
          <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors animate-pulse">
            Cancellation Pending
          </span>
        );
      case "Cancelled":
        return (
          <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
            {status}
          </span>
        );
    }
  };

  const isTripPassable = (booking) => {
    const status = booking.status || "Confirmed";
    if (status !== "Confirmed") return false;
    const returnTime = new Date(`${booking.dates.end}T${booking.dates.endTime}`);
    return new Date() > returnTime;
  };

  return (
    <div className="fixed inset-0 z-[90] bg-[#fbfbfd] dark:bg-black overflow-y-auto animate-in slide-in-from-bottom-8 duration-300 transition-colors">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
            My Bookings.
          </h2>
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-gray-200 dark:hover:bg-white/10 px-4 py-2 rounded-full transition-colors"
          >
            <span>Close</span>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-2xl text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-300">
            {errorMsg}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#1c1c1e] rounded-3xl shadow-sm border border-black/5 dark:border-white/10 transition-colors">
            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-12 h-12 mx-auto text-[#86868b] dark:text-[#a1a1a6] mb-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"></path></svg>
            <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2 transition-colors">No active bookings</h3>
            <p className="text-[#86868b] dark:text-[#a1a1a6] transition-colors">When you reserve a vehicle, it will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking) => (
              <div key={booking.id} className={`bg-white dark:bg-[#1c1c1e] rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8 shadow-sm border border-black/5 dark:border-white/10 hover:shadow-md transition-all ${booking.status === 'Cancelled' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                <img 
                  src={document.documentElement.classList.contains('dark') ? booking.vehicle.imageDark || booking.vehicle.image : booking.vehicle.imageLight || booking.vehicle.image} 
                  alt={booking.vehicle.name} 
                  className="w-full md:w-48 h-32 object-cover rounded-2xl bg-[#fbfbfd] dark:bg-black transition-colors"
                />
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">{booking.vehicle.name}</h3>
                      <p className="text-sm font-medium text-[#86868b] dark:text-[#a1a1a6] tracking-widest uppercase mt-1 transition-colors">Reservation #{booking.id.toUpperCase()}</p>
                    </div>
                    {getStatusBadge(booking)}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-6 items-end">
                    <div className="grid grid-cols-2 gap-4 flex-1 w-full">
                      <div className="bg-[#f5f5f7] dark:bg-[#2c2c2e] p-3 rounded-xl border border-black/5 dark:border-white/5 transition-colors">
                        <p className="text-[10px] font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-widest mb-1 transition-colors">Pickup</p>
                        <p className="text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">{new Date(booking.dates.start).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                        <p className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-0.5 transition-colors">{formatAMPM(booking.dates.startTime)}</p>
                      </div>
                      <div className="bg-[#f5f5f7] dark:bg-[#2c2c2e] p-3 rounded-xl border border-black/5 dark:border-white/5 transition-colors">
                        <p className="text-[10px] font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-widest mb-1 transition-colors">Return</p>
                        <p className="text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">{new Date(booking.dates.end).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                        <p className="text-xs text-[#86868b] dark:text-[#a1a1a6] mt-0.5 transition-colors">{formatAMPM(booking.dates.endTime)}</p>
                      </div>
                    </div>
                    
                    {booking.status === "Confirmed" && !isTripPassable(booking) && (
                      <button 
                        onClick={() => handleCancelClick(booking)}
                        className="text-xs font-bold text-red-500 hover:text-red-600 dark:text-red-400/80 dark:hover:text-red-400 uppercase tracking-widest px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all"
                      >
                        Cancel Ride
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
