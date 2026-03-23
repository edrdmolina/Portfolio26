import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import { streetImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Street",
  description:
    "Street film photography by Eduardo Molina. Candid analog portraits from New York City and beyond. Prints available.",
  openGraph: {
    title: "Street — colorblindexposures",
    description: "Candid. Analog. Human.",
    images: [{ url: "/og-street.jpg" }],
  },
};

export default function StreetPage() {
  return (
    <div className="pt-16">
      {/* Page Header */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-4">
          Photography
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-5xl md:text-7xl font-light mb-4">
          Street
        </h1>
        <p className="text-[#9a9088] text-sm tracking-wider max-w-md">
          Candid. Analog. Human.
        </p>
        <div className="w-12 h-px bg-[#c8a96e] mt-8" />
      </header>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <GalleryGrid images={streetImages} />
      </section>

      {/* CTA */}
      <section className="border-t border-[#2a2520] bg-[#161616]">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-xl">
            Own a print of this work
          </p>
          <Link
            href="/shop"
            className="px-8 py-3 border border-[#c8a96e] text-[#c8a96e] text-xs tracking-widest uppercase hover:bg-[#c8a96e] hover:text-[#0d0d0d] transition-colors"
          >
            View Print Shop →
          </Link>
        </div>
      </section>
    </div>
  );
}
