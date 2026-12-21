import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/site-header";
import SiteFooter from "../../../components/site-footer";

export const metadata: Metadata = {
  title: "Commercial Kitchen Hood Cleaning in Iowa | Iowa Carpet Care",
  description: "Learn about commercial kitchen hood and exhaust cleaning, grease buildup, maintenance planning and service considerations in Iowa.",
  alternates: { canonical: "/services/commercial-kitchen-hood-cleaning" },
};

export default function ServicePage() {
  const topics = [["Hood & Filter Cleaning","Discuss hood surfaces and filters, cooking volume, grease buildup, and the cleaning scope needed for your kitchen."],["Exhaust Duct & Fan Cleaning","The full exhaust pathway may include ductwork and exhaust fans. Ask the provider what components are included and whether access limitations apply."],["Scheduled Commercial Maintenance","Restaurants, cafeterias, hotels, institutional kitchens, and other food-service operations can discuss recurring service plans around operating hours."]];
  const steps = ["Share the kitchen type, cooking methods, operating hours, and approximate service area.","Describe hood and exhaust system layout, access points, and any prior cleaning records.","Discuss grease buildup, service documentation, applicable standards, and the full cleaning scope.","Arrange service timing that considers kitchen operations and provider recommendations."];
  const faqs = [["How often does a commercial kitchen hood need cleaning?","Frequency varies with cooking volume, equipment, and applicable codes or standards. Ask a qualified provider to determine the required schedule for your operation."],["Does hood cleaning include ductwork and exhaust fans?","Not every service scope includes all system components. Confirm hood, filters, ducts, fans, and access requirements before booking."],["Why keep cleaning records?","Records can help track maintenance and demonstrate service history. Ask your provider what inspection or completion documentation they supply."]];
  return <><SiteHeader/><main className="infoPage">
    <div className="infoBreadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>Commercial Kitchen Hood Cleaning in Iowa</span></div>
    <section className="infoHero"><div className="eyebrow"><span/> IOWA COMMERCIAL CLEANING INFORMATION</div><h1>Commercial Kitchen Hood Cleaning in Iowa</h1><p className="infoLead">Explore kitchen exhaust hood cleaning, grease buildup concerns, service planning, and the details commercial kitchens should discuss with a professional.</p><p className="infoIntro">Commercial cooking produces grease-laden vapors that can deposit residue in hood filters, ductwork, and exhaust fans. Routine cleaning by trained professionals helps reduce grease buildup and fire hazards. Cleaning scope and frequency depend on cooking volume, equipment, and applicable fire-safety requirements. Businesses should confirm service documentation and standards with their provider and local authority.</p><div className="infoActions"><Link className="primaryBtn" href="/contact-us">Ask About Service <span>↗</span></Link><a className="infoPhone" href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section>
    <section className="infoCardsSection"><div className="eyebrow"><span/> SERVICE OVERVIEW</div><h2>Cleaning and care<br/><em>topics to explore.</em></h2><div className="infoCards">{topics.map((x,i)=><article key={x[0]}><span className="infoCardNo">0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
    <section className="infoSteps"><div><div className="eyebrow"><span/> BEFORE ARRANGING SERVICE</div><h2>Share the important<br/><em>details first.</em></h2></div><ol>{steps.map((s,i)=><li key={s}><b>0{i+1}</b><span>{s}</span></li>)}</ol></section>
    <section className="infoCardsSection"><div className="eyebrow"><span/> COMMON QUESTIONS</div><h2>Service FAQs</h2><div className="infoCards">{faqs.map(x=><article key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
    <section className="infoCta"><div><div className="eyebrow"><span/> IOWA CARPET CARE</div><h2>Ask about service<br/><em>availability.</em></h2><p>This page provides service information. Contact us to confirm whether this service is currently offered in your area.</p></div><Link className="lightBtn" href="/contact-us">Contact Us <span>↗</span></Link></section>
  </main><SiteFooter/></>;
}