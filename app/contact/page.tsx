"use client";

import { useState, useRef } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<{
    loading: boolean;
    error: string | null;
    success: string | null;
  }>({
    loading: false,
    error: null,
    success: null,
  });

  const emailInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTryAgain = () => {
    setStatus({ loading: false, error: null, success: null });
    setFormData((prev) => ({ ...prev, email: "" }));
    emailInputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: null });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus({ loading: false, error: null, success: data.message });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setStatus({
        loading: false,
        error: err.message || "Network error. Please check your connection.",
        success: null,
      });
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Top Header */}
        <div className="text-center mb-12">
          <span className="text-blue-900 font-semibold text-sm uppercase tracking-wider">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Let’s Build Something Great Together
          </h1>
          <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
            Have a project in mind or need a custom web solution? Reach out to{" "}
            <span className="font-semibold text-blue-900">TECHAGENCY</span> and
            our team will get back to you within 24 hours.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
          {/* Left Panel: Agency Contact Info (Matches your Navbar bg-blue-900) */}
          <div className="lg:col-span-2 bg-blue-900 text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">TECHAGENCY</h2>
              <p className="text-blue-100 text-sm mt-3 leading-relaxed">
                We craft fast, scalable, and modern web applications tailored
                to grow your business.
              </p>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-lg">📍</span>
                  <div>
                    <p className="font-semibold text-white">Office Location</p>
                    <p className="text-blue-200">
                      Main Tech Boulevard, Faisalabad / Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg">✉️</span>
                  <div>
                    <p className="font-semibold text-white">Email Us</p>
                    <p className="text-blue-200">contact@techagency.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg">📞</span>
                  <div>
                    <p className="font-semibold text-white">Call Us</p>
                    <p className="text-blue-200">+92 300 1234567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-blue-800 text-xs text-blue-200">
              Working Hours: Mon – Sat, 9:00 AM – 6:00 PM
            </div>
          </div>

          {/* Right Panel: Contact Form */}
          <div className="lg:col-span-3 p-8 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ali Raza"
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    ref={emailInputRef}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ali@example.com"
                    className={`w-full border rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                      status.error
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 focus:ring-blue-900"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Web Development / UI Design Inquiry"
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Project Details / Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project timeline, goals, or questions..."
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition"
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full bg-blue-900 text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {status.loading ? "Sending Message..." : "Send Message"}
              </button>

              {/* Error Alert with Try Again Button */}
              {status.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{status.error}</p>
                  <button
                    type="button"
                    onClick={handleTryAgain}
                    className="bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-red-700 transition shrink-0 cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* Success Alert */}
              {status.success && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg text-sm font-medium">
                  ✅ {status.success}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
