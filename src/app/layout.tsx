import type { Metadata } from "next";
import { Space_Grotesk, Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "CrownPrince Designs — Design, Print & Supply",
  description:
    "High-quality exhibition stands, billboards, signage, and banners tailored to elevate your brand. Message CrownPrince Designs on WhatsApp: +263 771 077 222.",
  keywords: [
    "CrownPrince Designs",
    "printing Harare",
    "exhibition stands Zimbabwe",
    "billboards",
    "signage",
    "banners",
    "design and print",
    "brand printing",
  ],
  authors: [{ name: "CrownPrince Designs" }],
  openGraph: {
    title: "CrownPrince Designs — Design, Print & Supply",
    description:
      "High-quality exhibition stands, billboards, signage, and banners tailored to elevate your brand.",
    siteName: "CrownPrince Designs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CrownPrince Designs — Design, Print & Supply",
    description:
      "High-quality exhibition stands, billboards, signage, and banners tailored to elevate your brand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${archivoBlack.variable} font-body antialiased bg-[#8B0000] text-white overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
