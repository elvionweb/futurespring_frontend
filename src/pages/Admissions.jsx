/**
 * Admissions Page
 * Form connected to /api/students
 */
import React, { useState } from "react";
import { studentService } from "../services/studentService";
import { useAuth } from "../context/AuthContext";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const Admissions = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    admissionNumber: "",
    studentClass: "",
    section: "",
    dateOfBirth: "",
    gender: "Male",
    address: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setStatus({
        type: "error",
        message:
          "You must be logged in as a completed User to apply. Please Login or Register first.",
      });
      return;
    }

    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      // Connect to student creation
      await studentService.createStudent({
        ...formData,
        userId: user._id, // Attach current logged in user ID
      });
      setStatus({
        type: "success",
        message: "Admissions application submitted successfully!",
      });

      // Optionally reset form
      setFormData({
        admissionNumber: "",
        studentClass: "",
        section: "",
        dateOfBirth: "",
        gender: "Male",
        address: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message || err.message || "Submission failed",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat bg-fixed max-w-6xl mx-auto px-4 py-12"
      style={{ backgroundImage: "url(/BB4.jpg)" }}
    >
      {/* Optional Overlay to make text pop */}
      <div className="absolute inset-0 bg-black/40"></div>

      <motion.div initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
  viewport={{ once: true }} className="relative z-10 text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-100 mb-4">
          Admissions Application
        </h1>
        <p className="text-lg text-gray-100 italic">
          Join the FutureSpring legacy. Complete the form below to begin the
          enrollment process.
        </p>
      </motion.div>

      <div className="relative z-10 bg-white shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden border border-gray-100">
        <div className="px-6 py-8 sm:p-10">
          {status.message && (
            <div
              className={`mb-6 p-4 flex gap-3 rounded-md ${status.type === "success" ? "bg-green-50 border-l-4 border-green-500" : "bg-red-50 border-l-4 border-red-500"}`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="text-green-500" />
              ) : (
                <AlertCircle className="text-red-500 shrink-0" />
              )}
              <p
                className={`text-sm ${status.type === "success" ? "text-green-800" : "text-red-700"}`}
              >
                {status.message}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-blue-700">
                  Requested Admission Number
                </label>
                <input
                  type="text"
                  name="admissionNumber"
                  required
                  value={formData.admissionNumber}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-2 px-3 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700">
                  Class
                </label>
                <input
                  type="text"
                  name="studentClass"
                  required
                  placeholder="e.g. Primary 1"
                  value={formData.studentClass}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-2 px-3 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700">
                  Section
                </label>
                <input
                  type="text"
                  name="section"
                  required
                  placeholder="e.g. A"
                  value={formData.section}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-2 px-3 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  required
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-2 px-3 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700">
                  Gender
                </label>
                <select
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  className="mt-1 block w-22 md:w-full pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-700">
                Home Address
              </label>
              <textarea
                name="address"
                required
                rows={3}
                value={formData.address}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm py-2 px-3 border"
              />
            </div>

            <div className="flex justify-center pt-2 md:pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={isLoading}
                className="w-54 sm:w-auto flex justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 transition-colors"
              >
                {isLoading ? "Submitting Application..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
