import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prints } from "@/lib/prints";
import PrintCard from "@/components/PrintCard";
import HeroSection from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "colorblindexposures — Eduardo Molina",
  description:
    "Film photography by Eduardo Molina. Landscape, street, and editorial work shot on 35mm and medium format. Prints available.",
};

export default function HomePage() {
  const featuredPrints = prints.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <HeroSection
        imageSrc="https://picsum.photos/seed/cbe-hero/1920/1080"
        imageAlt="Hero landscape — colorblindexposures"
        showWordmark
      />

      {/* Gallery Teaser */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Left: 2 landscape teasers stacked */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#161616] group">
              <Image
                src="https://picsum.photos/seed/teaser-landscape1/800/600"
                alt="Landscape photography teaser 1"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#161616] group">
              <Image
                src="https://picsum.photos/seed/teaser-landscape2/800/600"
                alt="Landscape photography teaser 2"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <Link
              href="/landscape"
              className="text-sm tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors flex items-center gap-2"
            >
              Explore Landscape Work →
            </Link>
          </div>

          {/* Right: 1 tall street teaser */}
          <div className="flex flex-col gap-3">
            <div className="relative overflow-hidden bg-[#161616] group flex-1 min-h-[400px]">
              <Image
                src="https://picsum.photos/seed/teaser-street1/800/1100"
                alt="Street photography teaser"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <Link
              href="/street"
              className="text-sm tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors flex items-center gap-2"
            >
              Explore Street Work →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Prints */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-2">
              Available
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-3xl">
              Selected Prints
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors hidden md:block"
          >
            View All Prints →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredPrints.map((print) => (
            <PrintCard key={print.id} print={print} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link
            href="/shop"
            className="text-xs tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors"
          >
            View All Prints →
          </Link>
        </div>
      </section>

      {/* Book a Shoot CTA */}
      <section className="bg-[#161616] border-t border-b border-[#2a2520]">
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-3">
              Let&apos;s work together
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-3xl md:text-4xl max-w-md">
              Available for editorial, couples, and brand work
            </h2>
          </div>
          <Link
            href="/bookings"
            className="flex-shrink-0 px-8 py-4 border border-[#c8a96e] text-[#c8a96e] text-sm tracking-widest uppercase hover:bg-[#c8a96e] hover:text-[#0d0d0d] transition-colors"
          >
            Book a Shoot
          </Link>
        </div>
      </section>
    </>
  );
}
