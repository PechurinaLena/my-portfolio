import type { Metadata } from "next";
import {
  Playfair_Display,
  Caveat,
  Space_Mono,
  Inter,
  Jacques_Francois,
  Jacques_Francois_Shadow,
} from "next/font/google";
import "./globals.css";

const jacquesFrancoisShadow = Jacques_Francois_Shadow({
  subsets: ["latin"],
  variable: "--font-jacques-francois-shadow",
  weight: ["400"],
});

const jacquesFrancois = Jacques_Francois({  
  subsets: ["latin"],
  variable: "--font-jacques-francois",
  weight: ["400"],
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700", "900"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Elena Pechurina — Designer × Vibe Coder",
  description:
    "Designer and vibe coder. Web design, Figma, Vercel — projects with personality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jacquesFrancoisShadow.variable} ${jacquesFrancois.variable} ${caveat.variable} ${spaceMono.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="font-body min-h-full text-ink">{children}</body>
    </html>
  );
}
