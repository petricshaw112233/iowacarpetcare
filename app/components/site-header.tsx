import Link from "next/link";
import { serviceData } from "../services-data";

const Brand = () => (
  <Link className="brand" href="/" aria-label="Iowa Carpet Care home">
    <span className="brandMark" aria-hidden="true">
      <svg viewBox="0 0 72 72">
        <defs><linearGradient id="iccGoldHeader" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8d3a0"/><stop offset="1" stopColor="#a98243"/></linearGradient></defs>
        <path d="M36 3 65 20v32L36 69 7 52V20L36 3Z" fill="#173f32"/>
        <path d="M36 8 60 22v28L36 64 12 50V22L36 8Z" fill="none" stroke="url(#iccGoldHeader)" strokeWidth="1.4"/>
        <path d="M23 47V24h7v16h18v7H23Z" fill="#fff"/>
        <path d="M39 24h10v7H39z" fill="url(#iccGoldHeader)"/>
        <path d="M36 14v5M36 53v5M15 36h5M52 36h5" stroke="#e8d3a0" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="36" cy="36" r="2.2" fill="#e8d3a0"/>
      </svg>
    </span>
    <span className="brandType"><strong>IOWA CARPET</strong><span>CARE</span><small>CARPET · UPHOLSTERY · RUGS</small></span>
  </Link>
);

export default function SiteHeader() {
  return (
    <>
      <div className="topBar">
        <span className="topBrandLabel">IOWA CARPET CARE</span>
        <span className="topServiceLinks">
          <Link href="/residential-services">RESIDENTIAL</Link><i>•</i>
          <Link href="/commercial-cleaning">COMMERCIAL</Link><i>•</i>
          <Link href="/services/carpet-cleaning">CARPET</Link><i>•</i>
          <Link href="/services/upholstery-cleaning">UPHOLSTERY</Link><i>•</i>
          <Link href="/services/area-rug-cleaning">AREA RUGS</Link>
        </span>
        <a href="tel:+12282279301" className="topPhone">Call Us: +1 (228) 227-9301</a>
      </div>
      <header className="siteHeader">
        <Brand />
        <nav className="mainNav" aria-label="Main navigation">
          <Link href="/residential-services">Residential Services <span className="navChevron">⌄</span></Link>
          <Link href="/commercial-cleaning">Commercial Cleaning</Link>
          <Link href="/why-choose-us">Why Choose Us</Link>
          <Link href="/our-process">Our Process</Link>
          <Link href="/service-areas">Service Areas</Link>
        </nav>
        <a className="headerPhone" href="https://wa.me/12282279301?text=Hi%20I%27d%20like%20to%20ask%20about%20your%20cleaning%20services." target="_blank" rel="noopener noreferrer" aria-label="Chat with Iowa Carpet Care on WhatsApp">WhatsApp: +1 (228) 227-9301</a>
        <Link className="headerCta" href="/#contact">Request a Quote <span>↗</span></Link>
        <details className="mobileMenu">
          <summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <Link href="/residential-services">Residential Services</Link>
            <Link href="/commercial-cleaning">Commercial Cleaning</Link>
            <Link href="/services/carpet-cleaning">Carpet Cleaning</Link>
            <Link href="/services/upholstery-cleaning">Upholstery Cleaning</Link>
            <Link href="/services/area-rug-cleaning">Area Rug Cleaning</Link>
            <Link href="/why-choose-us">Why Choose Us</Link>
            <Link href="/our-process">Our Process</Link>
            <Link href="/service-areas">Service Areas</Link>
            <Link href="/#contact">Request a Quote ↗</Link>
          </nav>
        </details>
      </header>
    </>
  );
}
