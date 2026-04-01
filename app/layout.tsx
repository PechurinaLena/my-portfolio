import type { Metadata } from "next";
import { Space_Mono, Inter } from "next/font/google";
import "./globals.css";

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
      className={`${spaceMono.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="font-body min-h-full" style={{ backgroundColor: "#008080" }}>{children}</body>
    </html>
  );
}
