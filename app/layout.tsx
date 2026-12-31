import type { Metadata } from "next";
import Script from "next/script";
import PremiumCursor from "./components/premium-cursor";
import "./globals.css";
import "./competitor-refresh.css";
import "./professional-refresh.css";
import "./homepage-redesign.css";
import "./premium-cursor.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://iowacarpetcare.com"),
  title: "Carpet Cleaning Iowa | Iowa Carpet Care",
  description: "Iowa carpet cleaning for homes and businesses, plus upholstery, area rug, air duct and dryer vent cleaning. Explore services and request a quote.",
  alternates: { canonical: "/" },
  applicationName: "Iowa Carpet Care",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Iowa Carpet Care",
    title: "Carpet Cleaning Iowa | Iowa Carpet Care",
    description: "Carpet cleaning, upholstery cleaning and area rug care for Iowa homes and businesses. Explore services and contact Iowa Carpet Care for a quote.",
    url: "https://iowacarpetcare.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
    description: "Carpet, upholstery, area rug, air duct and dryer vent cleaning enquiries for Iowa homes and businesses.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Iowa Carpet Care",
    url: "https://iowacarpetcare.com",
    email: ["info@iowacarpetcare.com", "iowaacarpetcare@gmail.com"],
    telephone: "+1-228-227-9301",
    areaServed: { "@type": "State", name: "Iowa" },
    knowsAbout: ["Carpet cleaning", "Upholstery cleaning", "Area rug cleaning", "Commercial carpet cleaning", "Air duct cleaning", "Dryer vent cleaning"],
  };
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    {children}
    <PremiumCursor />
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-MNRPQLKHEZ" strategy="afterInteractive" />
    <Script id="ga4-google-tag" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "G-MNRPQLKHEZ");`}</Script>
  </body></html>;
}
