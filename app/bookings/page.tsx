import type { Metadata } from "next";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Shoot",
  description:
    "Hire Eduardo Molina for film photography — couples & engagement, editorial & brand, travel & adventure shoots. Inquire now.",
  openGraph: {
    title: "Book a Shoot — colorblindexposures",
    description: "Available for editorial, couples, and brand work. Film photography by Eduardo Molina.",
    images: [{ url: "/og-bookings.jpg" }],
  },
};

const services = [
  {
    id: "couples",
    label: "Couples & Engagement",
    description:
      "Film portraits for couples who want something real. No poses that feel like poses. Just you, in the light, on a roll of Portra.",
    startingAt: 450,
    details: ["2–3 hour session", "1–2 locations", "Full roll(s) delivered", "Digital scans + prints available"],
  },
  {
    id: "editorial",
    label: "Editorial & Brand",
    description:
      "Commercial film photography for brands that value craft over content volume. If you want the look of analog and the intention behind it, let's talk.",
    startingAt: 800,
    details: ["Half or full day rates", "Art direction collaboration", "High-res scans", "Usage licensing included"],
  },
  {
    id: "travel",
    label: "Travel & Adventure",
    description:
      "Documentary travel work. Available for trips — you cover travel and accommodation, I bring the cameras and the vision. Ideal for outdoor brands, tourism boards, and passion projects.",
    startingAt: 1200,
    details: ["Multi-day availability", "Landscape + portrait coverage", "Full gallery delivery", "Travel + accommodation required"],
  },
];

const testimonials = [
  {
    quote: "Eduardo has a rare ability to disappear into the moment. The images he brought back from our engagement shoot look like film stills — nothing posed, nothing fake.",
    author: "— Sarah & James, NYC",
  },
  {
    quote: "We needed imagery that felt timeless and artisan. Eduardo understood our brand immediately. The film look elevated everything.",
    author: "— Studio Goods Co.",
  },
  {
    quote: "He shot our whole Utah trip on two rolls of Cinestill and I still use those photos everywhere. There's something about how he sees light.",
    author: "— Marcus T., Travel client",
  },
];

export default function BookingsPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative h-[60vh] w-full overflow-hidden bg-[#161616]">
        <Image
          src="https://picsum.photos/seed/cbe-bookings/1600/900"
          alt="Eduardo Molina on location — booking hero placeholder"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-[#0d0d0d]" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-12 w-full">
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-3">
              Available for hire
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-4xl md:text-6xl font-light">
              Book a Shoot
            </h1>
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="border border-[#2a2520] p-8 flex flex-col"
            >
              <div className="flex-1">
                <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-xl mb-4">
                  {service.label}
                </h2>
                <p className="text-[#9a9088] text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-xs text-[#9a9088]">
                      <span className="text-[#c8a96e] mt-0.5">—</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#2a2520] pt-6 flex items-center justify-between">
                <div>
                  <p className="text-[#9a9088] text-xs tracking-widest uppercase">
                    Starting at
                  </p>
                  <p className="font-[family-name:var(--font-playfair)] text-[#c8a96e] text-2xl mt-1">
                    ${service.startingAt}
                  </p>
                </div>
                <a
                  href="#inquiry"
                  className="text-xs tracking-widest uppercase px-4 py-2 border border-[#c8a96e] text-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0d0d0d] transition-colors"
                >
                  Inquire →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#161616] border-t border-b border-[#2a2520] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-12 text-center">
            What people say
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="flex flex-col">
                <p className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-base italic leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 text-[#9a9088] text-xs tracking-wider">
                  {t.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-4">
          Get in touch
        </p>
        <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-3xl mb-3">
          Shoot Inquiry
        </h2>
        <p className="text-[#9a9088] text-sm mb-10 max-w-md">
          Fill out the form below and I&apos;ll get back to you within 48 hours. No commitment required.
        </p>
        <BookingForm />
      </section>
    </div>
  );
}
