import Link from "next/link";
import { serviceData } from "../services-data";

const phone = "+12282279301";
const phoneDisplay = "+1 (228) 227-9301";
const email = "info@iowacarpetcare.com";

export default function SiteFooter() {
  return <footer className="siteFooter">
    <div className="footerMain">
      <div className="footerIdentity">
        <Link className="brand footerBrand" href="/" aria-label="Iowa Carpet Care home">
          <span className="brandMark" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="9" fill="#171a16" stroke="#d7bd87" strokeWidth="2"/><path d="M13 17h38v27H13z" fill="none" stroke="#d7bd87" strokeWidth="2.4" strokeLinejoin="round"/><path d="M18 22h28M18 27h28M18 32h28M18 37h28" stroke="#d8c08d" strokeWidth="1.3" strokeLinecap="round" opacity=".8"/><path d="M22 17v27M42 17v27" stroke="#d8c08d" strokeWidth="1.5"/><path d="M13 48h38M27 12h10" stroke="#e4d1a7" strokeWidth="2.4" strokeLinecap="round"/><circle cx="32" cy="52" r="2" fill="#e4d1a7"/></svg></span>
          <span className="brandType"><strong>IOWA</strong><span>CARPET CARE</span><small>FLOOR &amp; FABRIC CLEANING</small></span>
        </Link>
        <p>Thoughtful care for the carpets, rugs, and furniture that make your space feel like home.</p>
        <Link className="footerQuote" href="/#contact">Request a quote <span>↗</span></Link>
      </div>
      <div className="footerLinks"><h3>Explore</h3><Link href="/">Home</Link><Link href="/services">All Services</Link><Link href="/residential-services">Residential Services</Link><Link href="/commercial-cleaning">Commercial Cleaning</Link><Link href="/why-choose-us">Why Choose Us</Link><Link href="/our-process">Our Process</Link></div>
      <div className="footerLinks footerServiceLinks"><h3>Our Services</h3>{serviceData.map(s=><Link key={s.slug} href={"/services/"+s.slug}>{s.title}</Link>)}</div>
      <div className="footerContact">
        <h3>Contact Us</h3>
        <p>Questions about carpet, upholstery, or area rug cleaning? Get in touch with our team.</p>
        <a className="footerContactLine" href={`tel:${phone}`}><span>Phone</span><strong>{phoneDisplay}</strong></a>
        <a className="footerContactLine" href={`mailto:${email}`}><span>Email</span><strong>{email}</strong></a>\n        <a className="footerContactLine" href="https://wa.me/12282279301?text=Hi%20I%27d%20like%20to%20ask%20about%20your%20cleaning%20services." target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>Chat with us</strong></a>
        <Link className="footerContactCta" href="/#contact">Send an enquiry <span>↗</span></Link>
      </div>
    </div>
    <div className="footerBottom"><span>© {new Date().getFullYear()} Iowa Carpet Care. All rights reserved.</span><span>Professional care for carpets &amp; fabrics.</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
