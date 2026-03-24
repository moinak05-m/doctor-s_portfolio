import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="contact-page pt-28 md:pt-32 pb-12 md:pb-16">
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-xs md:text-sm">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6">Contact Us</h2>
          <p className="text-sm md:text-lg text-text-muted">We're here to help you achieve your best smile. Reach out via any of the channels below.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div className="p-6 md:p-8 bg-bg-soft rounded-2xl md:rounded-3xl border border-gray-100 flex flex-col gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-sm md:text-base">Call Us</h4>
                  <a href="tel:+919679680563" className="text-text-muted hover:text-primary transition-colors text-sm md:text-base">
                    +91 9679680563
                  </a>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-bg-soft rounded-2xl md:rounded-3xl border border-gray-100 flex flex-col gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-sm md:text-base">Email Us</h4>
                  <a href="mailto:souptikpal1234@gmail.com" className="text-text-muted hover:text-primary transition-colors text-xs md:text-sm break-all">
                    souptikpal1234@gmail.com
                  </a>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-bg-soft rounded-2xl md:rounded-3xl border border-gray-100 flex flex-col gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-sm md:text-base">Clinic Location</h4>
                  <a
                    href="https://maps.app.goo.gl/YeQWiAP23XwJSS877"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    Midnapore, West Bengal
                  </a>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-bg-soft rounded-2xl md:rounded-3xl border border-gray-100 flex flex-col gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-sm md:text-base">Working Hours</h4>
                  <p className="text-text-muted text-sm">Mon - Sat: 10AM - 8PM</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="p-7 md:p-10 bg-primary rounded-2xl md:rounded-3xl text-white flex flex-col sm:flex-row items-center gap-5 md:gap-8 shadow-xl text-center sm:text-left">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                <MessageSquare size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg md:text-2xl mb-1 md:mb-2 text-white">Need a quick consultation?</h3>
                <p className="opacity-90 mb-4 md:mb-6 text-sm">WhatsApp is the fastest way to reach Dr. Souptik Pal directly.</p>
                <a
                  href="https://wa.me/919679680563"
                  target="_blank"
                  className="bg-white text-primary px-6 md:px-8 py-2.5 md:py-3 rounded-xl font-bold inline-block hover:scale-105 transition-transform text-sm"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-3xl md:rounded-[40px] overflow-hidden bg-bg-soft border border-gray-100 shadow-sm min-h-[300px] md:min-h-[500px] flex items-center justify-center relative group">
            <div className="text-center p-8 md:p-12">
              <MapPin size={48} className="text-primary/30 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl md:text-2xl mb-2 md:mb-4">Clinic Map</h3>
              <p className="text-text-muted text-sm md:text-base">Midnapore, West Bengal, India</p>
              <a
                href="https://maps.app.goo.gl/YeQWiAP23XwJSS877"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-sm mt-4 inline-block hover:underline"
              >
                View on Google Maps →
              </a>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
