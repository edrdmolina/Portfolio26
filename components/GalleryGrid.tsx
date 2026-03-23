"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import LightboxWrapper from "./LightboxWrapper";
import type { GalleryImage } from "@/lib/gallery";

type GalleryGridProps = {
  images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const slides = images.map((img) => ({
    src: img.src,
    title: img.title,
    description: `${img.location} — ${img.camera} / ${img.filmStock}`,
    width: img.width,
    height: img.height,
  }));

  return (
    <>
      {/* Masonry-style grid using CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            className="break-inside-avoid cursor-pointer group relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            onClick={() => openLightbox(index)}
          >
            <div
              className="relative w-full overflow-hidden bg-[#161616]"
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                <div className="p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-[#f5f0eb] text-sm font-[family-name:var(--font-playfair)]">
                    {image.title}
                  </p>
                  <p className="text-[#c8a96e] text-xs tracking-wider mt-0.5">
                    {image.filmStock}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <LightboxWrapper
        slides={slides}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
      />
    </>
  );
}
