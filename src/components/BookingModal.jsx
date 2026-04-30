import { useState, useEffect } from "react";

export default function BookingModal({ isOpen, onClose, vehicle, userName, onConfirm }) {
  const [dates, setDates] = useState({ start: "", startTime: "10:00", end: "", endTime: "16:00" });
  const [confirmed, setConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const todayDate = new Date().toISOString().split("T")[0];
      setDates({ start: todayDate, startTime: "10:00", end: todayDate, endTime: "16:00" });
    } else {
      document.body.style.overflow = "unset";
      setErrorMsg("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !vehicle) return null;

  const today = new Date().toISOString().split("T")[0];

  const getLocalDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const generateTimeOptions = () => {
    const opts = [];
    for(let i=0; i<24; i++) {
      const hour24 = i < 10 ? `0${i}` : `${i}`;
      const ampm = i < 12 ? 'AM' : 'PM';
      const hour12 = i === 0 ? 12 : i > 12 ? i - 12 : i;
      opts.push({ value: `${hour24}:00`, label: `${hour12}:00 ${ampm}` });
      opts.push({ value: `${hour24}:30`, label: `${hour12}:30 ${ampm}` });
    }
    return opts;
  };
  const timeOptions = generateTimeOptions();

  const handleStartChange = (field, value) => {
    setDates(prev => {
      const newState = { ...prev, [field]: value };
      if (newState.start && newState.startTime) {
        const pickUp = new Date(`${newState.start}T${newState.startTime}`);
        const minReturn = new Date(pickUp.getTime() + 6 * 60 * 60 * 1000); // exactly 6 hours later
        
        let currentReturn = null;
        if (newState.end && newState.endTime) {
          currentReturn = new Date(`${newState.end}T${newState.endTime}`);
        }
        
        // Auto bump end date and time if it's before the 6 hour minimum
        if (!currentReturn || currentReturn < minReturn) {
          newState.end = getLocalDateString(minReturn);
          const hh = String(minReturn.getHours()).padStart(2, '0');
          const mm = minReturn.getMinutes() >= 30 ? '30' : '00';
          newState.endTime = `${hh}:${mm}`;
        }
      }
      return newState;
    });
    setErrorMsg("");
  };

  const availableReturnTimes = (!dates.start || !dates.end) 
    ? timeOptions 
    : timeOptions.filter(opt => {
        const pDate = new Date(`${dates.start}T${dates.startTime}`);
        const rDate = new Date(`${dates.end}T${opt.value}`);
        return rDate.getTime() >= pDate.getTime() + (6 * 60 * 60 * 1000);
      });

  const getMinReturnDate = () => {
    if (!dates.start) return today;
    return dates.start;
  };

  const formatAMPM = (time24) => {
    if(!time24) return "";
    return timeOptions.find(t => t.value === time24)?.label || time24;
  };

  const handleBook = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const pickUpDate = new Date(`${dates.start}T${dates.startTime}`);
    const dropOffDate = new Date(`${dates.end}T${dates.endTime}`);
    
    if (dropOffDate.getTime() < pickUpDate.getTime() + (6 * 60 * 60 * 1000)) {
      setErrorMsg("Return must be at least 6 hours after pickup.");
      return;
    }

    setConfirmed(true);
    
    if (onConfirm) {
      onConfirm({
        id: Math.random().toString(36).substr(2, 9),
        vehicle,
        dates,
        bookedAt: new Date().toISOString()
      });
    }

    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="bg-white dark:bg-[#1c1c1e] w-full max-w-[550px] rounded-3xl shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-200 transition-colors">
          {!confirmed && (
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors bg-gray-100 dark:bg-white/10 sm:bg-transparent p-2 rounded-full">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          )}

          {confirmed ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] mb-2 transition-colors">Booking Confirmed</h2>
              <p className="text-sm text-[#86868b] dark:text-[#a1a1a6] leading-relaxed max-w-sm mx-auto transition-colors">
                Thanks, {userName}. Your {vehicle.name} is reserved from <br />
                <span className="font-medium text-[#1d1d1f] dark:text-white transition-colors">{dates.start} at {formatAMPM(dates.startTime)}</span> <br /> to <br />
                <span className="font-medium text-[#1d1d1f] dark:text-white transition-colors">{dates.end} at {formatAMPM(dates.endTime)}</span>. <br />
                We will email you the pickup instructions.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 pr-8 transition-colors">Reserve Vehicle</h2>
              <p className="text-xs sm:text-sm text-[#86868b] dark:text-[#a1a1a6] mb-4 transition-colors">Select your dates and times for the {vehicle.name}.</p>

              <div className="flex gap-4 items-center mb-5 p-3 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-2xl transition-colors">
                <img src={vehicle.image} alt={vehicle.name} className="w-20 h-14 object-cover rounded-md" />
                <div>
                  <h3 className="font-semibold text-sm text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">{vehicle.name}</h3>
                  <p className="text-xs text-[#555557] dark:text-[#a1a1a6] transition-colors">{vehicle.price}</p>
                </div>
              </div>

              <form onSubmit={handleBook} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  
                  <div className="w-full sm:w-1/2 flex gap-2">
                    <div className="w-3/5">
                      <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Pickup Date</label>
                      <input required type="date" min={today} value={dates.start} onChange={(e) => handleStartChange('start', e.target.value)} className="w-full bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-2 sm:px-3 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" />
                    </div>
                    <div className="w-2/5">
                      <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Time</label>
                      <select required value={dates.startTime} onChange={(e) => handleStartChange('startTime', e.target.value)} className="w-full bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-1 sm:px-2 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all cursor-pointer">
                        {timeOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 flex gap-2">
                    <div className="w-3/5">
                      <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Return Date</label>
                      <input required type="date" min={getMinReturnDate()} value={dates.end} onChange={(e) => setDates({...dates, end: e.target.value})} className="w-full bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-2 sm:px-3 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" />
                    </div>
                    <div className="w-2/5">
                      <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Time</label>
                      <select required value={dates.endTime} onChange={(e) => setDates({...dates, endTime: e.target.value})} className="w-full bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-1 sm:px-2 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all cursor-pointer">
                        {availableReturnTimes.length === 0 ? <option value="">N/A</option> : null}
                        {availableReturnTimes.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                  </div>

                </div>

                {availableReturnTimes.length === 0 && dates.start === dates.end && (
                  <p className="text-red-500 font-medium text-xs text-center">Please select a return date on the next day.</p>
                )}
                {errorMsg && (
                  <p className="text-red-500 font-medium text-xs text-center">{errorMsg}</p>
                )}

                <button type="submit" disabled={availableReturnTimes.length === 0} className="w-full bg-[#1d1d1f] dark:bg-[#f5f5f7] disabled:bg-gray-400 dark:disabled:bg-gray-700 text-white dark:text-black rounded-full py-3 text-sm font-semibold tracking-wide hover:bg-black dark:hover:bg-white transition-colors mt-2">
                  Confirm Reservation
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
