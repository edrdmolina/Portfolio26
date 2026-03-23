"use client";

import Image from "next/image";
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
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

      {/* Wordmark */}
      {showWordmark && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.25em] uppercase mb-4">
              colorblindexposures
            </h1>
            <p className="text-[#c8a96e] text-xs tracking-[0.4em] uppercase font-[family-name:var(--font-inter)]">
              Light up the darkness
            </p>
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
