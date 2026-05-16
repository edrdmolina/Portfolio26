"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type HeroSectionProps = {
  imageSrc: string;
  imageAlt: string;
  showWordmark?: boolean;
};

export default function HeroSection({
  imageSrc,
  imageAlt,
  showWordmark = true,
}: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/20 to-black/70" />

      {/* Wordmark + intro */}
      {showWordmark && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-center"
          >
            <p className="font-[family-name:var(--font-playfair)] text-[#f5f0eb]/90 text-xs md:text-sm tracking-[0.4em] uppercase mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              colorblindexposures
            </p>
            <p className="text-[#c8a96e] text-[10px] md:text-xs tracking-[0.5em] uppercase font-[family-name:var(--font-inter)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
              Light up the darkness
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="mt-10 md:mt-12 text-center max-w-2xl"
          >
            <div className="w-12 h-px bg-[#c8a96e] mx-auto mb-8" />
            <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-4xl md:text-6xl lg:text-7xl font-light mb-6 drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)]">
              Eduardo Molina
            </h1>
            <p className="text-[#f5f0eb]/85 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Film photographer shooting landscape, street, and editorial.
              Available for editorial, couples, and brand work.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/landscape"
                className="text-xs tracking-widest uppercase px-8 py-4 border border-[#f5f0eb]/40 text-[#f5f0eb] hover:bg-[#f5f0eb] hover:text-[#0d0d0d] transition-colors"
              >
                View Work
              </Link>
              <Link
                href="/bookings"
                className="text-xs tracking-widest uppercase px-8 py-4 border border-[#c8a96e] text-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0d0d0d] transition-colors"
              >
                Work With Me
              </Link>
            </div>
          </motion.div>
        </div>
      )}

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#9a9088] text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            className="w-px h-8 bg-[#c8a96e]"
            animate={{ scaleY: [1, 0.3, 1], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
