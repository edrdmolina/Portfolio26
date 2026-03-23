import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Eduardo Molina — film photographer. General inquiries, press, and collaborations.",
  openGraph: {
    title: "Contact — colorblindexposures",
    description: "Get in touch with Eduardo Molina.",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-4">
          Say hello
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-[#f5f0eb] text-5xl md:text-6xl font-light mb-4">
          Contact
        </h1>
        <div className="w-12 h-px bg-[#c8a96e] mb-12" />

        {/* Direct contact */}
        <div className="flex flex-col md:flex-row gap-10 mb-16">
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-2">Email</p>
            <a
              href="mailto:hello@colorblindexposures.com"
              className="text-[#f5f0eb] hover:text-[#c8a96e] transition-colors text-sm"
            >
              hello@colorblindexposures.com
            </a>
          </div>
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-2">Instagram</p>
            <a
              href="https://www.instagram.com/colorblindexposures"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f5f0eb] hover:text-[#c8a96e] transition-colors text-sm"
            >
              @colorblindexposures
            </a>
          </div>
          <div>
            <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-2">Response time</p>
            <p className="text-[#9a9088] text-sm">Within 48 hours</p>
          </div>
        </div>

        {/* Form */}
        <p className="text-[#9a9088] text-xs tracking-widest uppercase mb-6">
          Or send a message
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
