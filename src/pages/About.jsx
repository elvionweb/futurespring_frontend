/**
 * About Page
 * Static page demonstrating modern UI/UX
 */
import React from 'react';
import { motion } from 'framer-motion';


const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};


const About = () => {
  return (
    <div className="relative py-10 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: "url('/BB13.jpg')" }}>
      <div className="absolute inset-0 bg-black/30 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div variants={container}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }} className="relative z-10 text-center">
          <motion.h2 
          variants={item} className=" text-2xl md:text-3xl font-bold text-blue-50 tracking-wide uppercase">Our Story</motion.h2>
          <motion.p variants={item} className="mt-2 md:mt-4 text-2xl leading-8 font-semibold tracking-tight text-blue-700 sm:text-4xl">
            A Legacy of Excellence
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-2xl text-xl text-gray-100 mx-auto italic">
            FutureSpring was founded on the principle that every child has the potential to change the world when given the right opportunities and guidance.
          </motion.p>
        </motion.div>

        <div className="relative z-10 mt-8 bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col lg:flex-row">
          <div className="lg:w-1/3">
            <img
              className="h-full w-full object-cover"
              src="/BB2.jpg"
              alt="Students walking on campus"
            />
          </div>

          <motion.div initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
  viewport={{ once: true }} className="py-10 px-8 lg:w-1/2 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-blue-700 mb-2">Our Mission</h3>
            <p className="text-gray-600 text-lg mb-8 italic">
              To empower students through an innovative, inclusive, and rigorous educational framework that builds character, instills a love of learning, and prepares them to be conscientious global citizens.
            </p>
            <h3 className="text-2xl font-bold text-blue-700 mb-2">Our Vision</h3>
            <p className="text-gray-600 text-lg italic">
              To be recognized globally as a premier educational institute where students from diverse backgrounds discover their passions and shape sustainable futures.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
