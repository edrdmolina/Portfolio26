import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Print, PrintSize } from "@/lib/prints";

export type CartItem = {
  id: string;
  printId: string;
  title: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (print: Print, size: PrintSize) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
  getMailtoLink: () => string;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (print, size) => {
        const itemId = `${print.id}-${size.label.replace("×", "x")}`;
        set((state) => {
          const existing = state.items.find((i) => i.id === itemId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: itemId,
                printId: print.id,
                title: print.title,
                size: size.label,
                price: size.price,
                image: print.image,
                quantity: 1,
              },
            ],
          };
        });
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) =>
                  i.id === id ? { ...i, quantity } : i
                ),
        })),

      clearCart: () => set({ items: [] }),

      totalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),

      getMailtoLink: () => {
        const items = get().items;
        if (items.length === 0) return "mailto:hello@colorblindexposures.com";

        const subject = encodeURIComponent("Print Order — colorblindexposures");
        const orderLines = items
          .map(
            (item) =>
              `• ${item.title} (${item.size}) × ${item.quantity} = $${
                item.price * item.quantity
              }`
          )
          .join("\n");
        const total = get().totalPrice();
        const body = encodeURIComponent(
          `Hello Eduardo,\n\nI'd like to order the following prints:\n\n${orderLines}\n\nTotal: $${total}\n\nPlease let me know the next steps for payment and shipping.\n\nThank you!`
        );
        return `mailto:hello@colorblindexposures.com?subject=${subject}&body=${body}`;
      },
    }),
    {
      name: "cbe-cart",
    }
  )
);
