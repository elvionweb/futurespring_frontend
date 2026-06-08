/**
 * Hero Section
 * Modern animated hero banner for the landing page
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HeroSection = ({ title, subtitle, bgImage }) => {
  // Use a generic placeholder if no image is passed
  const defaultBg = "/BB13.jpg";

  return (
    <div className="relative overflow-hidden h-[80vh] min-h-[610px] flex items-center">
      {/* Background Image Setup */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-100"
          src={bgImage || defaultBg}
          alt="School campus"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>
      
      {/* Content wrapper */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="block text-blue-700 italic font-semibold tracking-wide uppercase text-md mb-3">
            Welcome to FutureSpring
          </span>
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl mb-6">
            <span className="block">{title || "Shaping Tomorrow's"}</span>
            <span className="block text-blue-500">Leaders Today</span>
          </h1>
          <p className="text-base text-gray-300 italic sm:text-lg md:text-xl mb-10 max-w-xl">
            {subtitle || "A modern educational environment where curiosity meets excellence. Join our community of lifelong learners and innovators."}
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className='flex justify-center'>
              <Link
              to="/admissions"
              className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 md:text-lg transition-all shadow-lg shadow-blue-600/30"
            >
              Apply Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            </div>

            <div className='flex justify-center'>
              <Link
              to="/academics"
              className="inline-flex items-center justify-center px-6 py-2 border border-orange-400 text-base font-medium rounded-full text-white bg-orange-600 hover:bg-orange-400 md:text-lg transition-all"
            >
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
