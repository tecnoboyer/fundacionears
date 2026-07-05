"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Calendar from "react-calendar";

type FormData = {
  name: string;
  email: string;
  phone: string;
  description: string;
};

export default function CalendarPage() {
  const [date, setDate] = useState<Date>(new Date());

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    description: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const payload = { ...form, date };

    const res = await fetch("/api/book-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      alert("Your session request was submitted! We'll contact you soon.");
      setForm({ name: "", email: "", phone: "", description: "" });
    } else {
      alert("There was an issue submitting your request.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">
        <h1 className="text-4xl font-bold text-ark-blue text-center mb-8">
          Book Your 1:1 AI Literacy Session
        </h1>

        {/* Calendar */}
        <div className="mb-10 flex justify-center">
          <Calendar
            onChange={(value) => setDate(value as Date)}
            value={date}
            className="rounded-lg shadow border"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring focus:ring-olive-branch"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring focus:ring-olive-branch"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring focus:ring-olive-branch"
          />

          <textarea
            name="description"
            placeholder="What do you want help with?"
            rows={4}
            value={form.description}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring focus:ring-olive-branch"
          ></textarea>

          <button
            type="submit"
            className="bg-olive-branch text-white py-3 text-lg rounded-lg font-semibold hover:opacity-90 transition"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
