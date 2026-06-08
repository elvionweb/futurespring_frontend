/**
 * Contact Page
 * Form connected to backend email endpoint
 */
import React, { useState } from "react";
import api from "../utils/axiosConfig";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Process validations explicitly
    const errors = {};
    if (formData.name.trim().length > 70) errors.name = "Full Name must not exceed 70 characters.";
    if (formData.email.trim().length > 100) errors.email = "Email must not exceed 100 characters.";
    if (formData.subject.trim().length > 70) errors.subject = "Subject must not exceed 70 characters.";
    if (formData.message.trim().length > 1500) errors.message = "Message must not exceed 1,500 characters.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    setStatus({ type: "", msg: "" });
    setFieldErrors({});

    try {
      // Mocked endpoint for email contact, replace with actual backend route if implemented later
      await api.post("/contact", formData);
      setStatus({
        type: "success",
        msg: "Message sent successfully! We will get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      // Graceful fallback if route doesn't exist
      setStatus({
        type: "error",
        msg: "Failed to send message. Please try calling us directly.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat bg-fixed lg:bg-[center_top_22%]"
      style={{ backgroundImage: "url(/BB12.jpg)" }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-gray-100"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="mt-4 text-lg text-gray-100 italic"
          >
            We'd love to hear from you. Reach out to us with any questions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="bg-transparent rounded-2xl p-10 text-white shadow-xl">
            <motion.h3
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              className="text-2xl font-bold mb-6"
            >
              Contact Information
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
                ease: "easeOut",
              }}
              className="text-blue-50 mb-6 text-lg italic"
            >
              Our support team is available during standard school hours to
              assist you with admissions, academics, and general queries.
            </motion.p>

            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="h-6 w-6 text-cyan-300 mt-1 mr-4 shrink-0" />
                <div>
                  <motion.h4
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 1,
                      delay: 0.2,
                      ease: "easeOut",
                    }}
                    className="font-semibold text-lg"
                  >
                    School Campus
                  </motion.h4>
                  <motion.p
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 1,
                      ease: "easeOut",
                    }}
                    className="text-blue-50 mt-1"
                  >
                    No 22 Iyogie Street Benin Sapele Road
                    <br />
                    Tech City, TC 10020
                  </motion.p>
                </div>
              </li>
              <li className="flex items-start">
                <Phone className="h-6 w-6 text-cyan-300 mt-1 mr-4 shrink-0" />
                <motion.div
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                    ease: "easeOut",
                  }}
                >
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <p className="text-blue-50 mt-1">+234 (555) 7068826788</p>
                </motion.div>
              </li>
              <li className="flex items-start">
                <Mail className="h-6 w-6 text-cyan-300 mt-1 mr-4 shrink-0" />
                <motion.div
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p className="text-blue-50 mt-1">info@futurespring</p>
                </motion.div>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-lg shadow-gray-100/50">
            {status.msg && (
              <div
                className={`mb-6 p-4 flex gap-3 rounded-md ${status.type === "success" ? "bg-green-50 border-l-4 border-green-500" : "bg-red-50 border-l-4 border-red-500"}`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="text-green-500 shrink-0" />
                ) : (
                  <AlertCircle className="text-red-500 shrink-0" />
                )}
                <p
                  className={`text-sm ${status.type === "success" ? "text-green-800" : "text-red-700"}`}
                >
                  {status.msg}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={`block w-full border rounded-md shadow-sm sm:text-sm py-2 px-3 ${fieldErrors.name ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                  placeholder="Jane Smith"
                />
                {fieldErrors.name && <p className="mt-1 text-sm text-red-600 font-medium">{fieldErrors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full border rounded-md shadow-sm sm:text-sm py-2 px-3 ${fieldErrors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                  placeholder="jane@example.com"
                />
                {fieldErrors.email && <p className="mt-1 text-sm text-red-600 font-medium">{fieldErrors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className={`block w-full border rounded-md shadow-sm sm:text-sm py-2 px-3 ${fieldErrors.subject ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                  placeholder="How can we help you?"
                />
                {fieldErrors.subject && <p className="mt-1 text-sm text-red-600 font-medium">{fieldErrors.subject}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`block w-full border rounded-md shadow-sm sm:text-sm py-2 px-3 ${fieldErrors.message ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                  placeholder="Your message here..."
                />
                 {fieldErrors.message && <p className="mt-1 text-sm text-red-600 font-medium">{fieldErrors.message}</p>}
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-44 flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-70"
                >
                  {isLoading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* --- MAP SECTION START --- */}
      <div className="relative z-20 w-full h-96 rounded-2xl overflow-hidden shadow-2xl px-6 py-4 mx-auto max-w-5xl pb-6">
        <iframe
          title="School Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.513512248555!2d5.6268803!3d6.3274718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1040d381014aa27d%3A0x6e7e00465a3d76e3!2s22%20Iyogie%20St%2C%20Benin%20City!5e0!3m2!1sen!2sng!4v1715000000000!5m2!1sen!2sng"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      {/* --- MAP SECTION END --- */}
    </div>
  );
};

export default Contact;
