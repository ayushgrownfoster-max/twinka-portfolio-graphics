import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Twinka Singhal — Graphic Design & Social Media Portfolio",
  description:
    "Behance-style creative portfolio for Twinka Singhal, graphic designer and social media marketing specialist crafting high-converting Instagram carousels, 9-grid feeds, and brand identities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#111914] selection:bg-[#16A34A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
