/**
 * Academics Page
 * Highlights the school's curriculum
 */
import React from 'react';
import { BookOpen, Laptop, Globe, Users } from 'lucide-react';
import { motion } from 'framer-motion';




const Academics = () => {
  const departments = [
    {
      name: 'STEM Programs',
      description: 'Advanced Science, Technology, Engineering, and Mathematics courses preparing students for future tech careers.',
      icon: <Laptop className="h-8 w-8 text-indigo-500" />,
    },
    {
      name: 'Humanities & Arts',
      description: 'Deep-diving into literature, history, and creative expressions to foster critical thinking and empathy.',
      icon: <BookOpen className="h-8 w-8 text-indigo-500" />,
    },
    {
      name: 'Global Languages',
      description: 'Comprehensive programs in Spanish, Mandarin, and French ensuring our students are global citizens.',
      icon: <Globe className="h-8 w-8 text-indigo-500" />,
    },
    {
      name: 'Physical Education',
      description: 'State of the art facilities and competitive sports teams that teach teamwork, resilience, and health.',
      icon: <Users className="h-8 w-8 text-indigo-500" />,
    },
  ];

  return (
    <div className="relative py-16 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: 'url(/BB1.jpg)' }}>


      {/* Optional Overlay to make text pop */}
      <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
          <motion.h2   initial={{ opacity: 0, y: -30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }} className="text-base font-semibold text-white tracking-wide uppercase">Curriculum</motion.h2>
          <motion.p initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }} className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Unrivaled Academic Programs
          </motion.p>
          <motion.p  initial={{ opacity: 0, x: -80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{
      duration: 1,
      ease: "easeOut",
    }} className="mt-4 max-w-2xl text-xl text-gray-100 mx-auto italic">
            Our multi-disciplinary approach ensures that our students are well-rounded and prepared for any challenge.
          </motion.p>
        </div>
        

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept) => (
            <div key={dept.name} className="bg-white pt-6 px-6 pb-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="p-3 inline-block bg-indigo-50 rounded-xl mb-4">
                {dept.icon}
              </div>
              <h3 className="text-lg font-bold text-blue-700 mb-2">{dept.name}</h3>
              <p className="text-gray-700 text-sm leading-relaxed italic">
                {dept.description}
              </p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Academics;
