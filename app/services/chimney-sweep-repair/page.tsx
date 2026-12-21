import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/site-header";
import SiteFooter from "../../../components/site-footer";

export const metadata: Metadata = {
  title: "Chimney Sweep & Repair in Iowa | Iowa Carpet Care",
  description: "Explore chimney sweeping, inspections and repair considerations in Iowa. Contact us to confirm service availability.",
  alternates: { canonical: "/services/chimney-sweep-repair" },
};

export default function ServicePage() {
  const topics = [["Chimney Cleaning","Discuss cleaning for wood-burning, gas, or pellet appliance venting systems, based on the system type and professional assessment."],["Inspection & Maintenance","Ask about visible damage, unusual smoke, draft issues, prior chimney fires, or the recommended inspection schedule."],["Chimney Repairs","Repair needs can include masonry, chimney caps, flashing, liners, or other components. The right solution depends on inspection findings."]];
  const steps = ["Tell the provider whether your chimney serves a fireplace, wood stove, pellet appliance, or another system.","Share the last known cleaning or inspection date and any usage or maintenance history.","Describe smoke, draft, odor, visible cracking, water intrusion, or other concerns.","Confirm the provider’s qualifications, inspection scope, repair recommendations, and appointment details."];
  const faqs = [["How often should a chimney be cleaned?","Frequency depends on fuel, usage, and deposits. Have the chimney inspected regularly and follow the professional’s recommendations for cleaning."],["What are signs a chimney may need attention?","Smoke entering the room, poor draft, unusual odors, visible damage, or suspected blockage are reasons to stop using the appliance and seek professional assessment."],["Can a chimney inspection identify repair needs?","An inspection may identify visible or accessible concerns, but the scope and findings depend on the inspection method and system condition."]];
  return <><SiteHeader/><main className="infoPage">
    <div className="infoBreadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>Chimney Sweep & Repair in Iowa</span></div>
    <section className="infoHero"><div className="eyebrow"><span/> IOWA CHIMNEY SERVICE INFORMATION</div><h1>Chimney Sweep & Repair in Iowa</h1><p className="infoLead">Learn about chimney cleaning, inspections, maintenance concerns, and what to discuss before arranging professional service.</p><p className="infoIntro">Chimneys and fireplace venting systems can accumulate soot, creosote, and debris during use. Inspection and cleaning needs vary with fuel type, usage, chimney construction, and condition. A qualified chimney professional can assess the system and recommend appropriate cleaning or repairs. Do not use a chimney that appears damaged or has suspected blockage until it has been checked.</p><div className="infoActions"><Link className="primaryBtn" href="/contact-us">Ask About Service <span>↗</span></Link><a className="infoPhone" href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section>
    <section className="infoCardsSection"><div className="eyebrow"><span/> SERVICE OVERVIEW</div><h2>Cleaning and care<br/><em>topics to explore.</em></h2><div className="infoCards">{topics.map((x,i)=><article key={x[0]}><span className="infoCardNo">0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
    <section className="infoSteps"><div><div className="eyebrow"><span/> BEFORE ARRANGING SERVICE</div><h2>Share the important<br/><em>details first.</em></h2></div><ol>{steps.map((s,i)=><li key={s}><b>0{i+1}</b><span>{s}</span></li>)}</ol></section>
    <section className="infoCardsSection"><div className="eyebrow"><span/> COMMON QUESTIONS</div><h2>Service FAQs</h2><div className="infoCards">{faqs.map(x=><article key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
    <section className="infoCta"><div><div className="eyebrow"><span/> IOWA CARPET CARE</div><h2>Ask about service<br/><em>availability.</em></h2><p>This page provides service information. Contact us to confirm whether this service is currently offered in your area.</p></div><Link className="lightBtn" href="/contact-us">Contact Us <span>↗</span></Link></section>
  </main><SiteFooter/></>;
}