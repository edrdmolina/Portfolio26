import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2a2520] bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[#9a9088] text-xs tracking-widest uppercase">
          © {year} Eduardo Molina / colorblindexposures
        </p>

        <div className="flex items-center gap-6">
          <a
            href="mailto:hello@colorblindexposures.com"
            className="text-[#9a9088] hover:text-[#c8a96e] text-xs tracking-widest uppercase transition-colors"
          >
            hello@colorblindexposures.com
          </a>
          <a
            href="https://www.instagram.com/colorblindexposures"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9a9088] hover:text-[#c8a96e] text-xs tracking-widest uppercase transition-colors"
            aria-label="Instagram"
          >
            @colorblindexposures
          </a>
          <Link
            href="/contact"
            className="text-[#9a9088] hover:text-[#c8a96e] text-xs tracking-widest uppercase transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
