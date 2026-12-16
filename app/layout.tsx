import type { Metadata } from "next";
import "./globals.css";
import "./competitor-refresh.css";
import "./professional-refresh.css";
import "./homepage-redesign.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://iowacarpetcare.com"),
  title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
  description: "Explore carpet, upholstery and area rug cleaning in Iowa for homes and businesses. Contact Iowa Carpet Care to discuss your cleaning needs.",
  alternates: { canonical: "/" },
  applicationName: "Iowa Carpet Care",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Iowa Carpet Care",
    title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
    description: "Explore carpet, upholstery and area rug cleaning in Iowa for homes and businesses. Contact Iowa Carpet Care to discuss your cleaning needs.",
    url: "https://iowacarpetcare.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
    description: "Carpet, upholstery and area rug cleaning information for Iowa homes and businesses.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}