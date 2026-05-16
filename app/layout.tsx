import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://colorblindexposures.com"
  ),
  title: {
    default: "colorblindexposures — Eduardo Molina",
    template: "%s | colorblindexposures",
  },
  description:
    "Film photography by Eduardo Molina. Landscape, street, and editorial work shot on 35mm and medium format. Available for hire.",
  keywords: ["film photography", "analog photography", "Eduardo Molina", "landscape photography", "street photography", "editorial photography", "couples photography"],
  authors: [{ name: "Eduardo Molina" }],
  creator: "Eduardo Molina",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://colorblindexposures.com",
    siteName: "colorblindexposures",
    title: "colorblindexposures — Eduardo Molina",
    description: "Film photography by Eduardo Molina. Light up the darkness.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "colorblindexposures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "colorblindexposures — Eduardo Molina",
    description: "Film photography by Eduardo Molina. Light up the darkness.",
    creator: "@colorblindexposures",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0d0d0d] text-[#f5f0eb]">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
