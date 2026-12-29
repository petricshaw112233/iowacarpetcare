import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carpet Cleaning Iowa | Iowa Carpet Care",
  description: "Professional carpet, upholstery and area rug cleaning in Iowa, plus pet odor treatment, air ducts and dryer vents. Explore services and request an estimate.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Carpet Cleaning Iowa | Iowa Carpet Care",
    description: "Carpet, upholstery and rug cleaning across Iowa. Request an estimate.",
    url: "https://iowacarpetcare.com/",
    siteName: "Iowa Carpet Care",
  },
};

const services = [
  {
    number: "01",
    title: "Carpet Cleaning",
    description: "Refresh carpets and help address everyday soil, spills and traffic marks.",
    image: "https://images.pexels.com/photos/5233264/pexels-photo-5233264.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Carpet cleaning extraction tool removing soil from a carpet",
    href: "/services/carpet-cleaning",
  },
  {
    number: "02",
    title: "Upholstery Cleaning",
    description: "Cleaning options for sofas, chairs and other upholstered furniture.",
    image: "https://images.pexels.com/photos/4401537/pexels-photo-4401537.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Upholstery cleaning attachment working on a sofa cushion",
    href: "/services/upholstery-cleaning",
  },
  {
    number: "03",
    title: "Area Rug Cleaning",
    description: "Cleaning care tailored to rug fibers, construction and dyes.",
    image: "https://images.pexels.com/photos/30670363/pexels-photo-30670363.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Traditional patterned area rug in an interior",
    href: "/services/area-rug-cleaning",
  },
  {
    number: "04",
    title: "Commercial Cleaning",
    description: "Carpet cleaning for offices and customer-facing workplaces.",
    image: "https://images.pexels.com/photos/6195273/pexels-photo-6195273.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Professional cleaner working in a furnished interior",
    href: "/commercial-cleaning",
  },

  {
    number: "05",
    title: "Air Duct Cleaning",
    description: "Cleaning enquiries for home and workplace HVAC duct systems.",
    image: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Technician inspecting HVAC ventilation equipment",
    href: "/services/air-duct-cleaning",
  },
  {
    number: "06",
    title: "Dryer Vent Cleaning",
    description: "Help address lint buildup and dryer vent airflow concerns.",
    image: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp",
    alt: "Home laundry and dryer vent area",
    href: "/services/dryer-vent-cleaning",
  },

];

