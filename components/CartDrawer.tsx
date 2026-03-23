"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, getMailtoLink, clearCart } =
    useCartStore();

  const handleCheckout = () => {
    window.location.href = getMailtoLink();
    clearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-[#0d0d0d] border-l border-[#2a2520] z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#2a2520]">
              <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-lg">
                Cart ({totalItems()})
              </h2>
              <button
                onClick={onClose}
                className="text-[#9a9088] hover:text-[#f5f0eb] transition-colors text-xl leading-none"
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {items.length === 0 ? (
                <p className="text-[#9a9088] text-sm text-center mt-8">
                  Your cart is empty.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-[#2a2520] pb-4"
                  >
                    <div className="relative w-16 h-20 flex-shrink-0 bg-[#161616] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#f5f0eb] text-sm font-[family-name:var(--font-playfair)] truncate">
                        {item.title}
                      </p>
                      <p className="text-[#9a9088] text-xs mt-0.5">
                        {item.size}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-6 h-6 border border-[#2a2520] text-[#9a9088] hover:text-[#f5f0eb] text-xs flex items-center justify-center"
                          >
                            −
                          </button>
                          <span className="text-[#f5f0eb] text-xs w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-6 h-6 border border-[#2a2520] text-[#9a9088] hover:text-[#f5f0eb] text-xs flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-[#c8a96e] text-sm">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#9a9088] hover:text-red-400 text-xs transition-colors self-start mt-1"
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#2a2520] flex flex-col gap-4">
                <div className="flex justify-between">
                  <span className="text-[#9a9088] text-sm tracking-widest uppercase">
                    Total
                  </span>
                  <span className="text-[#f5f0eb] font-[family-name:var(--font-playfair)] text-lg">
                    ${totalPrice()}
                  </span>
                </div>
                <p className="text-[#9a9088] text-xs">
                  Clicking &ldquo;Place Order&rdquo; opens your email client with your order
                  summary. Eduardo will confirm availability and payment.
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-[#c8a96e] text-[#0d0d0d] text-xs tracking-widest uppercase hover:bg-[#a8893e] transition-colors"
                >
                  Place Order via Email
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
