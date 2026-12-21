import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { serviceData } from "../services-data";

export const metadata: Metadata = {
  title: "Carpet Cleaning & Upholstery Services in Iowa | Iowa Carp...",
  description: "Explore carpet, upholstery, area rug, air duct and dryer vent cleaning enquiries in Iowa. Review service options for your home or business and contact Iowa Carpet Care.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  return <><SiteHeader /><main className="servicesIndexPage">
    <section className="servicesIndexHero"><div className="eyebrow"><span/> IOWA CARPET CARE</div><h1>Cleaning services for<br/><em>the spaces you live in.</em></h1><p>Explore carpet, upholstery, and area rug cleaning options. Each surface has different materials, care requirements, and everyday challenges, so start with the service that best matches what needs attention.</p><div className="servicesIndexActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Free Quote <span>→</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section>
    <section className="servicesIndexGridSection"><div className="eyebrow"><span/> EXPLORE OUR SERVICES</div><h2>Find the right care<br/><em>for your home.</em></h2><div className="servicesIndexGrid">{serviceData.map((service,i)=><article className="servicesIndexCard" key={service.slug}><Link href={"/services/"+service.slug} className="servicesIndexImage"><img src={service.image} alt={service.alt}/><span>0{i+1}</span></Link><div><h3><Link href={"/services/"+service.slug}>{service.title}</Link></h3><p>{service.description}</p><ul>{service.subServices.map(sub=><li key={sub.slug}><Link href={"/services/"+service.slug+"/"+sub.slug}>{sub.title} <span>↗</span></Link></li>)}</ul><Link className="servicesIndexMore" href={"/services/"+service.slug}>Explore {service.title} ↗</Link></div></article>)}</div></section>
    <section className="servicesIndexAdvice"><div><div className="eyebrow"><span/> BEFORE YOU BOOK</div><h2>A little information<br/><em>helps us plan.</em></h2></div><div><p>When you get in touch, let us know which rooms or items need attention, what type of material you have if known, and whether there are particular stains, odors, or high-traffic areas you want to discuss.</p><p>Care labels, photos, approximate dimensions, and details of previous cleaning attempts can help explain the condition of a carpet, upholstered item, or rug. Cleaning outcomes vary with fiber type, age, wear, stain source, and prior treatment, so an honest description helps set sensible expectations.</p><Link className="primaryBtn" href="/contact-us#contact-form">Talk Through Your Cleaning Needs <span>→</span></Link></div></section>
  </main><SiteFooter /></>;
}