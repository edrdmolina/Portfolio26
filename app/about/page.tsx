import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eduardo Molina is a film photographer based in the Tampa Bay area. He shoots on Leica M4-2, Fuji GS645, and Olympus OM-4 T, developed at Coastal Film Lab.",
  openGraph: {
    title: "About Eduardo — colorblindexposures",
    description: "Film photographer. Tampa Bay. Light up the darkness.",
    images: [{ url: "/og-about.jpg" }],
  },
};

const gear = [
  {
    name: "Leica M4-2",
    lens: "Voigtlander Color-Skopar 35mm f/2.5",
    format: "35mm",
  },
  {
    name: "Fuji GS645",
    lens: "Fixed EBC Fujinon 75mm f/3.4",
    format: "Medium Format (6×4.5)",
  },
  {
    name: "Olympus OM-4 T",
    lens: "50mm f/1.4 · 35mm f/2",
    format: "35mm",
  },
];

const filmStocks = [
  "Kodak Gold 200",
  "Kodak Portra 400",
  "Kodak Ultramax",
  "Kodak Tri-X 400",
  "Cinestill 50D",
  "Cinestill 400D",
  "Cinestill 800T",
  "Vision3 250D (ECN-2)",
  "Kentmere Pan 400",
  "Ilford HP5 Plus",
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Full-bleed portrait */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden bg-[#161616]">
        <Image
          src="https://picsum.photos/seed/cbe-about/1600/900"
          alt="Eduardo Molina — film photographer portrait placeholder"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d0d0d]" />
      </div>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-6">
          About
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-4xl md:text-5xl font-light mb-10 leading-tight">
          Eduardo Molina
        </h1>

        <div className="space-y-6 text-[#9a9088] leading-relaxed">
          <p>
            It was Thanksgiving break, 2019. A friend handed me his Pentax K1000, walked me
            through the basics, and let me take my first film photo. The manual dials, the
            deliberate simplicity of the whole process; something clicked that evening, and I
            have been shooting film ever since.
          </p>
          <p>
            I shoot film because it demands intention. There is no reviewing the image on a
            screen, no second chances in real time. You compose, you commit, and you trust your
            instincts. The inability to see your results the moment the shutter fires is not a
            limitation; it is the thing that challenges me the most and, in turn, brings the
            best out of my work. Every frame carries weight because every frame is final until
            the roll is developed.
          </p>
          <p>
            When a camera fires, light floods through the shutter and strikes the film sitting
            in a completely dark chamber. In that fraction of a second, light enters where there
            was none, and a moment is preserved on a physical medium. That is what &ldquo;light up
            the darkness&rdquo; means to me in the most literal sense. Bob Marley once said,
            &ldquo;the people who are trying to make the world worse are not taking a day off;
            how can I? Light up the darkness.&rdquo; For me, that is less about fighting evil
            and more about bringing positivity everywhere I go. Every frame I shoot is an
            attempt to find something worth celebrating, something worth sharing, something
            that makes the world a little brighter than it was before.
          </p>
          <p>
            I am based in the Tampa Bay area, but my work is not confined to one place. Travel
            is central to what I do. Utah&apos;s canyon country, the streets of New York, the
            landscapes of Iceland and Wyoming; each location presents its own light, its own
            challenges, and its own story worth telling. I am always willing to travel, and the
            best work tends to come from the places that pull you out of your routine.
          </p>
          <p>
            All of my film is developed and scanned by{" "}
            <span className="text-[#c8a96e]">Coastal Film Lab</span>. I trust them completely
            with my work, and that trust is not something I extend lightly. The relationship
            between a photographer and their lab is everything; they see the image before I do,
            and they treat every roll with the care it deserves.
          </p>
        </div>

        {/* Gear */}
        <div className="mt-16 mb-12">
          <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-2xl mb-6">
            Gear
          </h2>
          <div className="flex flex-col gap-4">
            {gear.map((item) => (
              <div key={item.name} className="border border-[#2a2520] p-4">
                <p className="text-[#f5f0eb] text-sm font-medium">{item.name}</p>
                <p className="text-[#9a9088] text-xs mt-1">{item.lens}</p>
                <p className="text-[#c8a96e] text-xs tracking-widest uppercase mt-1">
                  {item.format}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Film Stocks */}
        <div className="mb-12">
          <h2 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-2xl mb-6">
            Film Stocks
          </h2>
          <div className="flex flex-wrap gap-2">
            {filmStocks.map((stock) => (
              <span
                key={stock}
                className="text-xs tracking-wider text-[#9a9088] border border-[#2a2520] px-3 py-1.5"
              >
                {stock}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/bookings"
          className="inline-block px-8 py-4 border border-[#c8a96e] text-[#c8a96e] text-xs tracking-widest uppercase hover:bg-[#c8a96e] hover:text-[#0d0d0d] transition-colors"
        >
          Work with me →
        </Link>
      </section>
    </div>
  );
}
