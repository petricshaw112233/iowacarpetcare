import Link from "next/link";
import { serviceData } from "../services-data";

export default function SiteHeader() {
  return (
    <>
      <div className="topBar"><span className="topBarLabel">IOWA CARPET CARE</span><span>CARPET CLEANING <i>•</i> UPHOLSTERY <i>•</i> AREA RUGS</span><span className="topBarMessage">Thoughtful care for the spaces you call home</span></div>
      <header className="siteHeader">
        <Link className="brand" href="/" aria-label="Iowa Carpet Care home">
          <span className="brandMark" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="9" fill="#171a16" stroke="#d7bd87" strokeWidth="2"/><path d="M13 17h38v27H13z" fill="none" stroke="#d7bd87" strokeWidth="2.4" strokeLinejoin="round"/><path d="M18 22h28M18 27h28M18 32h28M18 37h28" stroke="#d8c08d" strokeWidth="1.3" strokeLinecap="round" opacity=".8"/><path d="M22 17v27M42 17v27" stroke="#d8c08d" strokeWidth="1.5"/><path d="M13 48h38M27 12h10" stroke="#e4d1a7" strokeWidth="2.4" strokeLinecap="round"/><circle cx="32" cy="52" r="2" fill="#e4d1a7"/></svg></span>
          <span className="brandType"><strong>IOWA</strong><span>CARPET CARE</span><small>FLOOR &amp; FABRIC CLEANING</small></span>
        </Link>
        <nav className="mainNav" aria-label="Main navigation">
          <details className="servicesNav">
            <summary><Link href="/services">Services <span>⌄</span></Link></summary>
            <div className="servicesDropdown">
              {serviceData.map(service=><div className="servicesDropdownGroup" key={service.slug}>
                <Link className="servicesDropdownTitle" href={`/services/${service.slug}`}>{service.title}<b>↗</b></Link>
                {service.subServices.map(sub=><Link className="servicesDropdownSub" key={sub.slug} href={`/services/${service.slug}/${sub.slug}`}>{sub.title}</Link>)}
              </div>)}
              <Link className="servicesDropdownAll" href="/services">View all cleaning services ↗</Link>
            </div>
          </details>
          <Link href="/#why-us">Why Choose Us</Link><Link href="/#process">Our Approach</Link>
        </nav>
        <Link className="headerCta" href="/#contact">Get a Free Quote <span>↗</span></Link>
        <details className="mobileMenu"><summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary><nav aria-label="Mobile navigation">
          <Link href="/services">All Services</Link>{serviceData.map(service=><Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
          <Link href="/#why-us">Why Choose Us</Link><Link href="/#process">Our Approach</Link><Link href="/#contact">Get a Free Quote ↗</Link>
        </nav></details>
      </header>
    </>
  );
}