const faqs = [
  {
    question: "What carpet cleaning services do you offer in Iowa?",
    answer: "Iowa Carpet Care offers professional carpet cleaning for homes and businesses across Iowa. Our service can help address everyday soil, traffic areas and common spills. Contact us with your city, carpet condition and approximate room count to discuss availability and request an estimate.",
  },
  {
    question: "Do you provide area rug cleaning in Iowa?",
    answer: "Yes, you can contact Iowa Carpet Care about area rug cleaning in Iowa. Rug care depends on the fiber, weave, dyes, backing and condition, so rugs should be assessed individually rather than cleaned with a one-size-fits-all method. Share the rug material and any care-label details when requesting service.",
  },
  {
    question: "Can you clean upholstery, sofas and dining chairs?",
    answer: "Iowa Carpet Care offers upholstery cleaning enquiries for sofas, chairs and other fabric-covered furniture. Cleaning suitability depends on the upholstery material, care code, colorfastness and condition. Tell us what furniture needs cleaning and mention any stains or concerns so we can discuss the appropriate options.",
  },
  {
    question: "Do you offer commercial carpet cleaning for Iowa businesses?",
    answer: "We welcome enquiries for commercial carpet cleaning in Iowa, including offices and other business spaces. To discuss service options and scheduling, share your location, approximate carpeted area, traffic level and whether you need a one-time clean or recurring maintenance.",
  },
  {
    question: "Can carpet cleaning help with pet stains and odors?",
    answer: "Cleaning may help with some pet stains and odors, but results depend on how far the contamination has reached, the carpet and padding condition, and whether the source has been fully treated. Contact us about pet odor treatment and stain concerns, and describe the affected area so suitable options can be discussed.",
  },
  {
    question: "Do you provide air duct and dryer vent cleaning in Iowa?",
    answer: "You can contact Iowa Carpet Care about air duct cleaning and dryer vent cleaning services. Let us know your city, property type and whether you have a specific concern, such as lint buildup or vent access, so service availability and next steps can be confirmed.",
  },
  {
    question: "How do I get a carpet or upholstery cleaning estimate?",
    answer: "Request an estimate through our contact page, call +1 (228) 227-9301 or email info@iowacarpetcare.com. Include your Iowa city, the service you need, the number of rooms or items, and any stains, odors or access details. We can then discuss the information needed to provide an estimate.",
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
          <h1>Carpet &amp; upholstery<br />cleaning across <em>Iowa.</em></h1>
          <p>Cleaning for Iowa homes and workplaces. Tell us what needs care and request an estimate.</p>
          <div className="iccHeroActions">
            <a className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Request a free estimate <span>↗</span></a>
            <a className="iccHeroCall" href="tel:+12282279301">Call now: +1 (228) 227-9301</a>
          </div>
          <div className="iccHeroTrust">
            <span><i>✓</i> Residential &amp; commercial cleaning</span>
            <span><i>✓</i> Carpet, upholstery, rugs &amp; specialty services</span>
            <span><i>✓</i> Iowa service areas · <Link href="/certifications-insurance">Credentials &amp; coverage</Link></span>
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

      <section className="iccServices sectionPad" id="iccServices">
        <div className="iccSectionIntro">
          <div>
            <div className="iccEyebrow"><span /> WHAT WE CLEAN</div>
            <h2>Cleaning services<br /><em>for every space.</em></h2>
          </div>
          <p>Explore our core cleaning services for Iowa homes and businesses.</p>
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
          <p>Different fibers and surfaces need different care. We consider the material, condition and your concerns before recommending a cleaning approach.</p>
          <div className="iccApproachPoints">
            <div><b>01</b><span><strong>Understand the material</strong><small>Check fiber and construction.</small></span></div>
            <div><b>02</b><span><strong>Discuss the condition</strong><small>Share stains, odors and wear.</small></span></div>
            <div><b>03</b><span><strong>Plan the right service</strong><small>Discuss suitable cleaning options.</small></span></div>
          </div>
          <a className="iccButton iccButtonOutline" href="tel:+12282279301">Talk to our team <span>↗</span></a>
        </div>
      </section>

      <section className="iccLocal sectionPad">
        <div className="iccLocalCopy">
          <div className="iccEyebrow"><span /> PROFESSIONAL CLEANING SERVICES ACROSS IOWA</div>
          <h2>A consistent standard.<br /><em>Care across Iowa.</em></h2>
          <p>Find your city in our Iowa service-area directory, then contact us to confirm availability.</p>
          <Link className="iccButton iccButtonOutline" href="/locations">Explore Iowa service areas <span>↗</span></Link>
        </div>
        <div className="iccLocalPanel">
          <div className="iccLocalPanelTop"><span>IOWA</span><b>IA</b></div>
          <div className="iccLocalPanelBottom"><strong>Carpet · Upholstery · Area Rugs · Air Ducts · Dryer Vents</strong><small>Residential &amp; commercial cleaning services</small><Link href="/locations">View service areas ↗</Link></div>
        </div>
      </section>

      <section className="iccJournal">
        <div className="iccJournalImage"><img src="https://images.pexels.com/photos/28097127/pexels-photo-28097127.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp" alt="Traditional patterned area rug in a living space" loading="lazy" /></div>
        <div className="iccJournalCopy">
          <div className="iccEyebrow"><span /> THE CLEANING JOURNAL</div>
          <h2>Cleaning tips<br /><em>and care guides.</em></h2>
          <p>Simple advice on carpet, upholstery, rug care and stain removal.</p>
          <Link className="iccButton iccButtonPrimary" href="/blog">Explore cleaning guides <span>↗</span></Link>
        </div>
      </section>

      <section className="iccFaq sectionPad">
        <div className="iccFaqIntro"><div className="iccEyebrow"><span /> GOOD TO KNOW</div><h2>Common <em>questions.</em></h2><a href="mailto:info@iowacarpetcare.com">Ask us a question ↗</a></div>
        <div className="iccFaqList">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className="iccFinalCta">
        <div><div className="iccEyebrow"><span /> READY TO TALK ABOUT YOUR SPACE?</div><h2>Ready for a<br /><em>cleaner space?</em></h2><p>Tell us what needs cleaning and request an estimate.</p></div>
        <div className="iccFinalActions"><a className="iccButton iccButtonLight" href="/contact-us">Request a free quote <span>↗</span></a><a href="tel:+12282279301">+1 (228) 227-9301</a></div>
      </section>

      <SiteFooter />
    </main>
  );
}
