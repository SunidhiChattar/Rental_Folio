import { useState, useEffect } from "react";

export default function AuthModal({ isOpen, onClose, onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    license: "",
    dob: "",
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      name: isSignUp ? formData.name : formData.email.split("@")[0],
      email: formData.email,
    });
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="bg-white dark:bg-[#1c1c1e] w-full max-w-md rounded-3xl shadow-2xl p-5 sm:p-6 relative animate-in fade-in zoom-in-95 duration-200 transition-colors">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors bg-gray-100 dark:bg-white/10 sm:bg-transparent p-2 rounded-full"
          >
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>

          <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 pr-8 transition-colors">
            {isSignUp ? "Create Account" : "Sign In"}
          </h2>
          <p className="text-xs sm:text-sm text-[#86868b] dark:text-[#a1a1a6] mb-4 transition-colors">
            {isSignUp ? "Join AeroMotors for exclusive rentals." : "Access your AeroMotors account."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Full Name</label>
                  <input required type="text" name="name" onChange={handleChange} className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="John Doe" />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="w-full sm:w-1/2">
                    <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Driver's License</label>
                    <input required type="text" name="license" onChange={handleChange} className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="DL-12345" />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Date of Birth</label>
                    <input required type="date" name="dob" onChange={handleChange} className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Email Address</label>
              <input required type="email" name="email" onChange={handleChange} className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-[#555557] dark:text-[#a1a1a6] uppercase tracking-wider mb-1 transition-colors">Password</label>
              <input required type="password" name="password" onChange={handleChange} className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1d1d1f] dark:focus:ring-white transition-all" placeholder="••••••••" />
            </div>

            <button type="submit" className="w-full bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black rounded-full py-3 text-sm font-semibold tracking-wide hover:bg-black dark:hover:bg-white transition-colors mt-4">
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <div className="mt-4 text-center pb-1">
            <p className="text-xs sm:text-sm text-[#86868b] dark:text-[#a1a1a6] transition-colors">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="text-[#1d1d1f] dark:text-white font-semibold hover:underline transition-colors">
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
