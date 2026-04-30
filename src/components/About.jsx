import Reveal from "./Reveal";

function About() {
  return (
    <section id="experience" className="py-32 bg-[#f5f5f7] dark:bg-[#111111] text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter mb-8 transition-colors">
            The Aero Experience.
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-xl md:text-3xl font-normal text-[#86868b] dark:text-[#a1a1a6] leading-relaxed mb-16 px-4 md:px-12 transition-colors">
            Every vehicle in our fleet is chosen to deliver a masterpiece of engineering, 
            crafted for those who demand the <span className="text-[#1d1d1f] dark:text-[#f5f5f7] font-semibold transition-colors">absolute best</span>. 
            Seamless booking. Concierge delivery. A drive you will never forget.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mt-20">
          <Reveal>
            <div className="p-8 border border-black/5 dark:border-white/10 rounded-3xl bg-white dark:bg-[#1c1c1e] shadow-sm hover:shadow-md transition-all duration-500">
              <div className="w-12 h-12 mb-6 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 transition-colors">Instant Booking</h3>
              <p className="text-[#555557] dark:text-[#a1a1a6] font-normal leading-relaxed transition-colors">Skip the paperwork. Reserve your vehicle in under 60 seconds with our streamlined app.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="p-8 border border-black/5 dark:border-white/10 rounded-3xl bg-white dark:bg-[#1c1c1e] shadow-sm hover:shadow-md transition-all duration-500">
              <div className="w-12 h-12 mb-6 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"></path></svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 transition-colors">Concierge Delivery</h3>
              <p className="text-[#555557] dark:text-[#a1a1a6] font-normal leading-relaxed transition-colors">We will deliver your chosen vehicle directly to your doorstep, fully detailed and ready to drive.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="p-8 border border-black/5 dark:border-white/10 rounded-3xl bg-white dark:bg-[#1c1c1e] shadow-sm hover:shadow-md transition-all duration-500">
              <div className="w-12 h-12 mb-6 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"></path></svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 transition-colors">Elite Coverage</h3>
              <p className="text-[#555557] dark:text-[#a1a1a6] font-normal leading-relaxed transition-colors">Drive with total peace of mind. Premium insurance and 24/7 roadside assistance included.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;