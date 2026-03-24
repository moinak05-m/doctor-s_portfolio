import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, User, Send, X } from 'lucide-react';


export const Testimonials = ({ testimonials = [], setTestimonials = () => {} }) => {
  const [showForm, setShowForm] = useState(false);
  const [newFeedback, setNewFeedback] = useState({ name: '', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const feedback = {
      ...newFeedback,
      id: Date.now(),
      date: "Just now"
    };
    setTestimonials([feedback, ...testimonials]);
    setSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setNewFeedback({ name: '', rating: 5, comment: '' });
    }, 2000);
  };

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full -ml-32 -mb-32 blur-3xl" />

      <div className="container relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Patient Stories</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl">Patient Feedback</h2>
            <p className="text-text-muted mt-3 italic text-sm md:text-base">
              Don't just take our word for it—hear from the thousands of happy patients we've treated.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center gap-2 shrink-0 text-sm"
          >
            <MessageSquare size={16} />
            Give Feedback
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          <AnimatePresence>
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card-premium feedback-card"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} strokeWidth={2} />
                    ))}
                  </div>
                  <span className="text-xs text-text-muted font-medium bg-bg-soft px-2 py-1 rounded-full">{t.date}</span>
                </div>
                <p className="text-text-main font-medium italic mb-6">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-soft flex items-center justify-center text-primary">
                    <User size={20} />
                  </div>
                  <div className="text-sm font-bold text-secondary">{t.name}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* FEEDBACK MODAL */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(false)}
              className="absolute inset-0 bg-secondary/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 border border-white/20 mx-auto overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setShowForm(false)}
                className="absolute top-6 right-6 text-text-muted hover:text-secondary transition-colors"
              >
                <X size={24} />
              </button>

              {!submitted ? (
                <>
                  <h3 className="text-2xl mb-2">Share Your Experience</h3>
                  <p className="text-text-muted text-sm mb-8">Your feedback helps us provide better care for everyone.</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-2">Your Name</label>
                      <input 
                        required
                        type="text" 
                        value={newFeedback.name}
                        onChange={(e) => setNewFeedback({...newFeedback, name: e.target.value})}
                        placeholder="e.g. Rahul Gupta"
                        className="feedback-input"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-secondary mb-2">Rating</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewFeedback({...newFeedback, rating: star})}
                            className={`p-1 transition-transform hover:scale-110 ${newFeedback.rating >= star ? 'text-amber-500' : 'text-slate-300'}`}
                          >
                            <Star size={28} fill={newFeedback.rating >= star ? 'currentColor' : 'none'} strokeWidth={2} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-secondary mb-2">Your Feedback</label>
                      <textarea 
                        required
                        rows="4"
                        value={newFeedback.comment}
                        onChange={(e) => setNewFeedback({...newFeedback, comment: e.target.value})}
                        placeholder="Tell us about your experience..."
                        className="feedback-input resize-none"
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-lg">
                      Submit Feedback
                      <Send size={18} />
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                    <Send size={40} />
                  </div>
                  <h3 className="text-2xl mb-2">Thank You!</h3>
                  <p className="text-text-muted">Your feedback has been submitted successfully.</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
