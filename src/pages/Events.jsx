/**
 * Events Page
 * Fetches events from /api/events automatically
 */
import React, { useEffect, useState } from 'react';
import { eventService } from '../services/eventService';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { motion } from 'framer-motion';



const Events = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventService.getAllEvents();
        setEvents(data);
      } catch (err) {
        setError('Failed to load events. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="relative bg-cover bg-center bg-no-repeat bg-fixed lg:bg-[center_top_36%] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundImage: 'url(/BB5.jpg)' }}>

        <div className="absolute inset-0 bg-black/40"></div>

        
      <div className="relative z-10 text-center mb-12">
        <motion.h1 initial={{ opacity: 0, x: -80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{
      duration: 1,
      ease: "easeOut",
    }} className="text-4xl font-bold text-gray-100 mb-4">School Events</motion.h1>
        <motion.p initial={{ opacity: 0, x: 80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{
      duration: 1,
      delay: 0.2,
      ease: "easeOut",
    }} className="text-lg text-gray-100 max-w-2xl mx-auto italic">
          Discover what's happening at FutureSpring. From academic conventions to sports tournaments.
        </motion.p>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <div className="text-center text-red-500 bg-red-50 p-4 rounded-xl border border-red-100">{error}</div>
      ) : events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card
              key={event._id}
              title={event.title}
              description={event.description}
              date={event.date}
              tag={`Audience: ${event.audience?.join(', ') || 'All'}`}
              image="/BB9.jpg"
            />
          ))}
        </div>
      ) : (
        <div className="relative z-10 text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-xl text-gray-500">No events found.</p>
        </div>
      )}
    </div>
  );
};

export default Events;
