import React from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = ({ activePage, onNavChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    onNavChange(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl py-3 shadow-lg shadow-primary/5 border-b border-primary/5' : 'bg-transparent py-5'}`}>
      <div className="container flex justify-between items-center">
        {/* Logo Left */}
        <div
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => handleNavClick('home')}
        >


          {/* Name — shown on sm+ */}
          <div className="hidden sm:block">
            <h1
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-lg md:text-xl font-bold text-secondary leading-none"
            >
              Dr. Souptik Pal
            </h1>
            <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mt-0.5">
              Dental Excellence
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="desktop-only flex items-center gap-6">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-semibold tracking-wide transition-all duration-300 relative py-2 ${activePage === link.id ? 'text-primary' : 'text-secondary hover:text-primary'}`}
              >
                {link.label}
                {activePage === link.id && (
                  <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleNavClick('appointment')}
            className="btn-primary px-6 py-3 shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all text-sm"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-only w-10 h-10 flex items-center justify-center rounded-xl bg-bg-soft text-secondary border border-slate-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl overflow-hidden border-t border-slate-100"
          >
            <div className="container py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-lg font-bold text-left py-1 transition-colors ${activePage === link.id ? 'text-primary' : 'text-slate-800 hover:text-primary'}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('appointment')}
                className="btn-primary w-full py-4 text-base mt-2"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
