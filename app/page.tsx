import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
  description: "Need carpet cleaning in Iowa? Explore carpet, upholstery and area rug cleaning for homes and businesses. Contact Iowa Carpet Care to discuss your needs.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Carpet Cleaning in Iowa | Iowa Carpet Care",
    description: "Carpet cleaning, upholstery cleaning and area rug care for Iowa homes and businesses. Contact Iowa Carpet Care about your cleaning needs.",
    url: "https://iowacarpetcare.com/",
    siteName: "Iowa Carpet Care",
  },
};

const services = [
  {
    number: "01",
    title: "Carpet Cleaning",
    description: "Thoughtful care for installed carpets in the rooms and spaces you use every day.",
    image: "https://images.pexels.com/photos/5233264/pexels-photo-5233264.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Carpet cleaning extraction tool removing soil from a carpet",
    href: "/services/carpet-cleaning",
  },
  {
    number: "02",
    title: "Upholstery Cleaning",
    description: "Fabric-aware cleaning for sofas, chairs and the upholstered pieces in your home.",
    image: "https://images.pexels.com/photos/4401537/pexels-photo-4401537.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Upholstery cleaning attachment working on a sofa cushion",
    href: "/services/upholstery-cleaning",
  },
  {
    number: "03",
    title: "Area Rug Cleaning",
    description: "Careful attention to rug fibers, construction, dyes and the details that make each rug different.",
    image: "https://images.pexels.com/photos/30670363/pexels-photo-30670363.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Traditional patterned area rug in an interior",
    href: "/services/area-rug-cleaning",
  },
  {
    number: "04",
    title: "Commercial Cleaning",
    description: "Carpet care for offices and customer-facing spaces, planned around your workplace needs.",
    image: "https://images.pexels.com/photos/6195273/pexels-photo-6195273.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Professional cleaner working in a furnished interior",
    href: "/commercial-cleaning",
  },

  {
    number: "05",
    title: "Air Duct Cleaning",
    description: "Cleaning enquiries for HVAC ductwork and ventilation systems in homes and workplaces.",
    image: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Technician inspecting HVAC ventilation equipment",
    href: "/services/air-duct-cleaning",
  },
  {
    number: "06",
    title: "Dryer Vent Cleaning",
    description: "Discuss lint buildup, airflow concerns and cleaning options for dryer exhaust vents.",
    image: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Home laundry and dryer vent area",
    href: "/services/dryer-vent-cleaning",
  },

];

const faqs = [
  {
    question: "How long does carpet cleaning take to dry?",
    answer: "Drying time depends on the carpet fiber, cleaning method, humidity and airflow. We can discuss what to expect for your particular space when you enquire.",
  },
  {
    question: "Can every type of carpet or rug be cleaned the same way?",
    answer: "No. Fiber, construction, backing, dyes and condition all matter. Share the material and any care-label information so the appropriate cleaning approach can be discussed.",
  },
  {
    question: "Do you clean sofas and upholstered furniture?",
    answer: "Yes. Iowa Carpet Care provides upholstery cleaning information and service enquiries for sofas and other upholstered furniture. Fabric care instructions should always be checked before cleaning.",
  },
  {
    question: "Do you offer air duct and dryer vent cleaning?",
    answer: "Air duct and dryer vent cleaning enquiries are welcome. Share the property type, system or vent details, access, and concerns so service availability and suitable options can be discussed.",
  },
  {
    question: "How can I request a quote?",
    answer: "Call +1 (228) 227-9301 or email info@iowacarpetcare.com with the service you need, your location and a few details about the area or items.",
  },
];

