import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Award, BookOpen, Microscope } from 'lucide-react';
import drPhoto from '../assets/my-photo.jpg.jpeg';

export const About = () => {
  return (
    <div className="about-page pt-28 md:pt-32 pb-16 md:pb-24">
      {/* Premium Header */}
      <div className="bg-bg-soft py-12 md:py-20 mb-12 md:mb-20 border-b border-slate-100">
        <div className="container text-center px-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Medical Profile</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl">Dr. Souptik Pal</h2>
          <p className="text-base md:text-xl text-text-muted max-w-2xl mx-auto mt-4 md:mt-6 italic px-2">
            "Professionalism and patient trust are the cornerstones of our clinical practice."
          </p>
        </div>
      </div>

      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative group w-full max-w-sm mx-auto">
              <img
                src={drPhoto}
                alt="Dr. Souptik Pal"
                className="img-premium w-full"
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
              <div className="absolute -bottom-5 -right-4 md:-bottom-6 md:-right-6 bg-primary p-4 md:p-6 rounded-2xl shadow-xl text-white">
                <p className="text-2xl md:text-3xl font-black">10+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest">Years of Excellence</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6 md:space-y-8 mt-6 lg:mt-0">
            <h3 className="text-2xl sm:text-3xl md:text-4xl">
              Distinguished Academic <br />
              <span className="text-primary">&amp; Clinical Record</span>
            </h3>
            <div className="text-base md:text-lg text-text-muted leading-relaxed space-y-4 md:space-y-6">
              <p>
                Dr. Souptik Pal earned his Bachelor of Dental Surgery (BDS) from the West Bengal University of Health Sciences (WBUHS), Calcutta. His journey is defined by a relentless pursuit of clinical perfection and modern dental advancements.
              </p>
              <p>
                He specializes in high-precision treatments, from micro-endodontics to advanced restorative surgery, ensuring every procedure meets the highest medical standards.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 pt-4 md:pt-8">
                <div className="card-premium p-4 md:p-6 flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-soft text-primary rounded-xl flex items-center justify-center shrink-0">
                    <BookOpen size={20} />
                  </div>
                  <span className="font-bold text-slate-800 text-sm md:text-base">BDS (WBUHS)</span>
                </div>
                <div className="card-premium p-4 md:p-6 flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-soft text-primary rounded-xl flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <span className="font-bold text-slate-800 text-sm md:text-base">ISO Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
