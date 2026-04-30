import { useState, useEffect } from "react";

function Navbar({ user, onLoginClick, onLogout, onOpenHistory, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-black/70 backdrop-blur-lg border-b border-black/5 dark:border-white/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter">
          AERO<span className="text-[#86868b]">MOTORS</span>
        </div>
        <div className="hidden md:flex space-x-8 text-xs font-semibold tracking-widest uppercase text-[#86868b] dark:text-[#a1a1a6]">
          <a href="#models" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Models</a>
          <a href="#experience" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Experience</a>
          <a href="#support" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Support</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onToggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            {theme === 'light' ? (
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5 text-[#1d1d1f]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"></path>
              </svg>
            ) : (
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"></path>
              </svg>
            )}
          </button>
          
          {user ? (
            <>
              <span className="text-sm font-medium hidden sm:block text-[#555557] dark:text-[#a1a1a6]">Hi, {user.name}</span>
              <button 
                onClick={onLogout}
                className="text-xs font-semibold tracking-widest uppercase bg-transparent text-[#1d1d1f] dark:text-[#f5f5f7] border border-[#1d1d1f]/20 dark:border-white/20 px-5 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                Logout
              </button>
              <button 
                onClick={onOpenHistory} 
                className="text-xs font-semibold tracking-widest uppercase bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black px-5 py-2 rounded-full hover:bg-[#333336] dark:hover:bg-white transition-colors"
              >
                Bookings
              </button>
            </>
          ) : (
            <button 
              onClick={onLoginClick}
              className="text-xs font-semibold tracking-widest uppercase bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black px-5 py-2 rounded-full hover:bg-[#333336] dark:hover:bg-white transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;