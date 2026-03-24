import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Activity,
  Trash2,
  Stethoscope,
  Scissors,
  Smile,
  Baby,
  CloudRain,
  Wind,
  AlertCircle
} from 'lucide-react';

export const Services = () => {
  const allServices = [
    {
      title: "Teeth Cleaning (Scaling & Polishing)",
      icon: <Sparkles />,
      desc: "Removal of plaque and tartar to maintain healthy gums and a bright smile."
    },
    {
      title: "Painless Tooth Extraction",
      icon: <Trash2 />,
      desc: "Safe and gentle removal of damaged, decayed, or loose teeth with minimal discomfort."
    },
    {
      title: "Root Canal Treatment (RCT)",
      icon: <Activity />,
      desc: "Advanced procedure to save and restore badly decayed or infected teeth."
    },
    {
      title: "Dental Fillings",
      icon: <Stethoscope />,
      desc: "High-quality cavity treatment using modern restorative materials."
    },
    {
      title: "Diastema Closure",
      icon: <Scissors />,
      desc: "Aesthetic closing of gaps between teeth for a perfectly aligned smile."
    },
    {
      title: "Dentures & Artificial Teeth",
      icon: <Smile />,
      desc: "Both Removable (RPD, CD) and Fixed (FPD) options for missing teeth restoration."
    },
    {
      title: "Treatment for Bleeding Gums",
      icon: <CloudRain />,
      desc: "Effective clinical treatment for gingivitis and periodontal health."
    },
    {
      title: "Treatment for Bad Breath (Halitosis)",
      icon: <Wind />,
      desc: "Professional diagnosis and treatment to ensure long-lasting fresh breath."
    },
    {
      title: "Treatment for Oral Ulcers",
      icon: <AlertCircle />,
      desc: "Specialized care and medication for painful mouth ulcers and lesions."
    },
    {
      title: "Pediatric Dental Care",
      icon: <Baby />,
      desc: "Specialized, gentle dentistry designed specifically for children's oral health."
    },
  ];

  return (
    <div className="services-page pt-28 md:pt-32 pb-16 md:pb-24">

      {/* Header */}
      <div className="bg-bg-soft py-12 md:py-24 mb-12 md:mb-24 border-b border-slate-100">
        <div className="container text-center px-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">
            Our Treatments
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-slate-900 font-bold">
            Specialized Dental Care
          </h2>

          <p className="text-base md:text-xl text-text-muted max-w-2xl mx-auto mt-4 md:mt-6 leading-relaxed italic">
            Comprehensive oral health solutions utilizing modern techniques and patient-first care.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">

          {allServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="card-premium flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300"
            >

              {/* Icon */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-primary-soft text-primary rounded-2xl flex items-center justify-center mb-4 md:mb-6 mx-auto group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {React.cloneElement(service.icon, { size: 28 })}
              </div>

              {/* Title */}
              <h3 className="text-base md:text-xl mb-2 md:mb-3 text-slate-800 font-semibold group-hover:text-primary transition">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-text-muted text-sm leading-relaxed">
                {service.desc}
              </p>

            </motion.div>
          ))}

        </div>
      </div>

    </div>
  );
};