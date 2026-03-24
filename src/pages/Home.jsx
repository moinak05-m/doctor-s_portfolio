import React from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, Heart, ShieldCheck, Sparkles, Trash2, Baby, ArrowRight, Star } from 'lucide-react';
import drPhoto from '../assets/my-photo.jpg.jpeg';
import { Testimonials } from '../components/Testimonials';


export const Home = ({ onBooking, onServices, testimonials = [], setTestimonials }) => {

  // Compute live average rating from all testimonials
  const avgRating = testimonials.length > 0
    ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
    : '5.0';
  const totalCount = `${500 + Math.max(0, testimonials.length - 3)}+`;

  const stats = [
    { title: "500+", label: "Total Patients", icon: <Users size={22} /> },
    { title: "2+", label: "Years Care", icon: <Activity size={22} /> },
    { title: "24/7", label: "Assistance", icon: <ShieldCheck size={22} /> },
    { title: "100%", label: "Satisfaction", icon: <Heart size={22} /> },
  ];

  const services = [
    { title: "Teeth Cleaning", icon: <Sparkles size={22} />, desc: "Professional scaling and polishing for hygiene." },
    { title: "Root Canal (RCT)", icon: <Activity size={22} />, desc: "Expert clinical saving of natural teeth with micro-precision RCT." },
    { title: "Tooth Extraction", icon: <Trash2 size={22} />, desc: "Safe, painless removal of damaged or loose teeth with expert care." },
    { title: "Pediatric Care", icon: <Baby size={22} />, desc: "Specialized, gentle dental care designed specifically for children." },
  ];

  return (
    <div className="home-page overflow-hidden">

      {/* ── HERO SECTION ── */}
      <section className="hero-section">
        <div className="container">
          <div className="grid hero-grid items-center">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-left"
            >
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Premium Dental Excellence
              </div>

              <h1 className="heading-hero">
                Advanced Care <br />
                for your <span className="text-primary italic">Family</span>
              </h1>

              <p className="hero-desc">
                Redefining clinical precision and patient comfort. Join over 500+ satisfied patients who trust Dr. Souptik Pal for comprehensive oral healthcare.
              </p>

              <div className="hero-trust">
                <div className="hero-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill={i < Math.round(parseFloat(avgRating)) ? "currentColor" : "none"} />
                  ))}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold">{avgRating}/5 Rating</span>
                  <span className="text-text-muted">|</span>
                  <span className="text-text-muted">{totalCount} Happy Patients</span>
                </div>
              </div>

              <div className="hero-actions">
                <button
                  onClick={onBooking}
                  className="btn-primary flex items-center gap-3 shadow-lg shadow-primary/20"
                >
                  Book Appointment
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={onServices}
                  className="btn-outline-hero"
                >
                  Explore Services
                </button>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="hero-image-col"
            >
              <div className="hero-image-bg" />

              <div className="hero-image-wrap">
                <img
                  src={drPhoto}
                  alt="Dr. Souptik Pal"
                  className="hero-photo"
                />

                {/* Floating status card */}
                <div className="hero-float-card">
                  <span className="hero-float-dot" />
                  <div>
                    <div className="hero-float-title">Available Today</div>
                    <div className="hero-float-sub">Midnapore Clinic</div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* ── STATS STRIP ── */}
        <div className="container">
          <div className="stats-strip">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="stat-item"
              >
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div>
                  <div className="stat-num">{stat.title}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section-padding bg-bg-soft">
        <div className="container">

          <div className="text-center mb-12 md:mb-20">
            <span className="section-eyebrow">Medical Specialties</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6">Our Services</h2>
            <p className="text-text-muted max-w-2xl mx-auto italic text-sm md:text-base">
              Providing clinical excellence through specialized dental treatments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="card-premium service-card"
              >
                <div className="service-icon-wrap">{s.icon}</div>
                <h4 className="text-lg md:text-xl mb-3">{s.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <Testimonials testimonials={testimonials} setTestimonials={setTestimonials} />

    </div>
  );
};
