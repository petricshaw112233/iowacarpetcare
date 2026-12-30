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
          <span className="brandMark" aria-hidden="true"><svg viewBox="0 0 72 72"><defs><linearGradient id="iccGoldFooter" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8d3a0"/><stop offset="1" stopColor="#a98243"/></linearGradient></defs><path d="M36 3 65 20v32L36 69 7 52V20L36 3Z" fill="#173f32"/><path d="M36 8 60 22v28L36 64 12 50V22L36 8Z" fill="none" stroke="url(#iccGoldFooter)" strokeWidth="1.4"/><path d="M23 47V24h7v16h18v7H23Z" fill="#fff"/><path d="M39 24h10v7H39z" fill="url(#iccGoldFooter)"/><path d="M36 14v5M36 53v5M15 36h5M52 36h5" stroke="#e8d3a0" strokeWidth="1.5" strokeLinecap="round"/><circle cx="36" cy="36" r="2.2" fill="#e8d3a0"/></svg></span><span className="brandType"><strong>IOWA CARPET</strong><span>CARE</span><small>CARPET · UPHOLSTERY · RUGS</small><small>FLOOR &amp; FABRIC CLEANING</small></span>
        </Link>
        <p>Thoughtful care for the carpets, rugs, and furniture that make your space feel like home.</p>
        <Link className="footerQuote" href="/contact-us">Request a quote <span>↗</span></Link>
      </div>
      <div className="footerLinks"><h3>Explore</h3><Link href="/">Home</Link><Link href="/services">All Services</Link><Link href="/products">Cleaning Products</Link><Link href="/blog">Blog & Cleaning Guides</Link><Link href="/residential-services">Residential Services</Link><Link href="/commercial-cleaning">Commercial Cleaning</Link><Link href="/why-choose-us">Why Choose Us</Link><Link href="/our-process">Our Process</Link><Link href="/payment-options">Payment Options</Link><Link href="/certifications-insurance">Credentials &amp; Insurance</Link><Link href="/locations">Iowa Service Areas</Link><Link href="/contact-us">Contact Us</Link></div>
      <div className="footerLinks footerServiceLinks"><h3>Our Services</h3>{serviceData.map(s=><Link key={s.slug} href={"/services/"+s.slug}>{s.title}</Link>)}</div>
      <div className="footerContact">
        <h3>Contact Us</h3>
        <p>Questions about carpet, upholstery, or area rug cleaning? <Link href="/contact-us#contact-form">Get in touch with our team</Link>.</p>
        <a className="footerContactLine" href={`tel:${phone}`}><span>Phone</span><strong>{phoneDisplay}</strong></a>
        <div className="footerContactEmails"><span>Email</span><a href={`mailto:${email}`}><strong>{email}</strong></a><a href="mailto:iowaacarpetcare@gmail.com"><strong>iowaacarpetcare@gmail.com</strong></a></div>
        <a className="footerContactLine" href="https://wa.me/12282279301?text=Hi%20I%27d%20like%20to%20ask%20about%20your%20cleaning%20services." target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>Chat with us</strong></a>
        <Link className="footerContactCta" href="/contact-us#contact-form">Send an enquiry <span>↗</span></Link>
      </div>
    </div>
    <div className="footerBottom"><span>© {new Date().getFullYear()} Iowa Carpet Care. All rights reserved.</span><span>Professional care for carpets &amp; fabrics.</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
