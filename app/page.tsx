import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "colorblindexposures — Eduardo Molina",
  description:
    "Film photography by Eduardo Molina. Landscape, street, and editorial work shot on 35mm and medium format. Available for hire.",
};

const services = [
  {
    href: "/bookings#inquiry",
    label: "Couples & Engagement",
    blurb: "Film portraits that feel like film stills. No stiff poses — just real light, real moments.",
    image: "/landscape/IcelandChurchRoad.jpg",
    startingAt: 450,
  },
  {
    href: "/bookings#inquiry",
    label: "Editorial & Brand",
    blurb: "Analog photography for brands that value craft over content volume.",
    image: "/street/WashingtonSquareDJ.jpg",
    startingAt: 800,
  },
  {
    href: "/bookings#inquiry",
    label: "Travel & Adventure",
    blurb: "Documentary travel work for outdoor brands, tourism boards, and passion projects.",
    image: "/landscape/YellowstoneRiver.jpg",
    startingAt: 1200,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        imageSrc="/landscape/IcelandChurchRoad.jpg"
        imageAlt="Hero landscape — colorblindexposures"
        showWordmark
      />

      {/* Gallery Teaser */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Left: 2 landscape teasers stacked */}
          <div className="flex flex-col gap-3">
            <Link href="/about" className="relative aspect-[4/3] overflow-hidden bg-[#161616] group block">
              <Image
                src="/SelfPortrait.jpg"
                alt="Landscape photography teaser 1"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Link>
            <Link href="/landscape" className="relative aspect-[4/3] overflow-hidden bg-[#161616] group block">
              <Image
                src="/landscape/YellowstoneRiver.jpg"
                alt="Landscape photography teaser 2"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Link>
            <Link
              href="/landscape"
              className="text-sm tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors flex items-center gap-2"
            >
              Explore Landscape Work →
            </Link>
          </div>

          {/* Right: 1 tall street teaser */}
          <div className="flex flex-col gap-3">
            <Link href="/street" className="relative overflow-hidden bg-[#161616] group flex-1 min-h-[400px] block">
              <Image
                src="/street/WashingtonSquareDJ.jpg"
                alt="Street photography teaser"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Link>
            <Link
              href="/street"
              className="text-sm tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors flex items-center gap-2"
            >
              Explore Street Work →
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-2">
              Available for hire
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-3xl">
              Services
            </h2>
          </div>
          <Link
            href="/bookings"
            className="text-xs tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors hidden md:block"
          >
            See All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <Link
              key={service.label}
              href={service.href}
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden bg-[#161616] aspect-[4/5]">
                <Image
                  src={service.image}
                  alt={service.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-lg">
                  {service.label}
                </h3>
                <p className="text-[#9a9088] text-sm leading-relaxed">
                  {service.blurb}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[#9a9088] text-xs tracking-widest uppercase">
                    From ${service.startingAt}
                  </span>
                  <span className="text-xs tracking-widest uppercase text-[#c8a96e] group-hover:text-[#f5f0eb] transition-colors">
                    Inquire →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link
            href="/bookings"
            className="text-xs tracking-widest uppercase text-[#c8a96e] hover:text-[#f5f0eb] transition-colors"
          >
            See All Services →
          </Link>
        </div>
      </section>

      {/* Work With Me CTA */}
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
            Work With Me
          </Link>
        </div>
      </section>
    </>
  );
}
