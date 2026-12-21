import type { Metadata } from "next";
import "./globals.css";
import "./competitor-refresh.css";
import "./professional-refresh.css";
import "./homepage-redesign.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://iowacarpetcare.com"),
  title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
  description: "Explore carpet, upholstery, area rug, air duct and dryer vent cleaning enquiries in Iowa for homes and businesses. Contact Iowa Carpet Care.",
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
    knowsAbout: ["Carpet cleaning", "Upholstery cleaning", "Area rug cleaning", "Commercial carpet cleaning", "Air duct cleaning", "Dryer vent cleaning", "Air duct cleaning", "Dryer vent cleaning"],
  };
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    {children}
  </body></html>;
}