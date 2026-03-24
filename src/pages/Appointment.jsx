import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export const Appointment = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    message: ''
  });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
      console.warn("Web3Forms Access Key is missing or invalid. Please check your .env.local file.");
      // Fallback for development if key is missing
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 1000);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Appointment Request from ${formData.name}`,
          from_name: formData.name,
          ...formData
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.message || "Failed to submit. Please try again later.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="appointment-page pt-28 md:pt-32 pb-16 md:pb-20 bg-bg-soft min-h-screen">
      <div className="container max-w-4xl px-4">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary font-bold tracking-widest uppercase mb-3 block text-xs md:text-sm">Schedule Now</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6">Book an Appointment</h2>
          <p className="text-sm md:text-lg text-text-muted">Take the first step towards a healthier, brighter smile.</p>
        </div>

        <div className="bg-white rounded-3xl md:rounded-[40px] shadow-2xl p-6 md:p-8 lg:p-12 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8"
              >
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-semibold text-sm">Full Name *</label>
                  <input 
                    required 
                    id="name" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all" 
                    placeholder="Enter your name" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="font-semibold text-sm">Phone Number *</label>
                  <input 
                    required 
                    id="phone" 
                    type="tel" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all" 
                    placeholder="+91 XXXXX XXXXX" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-semibold text-sm">Email Address</label>
                  <input 
                    id="email" 
                    type="email" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all" 
                    placeholder="example@mail.com" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="date" className="font-semibold text-sm">Preferred Date *</label>
                  <input 
                    required 
                    id="date" 
                    type="date" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="time" className="font-semibold text-sm">Preferred Time</label>
                  <select 
                    id="time" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all"
                  >
                    <option>Morning (10 AM - 1 PM)</option>
                    <option>Afternoon (2 PM - 5 PM)</option>
                    <option>Evening (6 PM - 9 PM)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="message" className="font-semibold text-sm">Reason for Visit</label>
                  <textarea 
                    id="message" 
                    onChange={handleChange}
                    className="p-4 bg-bg-soft rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all h-32 resize-none" 
                    placeholder="Briefly describe your concern..."
                  ></textarea>
                </div>
                <div className="md:col-span-2 mt-4 text-center">
                  {error && <div className="text-red-500 mb-4">{error}</div>}
                   <button 
                    type="submit" 
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-3 py-4 md:py-5 text-base md:text-lg disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    <Send size={20} className={loading ? "animate-pulse" : ""} /> 
                    {loading ? "Sending Request..." : "Submit Booking Request"}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="confirmation"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle size={60} />
                </div>
                <h3 className="text-3xl mb-4">Request Sent Successfully!</h3>
                <p className="text-lg text-text-muted mb-10">
                  Thank you for choosing Dr. Souptik Pal's Dental Care. Our team will contact you shortly to confirm your slot.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary px-10"
                >
                  Back to Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
