/**
 * Home Page
 * Main landing page
 */
import React, { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import Card from "../components/Card";
import { eventService } from "../services/eventService";
import { motion } from "framer-motion";

const Home = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const events = await eventService.getAllEvents();
        // Limit to 3 latest upcoming events
        setUpcomingEvents(events.slice(0, 3));
      } catch (err) {
        console.error("Error fetching events", err);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      <HeroSection
        title="Shaping Tomorrow's"
        subtitle="FutureSpring provides a robust, faith-inclusive curriculum designed to prepare students for college and beyond."
      />

      <section
        className="py-16 md:pt-28 relative"
        style={{
          background: "url('/BB20.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: "no-repeat",
          minHeight: "610px",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative z-10 text-2xl  md:text-3xl font-extrabold text-white mb-2 md:mb-4"
          >
            Why Choose FutureSpring?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative z-10 max-w-3xl mx-auto text-lg md:text-2xl text-white"
          >
            We are dedicated to building a foundation of truth, wisdom,
            tomorrow's leaders, and character.
          </motion.p>

          <div className="mt-8 md:mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 text-left">
            {[
              {
                title: "Excellence in Academics",
                description:
                  "Our rigorous curriculum challenges students to reach their highest potential.",
              },
              {
                title: "Character Development",
                description:
                  "We focus closely on nurturing integrity, resilience, and compassion.",
              },
              {
                title: "Modern Facilities",
                description:
                  "State-of-the-art sports, science, and computer labs for hands-on learning.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className=" relative z-10 bg-gray-50 p-6 rounded-xl border border-gray-100"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 italic">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section connected to Backend */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-blue-600">
                Upcoming Events
              </h2>
              <p className="mt-2 text-gray-600">
                Join our community gatherings.
              </p>
            </div>
            <a
              href="/events"
              className="text-indigo-600 font-medium hover:text-indigo-800"
            >
              View All →
            </a>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <Card
                  key={event._id}
                  title={event.title}
                  description={event.description}
                  date={event.date}
                  tag="Event"
                  image="/BB9.jpg"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-500">
                No upcoming events scheduled right now.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
