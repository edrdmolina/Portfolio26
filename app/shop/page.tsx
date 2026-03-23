"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { prints } from "@/lib/prints";
import PrintCard from "@/components/PrintCard";
import CartDrawer from "@/components/CartDrawer";
import { useCartStore } from "@/store/cartStore";

type Filter = "all" | "landscape" | "street";

export default function ShopPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);

  const filtered = filter === "all" ? prints : prints.filter((p) => p.category === filter);

  return (
    <div className="pt-16">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-4">
              Print Shop
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-5xl md:text-7xl font-light mb-4">
              Prints
            </h1>
            <p className="text-[#9a9088] text-sm max-w-md">
              Archival pigment prints on Hahnemühle Photo Rag. Signed and numbered editions of 25.
              All prints shipped directly from Eduardo.
            </p>
          </div>

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 border border-[#2a2520] text-[#9a9088] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors text-xs tracking-widest uppercase"
          >
            Cart
            {totalItems() > 0 && (
              <span className="bg-[#c8a96e] text-[#0d0d0d] text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                {totalItems()}
              </span>
            )}
          </button>
        </div>
        <div className="w-12 h-px bg-[#c8a96e] mt-8" />
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex gap-1">
          {(["all", "landscape", "street"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs tracking-widest uppercase transition-colors ${
                filter === f
                  ? "bg-[#c8a96e] text-[#0d0d0d]"
                  : "border border-[#2a2520] text-[#9a9088] hover:border-[#9a9088] hover:text-[#f5f0eb]"
              }`}
            >
              {f === "all" ? "All Prints" : f === "landscape" ? "Landscape" : "Street"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filtered.map((print) => (
              <PrintCard key={print.id} print={print} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
