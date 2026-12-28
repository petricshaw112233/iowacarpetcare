import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications & Insurance | Iowa Carpet Care",
  description: "Learn about Iowa Carpet Care's professional certification and business insurance protections, including IICRC, workers' compensation, janitorial bond and commercial auto coverage.",
  alternates: { canonical: "/certifications-insurance" },
  openGraph: {
    type: "website",
    title: "Certifications & Insurance | Iowa Carpet Care",
    description: "Professional credentials and business protection information for Iowa Carpet Care customers.",
    url: "https://iowacarpetcare.com/certifications-insurance",
    siteName: "Iowa Carpet Care",
  },
};

const protections = [
  {
    title: "IICRC Certification",
    label: "Professional cleaning standards",
    copy: "IICRC certification reflects training and knowledge in recognized cleaning and restoration practices. Ask us about the applicable certification and service scope.",
  },
  {
    title: "Workers’ Compensation Insurance",
    label: "Workforce coverage",
    copy: "Our Workers’ Compensation Insurance is active and valid, helping address eligible work-related employee injuries and obligations subject to policy terms and applicable law.",
  },
  {
    title: "Surety / Janitorial (Fidelity) Bond",
    label: "Business protection",
    copy: "Our Surety / Janitorial (Fidelity) Bond is active and valid. Protection for specified losses remains subject to the bond wording, limits, conditions and exclusions.",
  },
  {
    title: "Commercial Auto Insurance",
    label: "Business vehicle coverage",
    copy: "Our Commercial Auto Insurance is active and valid for covered business vehicle risks, subject to the policy, covered vehicles, drivers, limits and exclusions.",
  },
];

export default function CertificationsInsurancePage() {
  return (
    <main className="iccHome">
      <SiteHeader />
      <section className="iccHero" style={{ minHeight: "auto", paddingTop: "clamp(70px, 9vw, 130px)", paddingBottom: "clamp(70px, 9vw, 130px)" }}>
        <div className="iccHeroGlow" aria-hidden="true" />
        <div className="iccHeroCopy">
          <div className="iccEyebrow"><span /> CREDENTIALS &amp; BUSINESS PROTECTION</div>
          <h1>Professional standards.<br /><em>Protected service.</em></h1>
          <p>Iowa Carpet Care maintains professional credentials and active, valid business insurance protections for service operations. Our Workers’ Compensation Insurance, Surety / Janitorial (Fidelity) Bond and Commercial Auto Insurance are currently active and valid.</p>
          <div className="iccHeroActions">
            <Link className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Ask about our credentials <span>↗</span></Link>
            <a className="iccHeroCall" href="tel:+12282279301">Call: +1 (228) 227-9301</a>
          </div>
        </div>
        <div className="iccHeroVisual">
          <div className="iccHeroImageMain">
            <img src="https://images.pexels.com/photos/6195273/pexels-photo-6195273.jpeg?auto=compress&cs=tinysrgb&w=1400&fm=webp" alt="Professional cleaning equipment and service in an interior" fetchPriority="high" />
            <div className="iccImageCaption"><span className="iccCaptionMark">✳</span><span><strong>Credentials &amp; coverage</strong><small>Information for customers and workplaces.</small></span></div>
          </div>
        </div>
      </section>

      <section className="iccServices sectionPad">
        <div className="iccSectionIntro">
          <div><div className="iccEyebrow"><span /> OUR CREDENTIALS &amp; COVERAGE</div><h2>Trust backed by<br /><em>professional protections.</em></h2></div>
          <p>We share these categories to help customers and commercial clients understand the professional credentials and insurance protections maintained by the business.</p>
        </div>
        <div className="iccServiceGrid">
          {protections.map((item, i) => (
            <article className="iccServiceCard" key={item.title}>
              <div className="iccServiceBody" style={{ paddingTop: 30 }}>
                <span className="iccServiceNumber">{String(i + 1).padStart(2, "0")}</span>
                <small style={{ display: "block", marginTop: 16, letterSpacing: ".12em", textTransform: "uppercase" }}>{item.label}</small>
                <h3 style={{ marginTop: 12 }}>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="iccApproach">
        <div className="iccApproachCopy">
          <div className="iccEyebrow"><span /> COVERAGE DETAILS</div>
          <h2>Need proof or<br /><em>specific policy details?</em></h2>
          <p>Commercial customers, property managers and other clients may request relevant documentation or confirmation. Specific coverage, limits, policy dates, certificate holders and exclusions are governed by the current documents issued by the insurer or bonding provider.</p>
          <div className="iccApproachPoints">
            <div><b>01</b><span><strong>Ask about the relevant coverage</strong><small>Tell us which credential or insurance document you need to review.</small></span></div>
            <div><b>02</b><span><strong>Confirm current details</strong><small>We can provide current insurance and bond documentation upon request.</small></span></div>
            <div><b>03</b><span><strong>Review the actual document</strong><small>Policy wording, limits and exclusions—not a website summary—determine coverage.</small></span></div>
          </div>
          <Link className="iccButton iccButtonOutline" href="/contact-us#contact-form">Contact Iowa Carpet Care <span>↗</span></Link>
        </div>
        <div className="iccApproachImage">
          <img src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=webp" alt="Business team discussing service and professional documentation" loading="lazy" />
          <div className="iccApproachImageLabel"><span>TRANSPARENCY MATTERS</span><strong>Clear information.<br />Responsible service.</strong></div>
        </div>
      </section>

      <section className="iccFinalCta">
        <div><div className="iccEyebrow"><span /> HAVE A QUESTION?</div><h2>Let’s discuss your<br /><em>service requirements.</em></h2><p>Contact us for service enquiries, commercial requests or credential and insurance documentation questions.</p></div>
        <div className="iccFinalActions"><Link className="iccButton iccButtonLight" href="/contact-us#contact-form">Contact us <span>↗</span></Link><a href="tel:+12282279301">+1 (228) 227-9301</a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
