"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import type { Print } from "@/lib/prints";

type PrintCardProps = {
  print: Print;
};

export default function PrintCard({ print }: PrintCardProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const selectedSize = print.sizes[selectedSizeIndex];

  const handleAdd = () => {
    addItem(print, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      className="group flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-[#161616] aspect-[4/5]">
        <Image
          src={print.image}
          alt={print.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Edition badge */}
        <div className="absolute top-3 left-3 bg-[#0d0d0d]/80 backdrop-blur-sm px-2 py-1">
          <span className="text-[#c8a96e] text-xs tracking-widest uppercase">
            Ed. of {print.edition}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="pt-4 flex flex-col gap-3">
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-base">
            {print.title}
          </h3>
          <p className="text-[#9a9088] text-xs mt-0.5">
            {print.camera} / {print.filmStock}
          </p>
        </div>

        {/* Size selector */}
        <div className="flex gap-2">
          {print.sizes.map((size, i) => (
            <button
              key={size.label}
              onClick={() => setSelectedSizeIndex(i)}
              className={`text-xs px-3 py-1.5 border transition-colors ${
                i === selectedSizeIndex
                  ? "border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10"
                  : "border-[#2a2520] text-[#9a9088] hover:border-[#9a9088]"
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>

        {/* Price + Add to cart */}
        <div className="flex items-center justify-between">
          <span className="text-[#f5f0eb] text-lg font-[family-name:var(--font-playfair)]">
            ${selectedSize.price}
          </span>
          <button
            onClick={handleAdd}
            className={`text-xs tracking-widest uppercase px-4 py-2 transition-all duration-300 ${
              added
                ? "bg-[#c8a96e] text-[#0d0d0d]"
                : "border border-[#c8a96e] text-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0d0d0d]"
            }`}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>

        {/* Signed note */}
        <p className="text-[#9a9088] text-xs">
          Signed &amp; numbered. Archival pigment print.
        </p>
      </div>
    </motion.div>
  );
}
