import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';

import chamber1 from '../assets/chember1.jpeg';
import chamber2 from '../assets/chember2.jpeg';
import chamber3 from '../assets/chember3.jpeg';
import chamber4 from '../assets/chember4.jpeg';

const photos = [
  { id: 1, src: chamber1, caption: "Reception & Waiting Area" },
  { id: 2, src: chamber2, caption: "Treatment Room" },
  { id: 3, src: chamber3, caption: "Dental Chair & Equipment" },
  { id: 4, src: chamber4, caption: "Consultation Desk" },
];

export const ChamberGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i - 1 + photos.length) % photos.length);
  const next = () => setLightboxIndex((i) => (i + 1) % photos.length);

  React.useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const currentPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section className="section-padding bg-bg-soft relative overflow-hidden">
      <div className="container px-4">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="section-eyebrow">Our Clinic</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-5">
            Inside Our <span className="text-primary">Chamber</span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-text-muted">
            <Camera size={15} />
            <p className="text-sm md:text-base italic">
              A clean, modern, and comfortable environment for every patient.
            </p>
          </div>
        </motion.div>

        {/* 
          Responsive bento grid:
          - Mobile (< 640px): 2 equal columns, all items span 1
          - Tablet/Laptop (≥ 640px): 3 columns, item 0 and 3 span 2 cols (bento look)
        */}
        <div className="chamber-gallery-grid">
          {photos.map((photo, i) => {
            const isBentoWide = i === 0 || i === 3;
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => openLightbox(i)}
                className={`chamber-gallery-item ${isBentoWide ? 'bento-wide' : ''} relative overflow-hidden rounded-2xl cursor-pointer group`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Caption overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold text-sm drop-shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {photo.caption}
                  </p>
                </div>
                {/* Always-visible subtle caption on mobile */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent py-3 px-4 sm:hidden">
                  <p className="text-white text-xs font-semibold">{photo.caption}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Inline CSS for the gallery grid since we need CSS grid span logic */}
        <style>{`
          .chamber-gallery-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .chamber-gallery-item {
            aspect-ratio: 4 / 3;
          }

          /* Tablet and up: bento layout */
          @media (min-width: 640px) {
            .chamber-gallery-grid {
              grid-template-columns: repeat(3, 1fr);
              gap: 14px;
            }

            .chamber-gallery-item.bento-wide {
              grid-column: span 2;
              aspect-ratio: 16 / 9;
            }

            .chamber-gallery-item:not(.bento-wide) {
              aspect-ratio: 4 / 3;
            }
          }

          @media (min-width: 1024px) {
            .chamber-gallery-grid {
              gap: 16px;
            }
          }
        `}</style>

      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-sm p-3 md:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="w-full" style={{ aspectRatio: '16/10' }}>
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.caption}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Caption bar */}
              <div className="px-4 md:px-6 py-3 md:py-4 bg-slate-900 flex items-center gap-3">
                <p className="text-white font-semibold text-xs md:text-sm flex-1 truncate">
                  {currentPhoto.caption}
                </p>
                <span className="text-slate-400 text-xs shrink-0">
                  {lightboxIndex + 1} / {photos.length}
                </span>
              </div>

              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-2 right-2 md:top-3 md:right-3 w-9 h-9 bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/90 transition"
              >
                <X size={17} />
              </button>

              {/* Prev */}
              <button
                onClick={prev}
                className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/90 transition"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Next */}
              <button
                onClick={next}
                className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/90 transition"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
