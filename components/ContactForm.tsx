"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID
  ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID}`
  : null;

const inputClass =
  "w-full bg-transparent border border-[#2a2520] text-[#f5f0eb] px-4 py-3 text-sm placeholder-[#4a4540] focus:outline-none focus:border-[#c8a96e] transition-colors";

const labelClass = "block text-xs tracking-widest uppercase text-[#9a9088] mb-2";

export default function ContactForm() {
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
          setError("Something went wrong. Please email directly.");
        }
      } catch {
        setError("Network error. Please try again.");
      }
    } else {
      const subject = encodeURIComponent(`Message from ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      );
      window.location.href = `mailto:hello@colorblindexposures.com?subject=${subject}&body=${body}`;
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <p className="font-[family-name:var(--font-playfair)] text-[#c8a96e] text-xl mb-2">
          Message received.
        </p>
        <p className="text-[#9a9088] text-sm">I&apos;ll get back to you soon.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div>
        <label className={labelClass}>Name *</label>
        <input
          {...register("name", { required: "Required" })}
          type="text"
          placeholder="Your name"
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
            required: "Required",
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

      <div>
        <label className={labelClass}>Message *</label>
        <textarea
          {...register("message", { required: "Required", minLength: { value: 10, message: "Please write at least 10 characters" } })}
          rows={5}
          placeholder="What's on your mind?"
          className={`${inputClass} resize-none`}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
        )}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start px-8 py-3 bg-[#c8a96e] text-[#0d0d0d] text-xs tracking-widest uppercase hover:bg-[#a8893e] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
