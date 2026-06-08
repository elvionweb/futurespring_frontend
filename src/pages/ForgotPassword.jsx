import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import api from "../utils/axiosConfig";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post("/auth/forgot-password", { email });
      setSuccess(true);
      setMessage(response.data.message);
    } catch (err) {
      setSuccess(true);
      // Fallback matching exact constraints
      setMessage("If that email address is in our database, we will send you an email to reset your password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <Link to="/login" className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to login
        </Link>
      </div>

      <h2 className="mt-2 text-center text-2xl font-bold tracking-tight text-gray-900 mb-2">
        Reset your password
      </h2>
      <p className="text-center text-sm text-gray-600 mb-8">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      {success ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-md p-4 text-center space-y-3">
           <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
           <p className="text-sm font-medium text-emerald-800">{message}</p>
        </div>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 transition-colors"
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
