import Reveal from "./Reveal";

function Support() {
  return (
    <section id="support" className="py-32 bg-[#fbfbfd] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter mb-4 transition-colors">
              Always here for you.
            </h2>
            <p className="text-[#86868b] dark:text-[#a1a1a6] text-lg md:text-xl font-normal transition-colors max-w-2xl mx-auto">
              Whether you need roadside assistance or have a question about your reservation, our concierge team is available 24/7.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3 flex flex-col gap-8">
            <Reveal>
              <div className="p-8 rounded-3xl bg-[#f5f5f7] dark:bg-[#1c1c1e] border-transparent shadow-sm hover:shadow-md transition-all duration-500">
                <div className="w-10 h-10 mb-4 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z"></path></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 transition-colors">Call Us</h3>
                <p className="text-[#555557] dark:text-[#a1a1a6] text-sm mb-4 transition-colors">For immediate roadside assistance or luxury concierge requests.</p>
                <a href="tel:+18005550199" className="text-sm font-semibold hover:underline">+1 (800) 555-0199</a>
              </div>
            </Reveal>

            <Reveal>
              <div className="p-8 rounded-3xl bg-[#f5f5f7] dark:bg-[#1c1c1e] border-transparent shadow-sm hover:shadow-md transition-all duration-500">
                <div className="w-10 h-10 mb-4 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"></path></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 transition-colors">Email Us</h3>
                <p className="text-[#555557] dark:text-[#a1a1a6] text-sm mb-4 transition-colors">For general queries, business partnerships, or special requests.</p>
                <a href="mailto:concierge@aeromotors.com" className="text-sm font-semibold hover:underline">concierge@aeromotors.com</a>
              </div>
            </Reveal>
          </div>

          <div className="w-full lg:w-2/3">
            <Reveal>
              <form className="bg-white dark:bg-[#1c1c1e] p-8 md:p-12 rounded-[2rem] shadow-sm border border-black/5 dark:border-white/10 transition-all duration-500">
                <h3 className="text-2xl font-semibold mb-6 transition-colors">Send an Enquiry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-2 transition-colors">Name</label>
                    <input type="text" className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-2 transition-colors">Email</label>
                    <input type="email" className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="mb-8">
                  <label className="block text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-2 transition-colors">Message</label>
                  <textarea rows="4" className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all resize-none" placeholder="How can we assist you?"></textarea>
                </div>
                <button type="button" onClick={(e) => { e.preventDefault(); alert("Thanks for your enquiry. We'll be in touch shortly."); }} className="px-8 py-3 bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black text-sm font-semibold rounded-full hover:bg-black dark:hover:bg-white transition-colors shadow-sm cursor-pointer w-full md:w-auto">
                  Submit Enquiry
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;
