import React from 'react';
import { Phone, Mail, MapPin, Globe, Link, Share2 } from 'lucide-react';

export const Footer = ({ onNavChange }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer">
      <div className="container px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 md:mb-16">

          {/* About Column */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <h4 className="m-0 text-xl font-semibold tracking-tight">Dr. Souptik Pal</h4>
            <p className="text-sm leading-relaxed">
              Leading dental clinic in Midnapore providing precision-based healthcare and patient-first treatments.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 border border-slate-700 rounded-lg flex items-center justify-center hover:border-primary transition-all">
                <Globe size={16} />
              </a>
              <a href="#" className="w-9 h-9 border border-slate-700 rounded-lg flex items-center justify-center hover:border-primary transition-all">
                <Link size={16} />
              </a>
              <a href="#" className="w-9 h-9 border border-slate-700 rounded-lg flex items-center justify-center hover:border-primary transition-all">
                <Share2 size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4>Quick Links</h4>
            <button onClick={() => onNavChange('home')}>Home</button>
            <button onClick={() => onNavChange('about')}>About Dr. Pal</button>
            <button onClick={() => onNavChange('services')}>Services</button>
            <button onClick={() => onNavChange('contact')}>Contact Us</button>
          </div>

          {/* Services Column */}
          <div className="flex flex-col gap-3">
            <h4>Our Services</h4>
            <p>Root Canal Treatment</p>
            <p>Teeth Whitening</p>
            <p>Dental Implants</p>
            <p>Orthodontics</p>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-4">
            <h4>Contact Info</h4>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-primary shrink-0" />
              <a href="tel:+919679680563" className="text-sm">+91 9679680563</a>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={18} className="text-primary shrink-0 mt-0.5" />
              <a href="mailto:souptikpal1234@gmail.com" className="text-sm break-all">
                souptikpal1234@gmail.com
              </a>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
              <a
                href="https://maps.app.goo.gl/YeQWiAP23XwJSS877"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition leading-relaxed text-sm"
              >
                Midnapore, West Bengal <br />
                <span className="text-xs text-gray-400">View on Google Maps</span>
              </a>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 text-center">
          <p className="text-sm text-center w-full">
            © {currentYear} Dr. Souptik Pal. All Rights Reserved.
            <span className="mx-2 hidden sm:inline">|</span>
            <br className="sm:hidden" />
            Premium Dental Care Standards
          </p>
        </div>
      </div>
    </footer>
  );
};