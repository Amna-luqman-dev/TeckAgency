"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
        throw new Error(data.error || "Kuch ghalat ho gaya hai.");
      }

      setStatus({ loading: false, error: null, success: data.message });
      setFormData({ name: "", email: "", message: "" });
    } catch (err: any) {
      setStatus({
        loading: false,
        error: err.message || "Network error aa gaya hai.",
        success: null,
      });
    }
  };

  return (
    <main className="max-w-lg mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="enter your name"
            className="w-full border rounded-md p-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="example@email.com"
            className="w-full border rounded-md p-2.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="message.."
            className="w-full border rounded-md p-2.5"
          />
        </div>

        <button
          type="submit"
          disabled={status.loading}
          className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {status.loading ? "Bhej rahe hain..." : "Send Message"}
        </button>

        {status.error && (
          <p className="text-red-600 text-sm mt-2">{status.error}</p>
        )}
        {status.success && (
          <p className="text-green-600 text-sm mt-2">{status.success}</p>
        )}
      </form>
    </main>
  );
}