export default function Home() {
  return (
    <main className="iccHome">
      <SiteHeader />

      <section className="iccHero">
        <div className="iccHeroGlow" aria-hidden="true" />
        <div className="iccHeroCopy">
          <div className="iccEyebrow"><span /> IOWA CARPET CARE · RESIDENTIAL &amp; COMMERCIAL</div>
          <h1>Carpet, upholstery &amp; home<br />cleaning in <em>Iowa.</em></h1>
          <p>Professional carpet, upholstery, area rug, air duct and dryer vent cleaning enquiries for Iowa homes and businesses, with care shaped around each surface and system.</p>
          <div className="iccHeroActions">
            <a className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Request a free quote <span>↗</span></a>
            <a className="iccHeroCall" href="tel:+12282279301">Call now: +1 (228) 227-9301</a>
            <a className="iccTextLink" href="#iccServices">Explore our services <span>↓</span></a>
          </div>
          <div className="iccHeroTrust">
            <span><i>✓</i> Residential &amp; commercial</span>
            <span><i>✓</i> Carpet, upholstery, rugs &amp; air systems</span>
            <span><i>✓</i> Iowa service enquiries</span>
          </div>
        </div>
        <div className="iccHeroVisual">
          <div className="iccHeroImageMain">
            <img src="https://images.pexels.com/photos/14675105/pexels-photo-14675105.jpeg?auto=compress&cs=tinysrgb&w=1400&fm=webp" alt="Professional cleaner using carpet cleaning equipment in a home" fetchPriority="high" />
            <div className="iccImageCaption"><span className="iccCaptionMark">✳</span><span><strong>Care in every detail</strong><small>A considered clean for your space.</small></span></div>
          </div>
          <div className="iccHeroImageFloat">
            <img src="https://images.pexels.com/photos/4401535/pexels-photo-4401535.jpeg?auto=compress&cs=tinysrgb&w=700&fm=webp" alt="Technician carefully cleaning an upholstered sofa" />
            <span>CARPET · FABRIC · RUGS</span>
          </div>
          <div className="iccHeroSeal"><span>IOWA<br />CARPET<br />CARE</span><b>✳</b></div>
          <div className="iccHeroOutline" aria-hidden="true" />
        </div>
      </section>

      <nav className="iccServiceTicker" aria-label="Explore cleaning services">
        <Link href="/services/carpet-cleaning">CARPET CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/upholstery-cleaning">UPHOLSTERY CARE</Link><b aria-hidden="true">✳</b><Link href="/services/area-rug-cleaning">AREA RUG CLEANING</Link><b aria-hidden="true">✳</b><Link href="/commercial-cleaning">COMMERCIAL SPACES</Link><b aria-hidden="true">✳</b><Link href="/services/air-duct-cleaning">AIR DUCT CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/dryer-vent-cleaning">DRYER VENT CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/air-duct-cleaning">AIR DUCT CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/dryer-vent-cleaning">DRYER VENT CLEANING</Link>
      </nav>

      <section className="iccProofStrip" aria-label="Iowa Carpet Care service overview">
        <div className="iccProofIntro"><span>CARE THAT COVERS</span><strong>Everyday spaces.<br />Every kind of surface.</strong></div>
        <div className="iccProofMetric"><b>06</b><span>Cleaning services</span><small>Carpet · Upholstery · Rugs · Commercial · Air Duct · Dryer Vent</small></div>
        <div className="iccProofMetric"><b>02</b><span>Property types</span><small>Residential &amp; commercial</small></div>
        <div className="iccProofMetric"><b>03</b><span>Simple steps</span><small>Tell us · Discuss · Plan</small></div>
        <div className="iccProofMetric"><b>IA</b><span>Iowa-focused care</span><small>Contact us about your location</small></div>
      </section>

      <section className="iccServices sectionPad" id="iccServices">
        <div className="iccSectionIntro">
          <div>
            <div className="iccEyebrow"><span /> WHAT WE CLEAN</div>
            <h2>One standard of care.<br /><em>Every surface considered.</em></h2>
          </div>
          <p>From the carpet underfoot to the sofa you unwind on, explore the cleaning service that fits your space.</p>
        </div>
        <div className="iccServiceGrid">
          {services.map((service) => (
            <article className="iccServiceCard" key={service.number}>
              <Link href={service.href} className="iccServiceImage">
                <img src={service.image} alt={service.alt} loading="lazy" />
                <span className="iccServiceNumber">{service.number}</span>
                <span className="iccServiceArrow">↗</span>
              </Link>
              <div className="iccServiceBody">
                <h3><Link href={service.href}>{service.title}</Link></h3>
                <p>{service.description}</p>
                <Link className="iccInlineLink" href={service.href}>Explore service <span>↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="iccApproach">
        <div className="iccApproachImage">
          <img src="https://images.pexels.com/photos/4176226/pexels-photo-4176226.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=webp" alt="Professional cleaner using carpet extraction equipment" loading="lazy" />
          <div className="iccApproachImageLabel"><span>THE IOWA CARPET CARE APPROACH</span><strong>Good care<br />starts with<br />understanding.</strong></div>
        </div>
        <div className="iccApproachCopy">
          <div className="iccEyebrow"><span /> A MORE CONSIDERED PROCESS</div>
          <h2>Not every surface<br />needs the <em>same care.</em></h2>
          <p>Carpet fibers, upholstery fabrics and area rug construction all have different requirements. We focus on understanding the material, the condition and your concerns before discussing the next step.</p>
          <div className="iccApproachPoints">
            <div><b>01</b><span><strong>Understand the material</strong><small>Identify the carpet, fabric or rug fiber where possible.</small></span></div>
            <div><b>02</b><span><strong>Discuss the condition</strong><small>Tell us about stains, odors, wear and high-traffic areas.</small></span></div>
            <div><b>03</b><span><strong>Plan the right service</strong><small>Talk through a suitable approach for your space.</small></span></div>
          </div>
          <a className="iccButton iccButtonOutline" href="tel:+12282279301">Talk to our team <span>↗</span></a>
        </div>
      </section>

      <section className="iccProcess sectionPad">
        <div className="iccSectionIntro iccProcessIntro">
          <div><div className="iccEyebrow"><span /> HOW IT WORKS</div><h2>Clear steps.<br /><em>Thoughtful results.</em></h2></div>
          <p>Getting started is simple. Tell us what needs cleaning and we can discuss the service and details with you.</p>
        </div>
        <div className="iccProcessGrid">
          <article><span>01</span><div className="iccStepIcon">↗</div><h3>Tell us what needs care</h3><p>Share the surface, approximate size, material and any concerns.</p><Link className="iccProcessLink" href="/services">Browse cleaning services <span>↗</span></Link></article>
          <article><span>02</span><div className="iccStepIcon">✳</div><h3>Discuss your service</h3><p>Talk through the cleaning requirements and any preparation needed.</p><Link className="iccProcessLink" href="/contact-us#contact-form">Share your requirements <span>↗</span></Link></article>
          <article><span>03</span><div className="iccStepIcon">✓</div><h3>Plan your next step</h3><p>Get the information you need before arranging your cleaning service.</p><Link className="iccProcessLink" href="/contact-us">Contact our team <span>↗</span></Link></article>
        </div>
        <div className="iccProcessAction"><Link className="iccButton iccButtonPrimary" href="/contact-us">Contact Us <span>↗</span></Link></div>
      </section>

      <section className="iccCommercial">
        <div className="iccCommercialVisual"><img src="https://images.pexels.com/photos/13043795/pexels-photo-13043795.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp" alt="Commercial interior with carpeted floor" loading="lazy" /></div>
        <div className="iccCommercialCopy">
          <div className="iccEyebrow"><span /> FOR WORKPLACES &amp; BUSINESS SPACES</div>
          <h2>Professional care<br />for <em>working spaces.</em></h2>
          <p>Offices and customer-facing interiors have different foot traffic, access and scheduling needs. Tell us about your workplace and explore commercial carpet cleaning.</p>
          <Link className="iccButton iccButtonPrimary" href="/commercial-cleaning">Explore commercial cleaning <span>↗</span></Link>
        </div>
      </section>

      <section className="iccLocal sectionPad">
        <div className="iccLocalCopy">
          <div className="iccEyebrow"><span /> PROUD TO BE IOWA CARPET CARE</div>
          <h2>Local focus.<br /><em>Personal attention.</em></h2>
          <p>Looking for carpet, upholstery or area rug cleaning in Iowa? Explore our service-area directory and contact us to discuss your location and cleaning needs.</p>
          <Link className="iccButton iccButtonOutline" href="/locations">Explore Iowa service areas <span>↗</span></Link>
        </div>
        <div className="iccLocalPanel">
          <div className="iccLocalPanelTop"><span>IOWA</span><b>IA</b></div>
          <div className="iccLocalPanelBottom"><strong>Carpet · Upholstery · Area Rugs · Air Ducts · Dryer Vents · Air Ducts · Dryer Vents</strong><small>Residential &amp; commercial enquiries</small><Link href="/locations">View service areas ↗</Link></div>
        </div>
      </section>

      <section className="iccJournal">
        <div className="iccJournalImage"><img src="https://images.pexels.com/photos/28097127/pexels-photo-28097127.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp" alt="Traditional patterned area rug in a living space" loading="lazy" /></div>
        <div className="iccJournalCopy">
          <div className="iccEyebrow"><span /> THE CLEANING JOURNAL</div>
          <h2>Know your surfaces.<br /><em>Care for them better.</em></h2>
          <p>Explore practical guides on carpet maintenance, upholstery fabrics, area rug fibers, stain care and professional cleaning.</p>
          <Link className="iccButton iccButtonPrimary" href="/blog">Explore cleaning guides <span>↗</span></Link>
        </div>
      </section>

      <section className="iccFaq sectionPad">
        <div className="iccFaqIntro"><div className="iccEyebrow"><span /> GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2><p>Have a question about your carpet, furniture or rug? Here are a few helpful starting points.</p><a href="mailto:info@iowacarpetcare.com">Ask us a question ↗</a></div>
        <div className="iccFaqList">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className="iccFinalCta">
        <div><div className="iccEyebrow"><span /> READY TO TALK ABOUT YOUR SPACE?</div><h2>Let's find the right<br /><em>care for your home.</em></h2><p>Tell us what needs cleaning. We are happy to discuss the details and help you understand the next step.</p></div>
        <div className="iccFinalActions"><a className="iccButton iccButtonLight" href="/contact-us">Request a free quote <span>↗</span></a><a href="tel:+12282279301">+1 (228) 227-9301</a></div>
      </section>

      <SiteFooter />
    </main>
  );
}
