"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  shootType: string;
  date: string;
  location: string;
  details: string;
  referral: string;
};

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_BOOKINGS_ID
  ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_BOOKINGS_ID}`
  : null;

const inputClass =
  "w-full bg-transparent border border-[#2a2520] text-[#f5f0eb] px-4 py-3 text-sm placeholder-[#4a4540] focus:outline-none focus:border-[#c8a96e] transition-colors";

const labelClass = "block text-xs tracking-widest uppercase text-[#9a9088] mb-2";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setError("");

    if (FORMSPREE_ENDPOINT) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          setSubmitted(true);
          reset();
        } else {
          setError("Something went wrong. Please try emailing directly.");
        }
      } catch {
        setError("Network error. Please try emailing directly.");
      }
    } else {
      // Fallback: mailto
      const subject = encodeURIComponent(`Booking Inquiry — ${data.shootType}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\nType of Shoot: ${data.shootType}\nDate/Timeframe: ${data.date}\nLocation: ${data.location}\nDetails: ${data.details}\nHow did you find me: ${data.referral}`
      );
      window.location.href = `mailto:hello@colorblindexposures.com?subject=${subject}&body=${body}`;
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <p className="font-[family-name:var(--font-playfair)] text-[#c8a96e] text-2xl mb-3">
          Thank you.
        </p>
        <p className="text-[#9a9088] text-sm">
          I&apos;ll be in touch within 48 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
      {/* Name + Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Name *</label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Email *</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
            })}
            type="email"
            placeholder="your@email.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Shoot type */}
      <div>
        <label className={labelClass}>Type of Shoot *</label>
        <select
          {...register("shootType", { required: "Please select a shoot type" })}
          className={`${inputClass} appearance-none cursor-pointer`}
          defaultValue=""
        >
          <option value="" disabled className="bg-[#0d0d0d] text-[#9a9088]">
            Select...
          </option>
          <option value="Couples & Engagement" className="bg-[#0d0d0d] text-[#f5f0eb]">Couples &amp; Engagement</option>
          <option value="Editorial & Brand" className="bg-[#0d0d0d] text-[#f5f0eb]">Editorial &amp; Brand</option>
          <option value="Travel & Adventure" className="bg-[#0d0d0d] text-[#f5f0eb]">Travel &amp; Adventure</option>
          <option value="Other" className="bg-[#0d0d0d] text-[#f5f0eb]">Other</option>
        </select>
        {errors.shootType && (
          <p className="text-red-400 text-xs mt-1">{errors.shootType.message}</p>
        )}
      </div>

      {/* Date + Location row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Date / Timeframe</label>
          <input
            {...register("date")}
            type="text"
            placeholder="e.g. May 2025, flexible"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Location</label>
          <input
            {...register("location")}
            type="text"
            placeholder="City or general area"
            className={inputClass}
          />
        </div>
      </div>

      {/* Details */}
      <div>
        <label className={labelClass}>Details</label>
        <textarea
          {...register("details")}
          rows={4}
          placeholder="Tell me about your vision, any specific ideas, or context that would help me understand your project..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Referral */}
      <div>
        <label className={labelClass}>How did you find me?</label>
        <input
          {...register("referral")}
          type="text"
          placeholder="Instagram, word of mouth, Google..."
          className={inputClass}
        />
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start px-8 py-3 bg-[#c8a96e] text-[#0d0d0d] text-xs tracking-widest uppercase hover:bg-[#a8893e] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
