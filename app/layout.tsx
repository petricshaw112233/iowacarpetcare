import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iowa Carpet Care | Website Under Development",
  description: "Our new Iowa Carpet Care website is coming soon. Please check back shortly.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}