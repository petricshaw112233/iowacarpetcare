import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { serviceData } from "../services-data";

export const metadata: Metadata = {
  title: "Carpet, Rug & Upholstery Cleaning Services in Iowa | Iowa Carpet Care",
  description: "Explore Iowa carpet cleaning, area rug cleaning, upholstery and dining chair cleaning, commercial carpet care, air ducts and dryer vents. Request a quote.",
  alternates: { canonical: "/services" },
};

const additionalServices = [
  { slug: "septic-tank-pumping", title: "Septic Tank Pumping & Cleaning", description: "Information about septic maintenance, pumping, system care, and service planning.", image: "https://images.unsplash.com/photo-1581093458791-9d15482442f4?auto=format&fit=crop&w=1200&q=80", alt: "Technician inspecting utility and plumbing equipment" },
  { slug: "chimney-sweep-repair", title: "Chimney Sweep & Repair", description: "Learn about chimney cleaning, inspections, maintenance concerns, and repair topics.", image: "https://images.unsplash.com/photo-160 然?auto=format&fit=crop&w=1200&q=80", alt: "Residential chimney and fireplace" },
  { slug: "commercial-kitchen-hood-cleaning", title: "Commercial Kitchen Hood Cleaning", description: "Commercial hood, filter, exhaust duct, and grease buildup cleaning information.", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80", alt: "Commercial kitchen cooking and ventilation area" },
];

export default function ServicesIndex() {
  return <><SiteHeader /><main className="servicesIndexPage">
    <section className="servicesIndexHero"><div className="eyebrow"><span/> IOWA CARPET CARE</div><h1>Cleaning services for<br/><em>the spaces you live in.</em></h1><p>Explore carpet, upholstery, and area rug cleaning options. Each surface has different materials, care requirements, and everyday challenges, so start with the service that best matches what needs attention.</p><div className="servicesIndexActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Free Quote <span>→</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section>
    <section className="servicesIndexGridSection"><div className="eyebrow"><span/> EXPLORE OUR SERVICES</div><h2>Find the right care<br/><em>for your home.</em></h2><div className="servicesIndexGrid">{serviceData.map((service,i)=><article className="servicesIndexCard" key={service.slug}><Link href={"/services/"+service.slug} className="servicesIndexImage"><img src={service.image} alt={service.alt}/><span>0{i+1}</span></Link><div><h3><Link href={"/services/"+service.slug}>{service.title}</Link></h3><p>{service.description}</p><div className="serviceNanoCards" aria-label={service.title+" focused service options"}>{service.subServices.map(sub=><Link className="serviceNanoCard" key={sub.slug} href={"/services/"+service.slug+"/"+sub.slug}><strong>{sub.title}</strong><span>{sub.description}</span><b>Explore topic ↗</b></Link>)}</div><Link className="servicesIndexMore" href={"/services/"+service.slug}>Explore {service.title} ↗</Link></div></article>)}</div></section>
    <section className="servicesIndexGridSection"><div className="eyebrow"><span/> ADDITIONAL SERVICES</div><h2>Explore all our service<br/><em>categories.</em></h2><div className="servicesIndexGrid">{additionalServices.map((service,i)=><article className="servicesIndexCard" key={service.slug}><Link href={"/services/"+service.slug} className="servicesIndexImage"><img src={service.image} alt={service.alt}/><span>0{i+1}</span></Link><div><h3><Link href={"/services/"+service.slug}>{service.title}</Link></h3><p>{service.description}</p><Link className="servicesIndexMore" href={"/services/"+service.slug}>Explore service ↗</Link></div></article>)}</div><p>These additional pages provide service information. Contact Iowa Carpet Care to confirm current availability before booking.</p></section>
    <section className="servicesIndexAdvice"><div><div className="eyebrow"><span/> BEFORE YOU BOOK</div><h2>A little information<br/><em>helps us plan.</em></h2></div><div><p>When you get in touch, let us know which rooms or items need attention, what type of material you have if known, and whether there are particular stains, odors, or high-traffic areas you want to discuss.</p><p>Care labels, photos, approximate dimensions, and details of previous cleaning attempts can help explain the condition of a carpet, upholstered item, or rug. Cleaning outcomes vary with fiber type, age, wear, stain source, and prior treatment, so an honest description helps set sensible expectations.</p><Link className="primaryBtn" href="/contact-us#contact-form">Talk Through Your Cleaning Needs <span>→</span></Link></div></section>
  </main><SiteFooter /></>;
}