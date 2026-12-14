import type { Metadata } from "next";
import "./globals.css";
import "./competitor-refresh.css";
import "./professional-refresh.css";
import "./homepage-redesign.css";
export const metadata: Metadata = {
 metadataBase: new URL("https://iowacarpetcare.com"),
 title: "Iowa Carpet Care | International Carpet, Upholstery & Rug Cleaning",
 description: "Explore Iowa Carpet Care's international service-area directory across the United States, Canada, Australia, and the United Arab Emirates. Contact us to confirm local availability.",
 alternates: { canonical: "/" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}