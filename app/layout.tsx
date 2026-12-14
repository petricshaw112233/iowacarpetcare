import type { Metadata } from "next";
import "./globals.css";
import "./competitor-refresh.css";
import "./professional-refresh.css";

export const metadata: Metadata = {
  title: "Iowa Carpet Care | Professional Carpet, Upholstery & Rug Cleaning",
  description: "Professional carpet cleaning, upholstery cleaning, and area rug care for residential and commercial properties across 20 major Iowa communities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}