import type { Metadata } from "next";
import "./globals.css";
import "./competitor-refresh.css";

export const metadata: Metadata = {
  title: "Iowa Carpet Care | Professional Carpet & Home Care",
  description: "Bring comfort back to the rooms you love with thoughtful carpet care from Iowa Carpet Care. Explore carpet, upholstery, and area rug care.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}