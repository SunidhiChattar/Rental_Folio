import { useEffect, useState } from "react";

function Hero() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const newOpacity = Math.max(1 - scrollPos / 600, 0);
      setOpacity(newOpacity);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#fbfbfd] dark:bg-black transition-colors duration-300">
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 z-0 h-full w-full"
        style={{ opacity: opacity }}
      >
        <img
          src="/hero-car-light.png"
          alt="Luxury Car Light"
          className="w-full h-full object-cover opacity-90 scale-105 dark:hidden block"
        />
        <img
          src="/hero-car.png"
          alt="Luxury Car Dark"
          className="w-full h-full object-cover opacity-90 scale-105 dark:block hidden"
        />
        {/* Minimal gradient overlay for text legibility */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#fbfbfd] dark:from-black to-transparent transition-colors duration-300"></div>
        <div className="absolute inset-0 bg-white/20 dark:bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-32">
        <h1 className="text-5xl md:text-8xl font-semibold tracking-tighter text-[#1d1d1f] dark:text-[#f5f5f7] drop-shadow-sm mb-4 transition-colors">
          Uncompromised.
        </h1>
        <p className="text-xl md:text-2xl text-[#86868b] dark:text-[#a1a1a6] font-normal tracking-wide max-w-2xl transition-colors">
          The future of mobility is here. Rent exceptional vehicles.
        </p>
        <div className="mt-12 flex gap-6">
          <button className="px-8 py-3 bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black text-sm font-semibold tracking-wider rounded-full hover:scale-105 transition-transform duration-300 shadow-md">
            Explore Models
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;