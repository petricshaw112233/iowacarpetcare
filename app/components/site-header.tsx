import Link from "next/link";
import { serviceData } from "../services-data";

export default function SiteHeader() {
  const commercial = serviceData.find(service => service.slug === "carpet-cleaning")?.subServices.find(sub => sub.slug === "commercial-carpet-cleaning");
  return (
    <>
      <div className="topBar">
        <span>IOWA CARPET CARE</span>
        <span className="topServiceLinks"><Link href="/residential-services">RESIDENTIAL</Link><i>•</i><Link href="/commercial-cleaning">COMMERCIAL</Link><i>•</i><Link href="/services/carpet-cleaning">CARPET</Link><i>•</i><Link href="/services/upholstery-cleaning">UPHOLSTERY</Link><i>•</i><Link href="/services/area-rug-cleaning">AREA RUGS</Link></span>
        <a href="tel:+12282279301" className="topPhone">Call Us: +1 (228) 227-9301</a>
      </div>
      <header className="siteHeader">
        <Link className="brand" href="/" aria-label="Iowa Carpet Care home">
          <span className="brandMark" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="9" fill="#171a16" stroke="#d7bd87" strokeWidth="2"/><path d="M13 17h38v27H13z" fill="none" stroke="#d7bd87" strokeWidth="2.4" strokeLinejoin="round"/><path d="M18 22h28M18 27h28M18 32h28M18 37h28" stroke="#d8c08d" strokeWidth="1.3" strokeLinecap="round" opacity=".8"/><path d="M22 17v27M42 17v27" stroke="#d8c08d" strokeWidth="1.5"/><path d="M13 48h38M27 12h10" stroke="#e4d1a7" strokeWidth="2.4" strokeLinecap="round"/><circle cx="32" cy="52" r="2" fill="#e4d1a7"/></svg></span>
          <span className="brandType"><strong>IOWA</strong><span>CARPET CARE</span><small>FLOOR &amp; FABRIC CLEANING</small></span>
        </Link>
        <nav className="mainNav" aria-label="Main navigation">
          <details className="servicesNav">
            <summary>Residential Services <span>⌄</span></summary>
            <div className="servicesDropdown">
              {serviceData.map(service=><div className="servicesDropdownGroup" key={service.slug}>
                <Link className="servicesDropdownTitle" href={`/services/${service.slug}`}>{service.title}<b>↗</b></Link>
                {service.subServices.filter(sub => sub.slug !== "commercial-carpet-cleaning").map(sub=><Link className="servicesDropdownSub" key={sub.slug} href={`/services/${service.slug}/${sub.slug}`}>{sub.title}</Link>)}
              </div>)}
              <Link className="servicesDropdownAll" href="/services">View all residential services ↗</Link>
            </div>
          </details>
          {commercial && <Link href="/commercial-cleaning">Commercial Cleaning</Link>}
          <Link href="/why-choose-us">Why Choose Us</Link>
          <Link href="/our-process">Our Process</Link>
        </nav>
        <a className="headerPhone" href="https://wa.me/12282279301?text=Hi%20I%27d%20like%20to%20ask%20about%20your%20cleaning%20services." target="_blank" rel="noopener noreferrer" aria-label="Chat with Iowa Carpet Care on WhatsApp">WhatsApp: +1 (228) 227-9301</a><Link className="headerCta" href="/#contact">Request a Quote <span>↗</span></Link>
        <details className="mobileMenu">
          <summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <Link href="/residential-services">Residential Services</Link>\n            <Link href="/commercial-cleaning">Commercial Cleaning</Link>
            {serviceData.map(service=><Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
            {commercial && <Link href="/why-choose-us">Why Choose Us</Link>\n            <Link href="/our-process">Our Process</Link>}
            <Link href="/#why-us">Why Choose Us</Link>
            <Link href="/#process">Our Process</Link>
            <Link href="/#contact">Request a Quote ↗</Link>
          </nav>
        </details>
      </header>
    </>
  );
}
