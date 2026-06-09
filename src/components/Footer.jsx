/**
 * Footer Component
 * Clean layout for links and school info
 */
import React from 'react';
import { School, MapPin, Phone, Mail } from 'lucide-react';
import logos from '../assets/logos.jpg';


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:padding-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white mb-4">
              <School className="h-8 w-8" />
              <span className="font-bold text-2xl tracking-tight">FutureSpring</span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering the next generation through innovative education and uncompromising excellence.
            </p>
          </div>
          
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-4">
              {['About Us', 'Academics', 'Admissions', 'Careers'].map(link => (
                <li key={link}><a href="#" className="hover:text-indigo-400 text-sm transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-4">
              {['Parent Portal', 'Student Login', 'School Policies', 'Event Calendar'].map(link => (
                <li key={link}><a href="#" className="hover:text-indigo-400 text-sm transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>123 Education Lane, Tech City, TC 10020</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>+234 (706) 882-6788</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>elvionweb@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} FutureSpring School. All rights reserved.</p>
        </div>

        {/* Builder Credit */}
        <p className="mt-6 text-xs sm:text-sm opacity-80 flex items-center justify-center gap-2">
          <img
              src={logos}
              alt="Elvionweb Logo"
              className="w-8 h-8 object-contain"
          />
          Built by{" "}
          <a
            href="https://www.elvionweb.com"
        target="_blank"
          rel="noopener noreferrer"
        className="font-semibold underline underline-offset-4 hover:opacity-100 transition-opacity"
          >
          Elvionweb
          </a>
          </p>
      </div>
    </footer>
  );
};

export default Footer;
