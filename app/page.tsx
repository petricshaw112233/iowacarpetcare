import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carpet Cleaning Iowa | Iowa Carpet Care",
  description: "Carpet cleaning services in Iowa for homes and businesses, including upholstery, area rug, pet stain and odor treatment, air duct and dryer vent cleaning. Request a free estimate and discuss appointment options.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Carpet Cleaning Iowa | Iowa Carpet Care",
    description: "Carpet cleaning services in Iowa for homes and businesses, with upholstery, area rug, pet stain and odor treatment, air duct and dryer vent cleaning. Request a free estimate.",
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
          <p>Carpet cleaning services in Iowa for homes and businesses, including upholstery, area rug, pet stain and odor treatment, air duct and dryer vent cleaning. Request a free estimate and discuss online appointment options.</p>
          <div className="iccHeroActions">
            <a className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Request a free estimate <span>↗</span></a>
            <a className="iccHeroCall" href="tel:+12282279301">Call now: +1 (228) 227-9301</a>
            <a className="iccTextLink" href="#iccServices">Explore our services <span>↓</span></a>
          </div>
          <div className="iccHeroTrust">
            <span><i>✓</i> <Link href="/residential-services">Residential</Link> &amp; <Link href="/commercial-cleaning">commercial</Link></span>
            <span><i>✓</i> <Link href="/services/carpet-cleaning">Carpet</Link>, <Link href="/services/upholstery-cleaning">upholstery</Link>, <Link href="/services/area-rug-cleaning">rugs</Link> &amp; <Link href="/services/air-duct-cleaning">air systems</Link></span>
            <span><i>✓</i> <Link href="/locations">Iowa service areas</Link> · <Link href="/contact-us#contact-form">Free estimate &amp; appointment request</Link></span>
            <span><i>✓</i> IICRC-certified professionals · Bonded &amp; insured</span>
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

      <nav className="iccServiceTicker" aria-label="Featured cleaning services">
        <Link href="/services/carpet-cleaning">CARPET CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/upholstery-cleaning">UPHOLSTERY CARE</Link><b aria-hidden="true">✳</b><Link href="/services/area-rug-cleaning">AREA RUG CLEANING</Link><b aria-hidden="true">✳</b><Link href="/commercial-cleaning">COMMERCIAL SPACES</Link><b aria-hidden="true">✳</b><Link href="/services/air-duct-cleaning">AIR DUCT CLEANING</Link><b aria-hidden="true">✳</b><Link href="/services/dryer-vent-cleaning">DRYER VENT CLEANING</Link>
      </nav>

      <section className="iccCustomerTicker" aria-label="Homes and small office spaces">
        <div className="iccCustomerTickerHeading"><span /> HOMES &amp; SMALL OFFICES WE CARE FOR</div>
        <div className="iccCustomerTickerTrack" aria-label="Residential homes and small office cleaning categories">
          <div className="iccCustomerTickerLine">
            <Link href={"/blog/cleaning-care-for-des-moines-family-homes"} title={"Read about "+"Des Moines family homes"}>Des Moines family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-west-des-moines-homes"} title={"Read about "+"West Des Moines homes"}>West Des Moines homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-ankeny-residential-homes"} title={"Read about "+"Ankeny residential homes"}>Ankeny residential homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-urbandale-family-homes"} title={"Read about "+"Urbandale family homes"}>Urbandale family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-johnston-homes"} title={"Read about "+"Johnston homes"}>Johnston homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-clive-homes"} title={"Read about "+"Clive homes"}>Clive homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-waukee-homes"} title={"Read about "+"Waukee homes"}>Waukee homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-altoona-homes"} title={"Read about "+"Altoona homes"}>Altoona homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-pleasant-hill-homes"} title={"Read about "+"Pleasant Hill homes"}>Pleasant Hill homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-norwalk-homes"} title={"Read about "+"Norwalk homes"}>Norwalk homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-single-family-residences"} title={"Read about "+"Single-family residences"}>Single-family residences</Link><b>✳</b><Link href={"/blog/cleaning-care-for-townhomes"} title={"Read about "+"Townhomes"}>Townhomes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-apartment-living-rooms"} title={"Read about "+"Apartment living rooms"}>Apartment living rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-rental-properties"} title={"Read about "+"Rental properties"}>Rental properties</Link><b>✳</b><Link href={"/blog/cleaning-care-for-move-in-homes"} title={"Read about "+"Move-in homes"}>Move-in homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-move-out-homes"} title={"Read about "+"Move-out homes"}>Move-out homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-carpeted-stairs"} title={"Read about "+"Homes with carpeted stairs"}>Homes with carpeted stairs</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-busy-hallways"} title={"Read about "+"Homes with busy hallways"}>Homes with busy hallways</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-pet-friendly-spaces"} title={"Read about "+"Homes with pet-friendly spaces"}>Homes with pet-friendly spaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-kids-play-areas"} title={"Read about "+"Homes with kids’ play areas"}>Homes with kids’ play areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-des-moines-offices"} title={"Read about "+"Small Des Moines offices"}>Small Des Moines offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-west-des-moines-offices"} title={"Read about "+"West Des Moines offices"}>West Des Moines offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-ankeny-small-businesses"} title={"Read about "+"Ankeny small businesses"}>Ankeny small businesses</Link><b>✳</b><Link href={"/blog/cleaning-care-for-urbandale-office-suites"} title={"Read about "+"Urbandale office suites"}>Urbandale office suites</Link><b>✳</b><Link href={"/blog/cleaning-care-for-johnston-professional-offices"} title={"Read about "+"Johnston professional offices"}>Johnston professional offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-clive-business-offices"} title={"Read about "+"Clive business offices"}>Clive business offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-waukee-small-offices"} title={"Read about "+"Waukee small offices"}>Waukee small offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-altoona-offices"} title={"Read about "+"Altoona offices"}>Altoona offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-pleasant-hill-workspaces"} title={"Read about "+"Pleasant Hill workspaces"}>Pleasant Hill workspaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-norwalk-offices"} title={"Read about "+"Norwalk offices"}>Norwalk offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-local-retail-offices"} title={"Read about "+"Local retail offices"}>Local retail offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-reception-areas"} title={"Read about "+"Reception areas"}>Reception areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-office-waiting-rooms"} title={"Read about "+"Office waiting rooms"}>Office waiting rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-meeting-rooms"} title={"Read about "+"Small meeting rooms"}>Small meeting rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-home-based-businesses"} title={"Read about "+"Home-based businesses"}>Home-based businesses</Link><b>✳</b><Link href={"/blog/cleaning-care-for-shared-office-suites"} title={"Read about "+"Shared office suites"}>Shared office suites</Link><b>✳</b><Link href={"/blog/cleaning-care-for-professional-service-offices"} title={"Read about "+"Professional service offices"}>Professional service offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-independent-shops"} title={"Read about "+"Independent shops"}>Independent shops</Link><b>✳</b><Link href={"/blog/cleaning-care-for-studio-workspaces"} title={"Read about "+"Studio workspaces"}>Studio workspaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-commercial-interiors"} title={"Read about "+"Small commercial interiors"}>Small commercial interiors</Link><b>✳</b><Link href={"/blog/cleaning-care-for-carpeted-home-offices"} title={"Read about "+"Carpeted home offices"}>Carpeted home offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-upholstered-home-furniture"} title={"Read about "+"Upholstered home furniture"}>Upholstered home furniture</Link><b>✳</b><Link href={"/blog/cleaning-care-for-area-rugs-in-family-homes"} title={"Read about "+"Area rugs in family homes"}>Area rugs in family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-office-carpet-traffic-areas"} title={"Read about "+"Office carpet traffic areas"}>Office carpet traffic areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-office-lounge-spaces"} title={"Read about "+"Small office lounge spaces"}>Small office lounge spaces</Link><b>✳</b>
            <Link href={"/blog/cleaning-care-for-des-moines-family-homes"} title={"Read about "+"Des Moines family homes"}>Des Moines family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-west-des-moines-homes"} title={"Read about "+"West Des Moines homes"}>West Des Moines homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-ankeny-residential-homes"} title={"Read about "+"Ankeny residential homes"}>Ankeny residential homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-urbandale-family-homes"} title={"Read about "+"Urbandale family homes"}>Urbandale family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-johnston-homes"} title={"Read about "+"Johnston homes"}>Johnston homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-clive-homes"} title={"Read about "+"Clive homes"}>Clive homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-waukee-homes"} title={"Read about "+"Waukee homes"}>Waukee homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-altoona-homes"} title={"Read about "+"Altoona homes"}>Altoona homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-pleasant-hill-homes"} title={"Read about "+"Pleasant Hill homes"}>Pleasant Hill homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-norwalk-homes"} title={"Read about "+"Norwalk homes"}>Norwalk homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-single-family-residences"} title={"Read about "+"Single-family residences"}>Single-family residences</Link><b>✳</b><Link href={"/blog/cleaning-care-for-townhomes"} title={"Read about "+"Townhomes"}>Townhomes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-apartment-living-rooms"} title={"Read about "+"Apartment living rooms"}>Apartment living rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-rental-properties"} title={"Read about "+"Rental properties"}>Rental properties</Link><b>✳</b><Link href={"/blog/cleaning-care-for-move-in-homes"} title={"Read about "+"Move-in homes"}>Move-in homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-move-out-homes"} title={"Read about "+"Move-out homes"}>Move-out homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-carpeted-stairs"} title={"Read about "+"Homes with carpeted stairs"}>Homes with carpeted stairs</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-busy-hallways"} title={"Read about "+"Homes with busy hallways"}>Homes with busy hallways</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-pet-friendly-spaces"} title={"Read about "+"Homes with pet-friendly spaces"}>Homes with pet-friendly spaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-homes-with-kids-play-areas"} title={"Read about "+"Homes with kids’ play areas"}>Homes with kids’ play areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-des-moines-offices"} title={"Read about "+"Small Des Moines offices"}>Small Des Moines offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-west-des-moines-offices"} title={"Read about "+"West Des Moines offices"}>West Des Moines offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-ankeny-small-businesses"} title={"Read about "+"Ankeny small businesses"}>Ankeny small businesses</Link><b>✳</b><Link href={"/blog/cleaning-care-for-urbandale-office-suites"} title={"Read about "+"Urbandale office suites"}>Urbandale office suites</Link><b>✳</b><Link href={"/blog/cleaning-care-for-johnston-professional-offices"} title={"Read about "+"Johnston professional offices"}>Johnston professional offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-clive-business-offices"} title={"Read about "+"Clive business offices"}>Clive business offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-waukee-small-offices"} title={"Read about "+"Waukee small offices"}>Waukee small offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-altoona-offices"} title={"Read about "+"Altoona offices"}>Altoona offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-pleasant-hill-workspaces"} title={"Read about "+"Pleasant Hill workspaces"}>Pleasant Hill workspaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-norwalk-offices"} title={"Read about "+"Norwalk offices"}>Norwalk offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-local-retail-offices"} title={"Read about "+"Local retail offices"}>Local retail offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-reception-areas"} title={"Read about "+"Reception areas"}>Reception areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-office-waiting-rooms"} title={"Read about "+"Office waiting rooms"}>Office waiting rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-meeting-rooms"} title={"Read about "+"Small meeting rooms"}>Small meeting rooms</Link><b>✳</b><Link href={"/blog/cleaning-care-for-home-based-businesses"} title={"Read about "+"Home-based businesses"}>Home-based businesses</Link><b>✳</b><Link href={"/blog/cleaning-care-for-shared-office-suites"} title={"Read about "+"Shared office suites"}>Shared office suites</Link><b>✳</b><Link href={"/blog/cleaning-care-for-professional-service-offices"} title={"Read about "+"Professional service offices"}>Professional service offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-independent-shops"} title={"Read about "+"Independent shops"}>Independent shops</Link><b>✳</b><Link href={"/blog/cleaning-care-for-studio-workspaces"} title={"Read about "+"Studio workspaces"}>Studio workspaces</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-commercial-interiors"} title={"Read about "+"Small commercial interiors"}>Small commercial interiors</Link><b>✳</b><Link href={"/blog/cleaning-care-for-carpeted-home-offices"} title={"Read about "+"Carpeted home offices"}>Carpeted home offices</Link><b>✳</b><Link href={"/blog/cleaning-care-for-upholstered-home-furniture"} title={"Read about "+"Upholstered home furniture"}>Upholstered home furniture</Link><b>✳</b><Link href={"/blog/cleaning-care-for-area-rugs-in-family-homes"} title={"Read about "+"Area rugs in family homes"}>Area rugs in family homes</Link><b>✳</b><Link href={"/blog/cleaning-care-for-office-carpet-traffic-areas"} title={"Read about "+"Office carpet traffic areas"}>Office carpet traffic areas</Link><b>✳</b><Link href={"/blog/cleaning-care-for-small-office-lounge-spaces"} title={"Read about "+"Small office lounge spaces"}>Small office lounge spaces</Link><b>✳</b>
          </div>
        </div>
      </section>

      <section className="iccIconServiceBar" aria-label="Cleaning categories">
        <div className="iccIconServiceTrack">
          <Link href="/services/carpet-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 26 32 8l24 18-24 18L8 26Z M8 34l24 18 24-18 M14 22v14m7-19v22m7-27v28m8-26v26m7-21v20m7-16v12"/></svg><span>CARPET</span></Link>
          <Link href="/services/carpet-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 10 54 54M54 10 10 54M10 10h18v18H10zM36 36h18v18H36zM36 10h18v18H36zM10 36h18v18H10z"/></svg><span>TILE</span></Link>
          <Link href="/services/area-rug-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 44 48 8a9 9 0 0 1 13 13L21 61 8 44Z M15 38l11 12M6 49l9 9M26 28l10 10M35 19l10 10"/></svg><span>AREA RUGS</span></Link>
          <Link href="/services/air-duct-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 12h44v40H10zM17 20h30M17 28h30M17 36h23M17 44h19"/></svg><span>AIR DUCTS</span></Link>
          <Link href="/services/upholstery-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 30V17a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v13M8 30a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7v20H8V30ZM14 50v8m36-8v8M18 32h28v12H18z"/></svg><span>UPHOLSTERY</span></Link>
          <Link href="/services/carpet-cleaning/biological-odor-topical-treatment" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 30c-7-1-11-8-8-14 4-7 12-4 13 4l2 9M32 25c-7 0-10-7-7-13 4-6 11-4 12 4l1 9M48 29c-6-1-9-8-5-14 5-5 11-1 11 6l-1 8M18 34c7-8 20-8 27 0l9 12c3 7-2 12-9 10l-9-4-11 4c-8 2-12-4-9-11l2-11Z"/></svg><span>PET ODOR</span></Link>
          <Link href="/commercial-cleaning" className="iccIconService"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M5 22h54L53 10H11L5 22ZM9 22v34h46V22M20 32h10v10H20zM36 32h10v10H36zM27 56V45h10v11"/></svg><span>COMMERCIAL</span></Link>
        </div>
      </section>

      <section className="iccQuickServiceLinks" aria-label="Popular cleaning services">
        <div className="iccQuickServiceGrid">
          <Link className="iccQuickServiceCard" href="/services/carpet-cleaning"><span className="iccQuickServiceIcon" aria-hidden="true">⌁</span><span className="iccQuickServiceLabel">CARPET</span><h2>Carpet cleaning</h2><p>Care for everyday wear, spills and traffic areas.</p><span className="iccQuickServiceButton">Explore carpet cleaning <b>↗</b></span></Link>
          <Link className="iccQuickServiceCard" href="/services/upholstery-cleaning"><span className="iccQuickServiceIcon" aria-hidden="true">⌂</span><span className="iccQuickServiceLabel">UPHOLSTERY</span><h2>Furniture cleaning</h2><p>Guidance for sofas, chairs and fabric surfaces.</p><span className="iccQuickServiceButton">Explore upholstery cleaning <b>↗</b></span></Link>
          <Link className="iccQuickServiceCard" href="/services/area-rug-cleaning"><span className="iccQuickServiceIcon" aria-hidden="true">◇</span><span className="iccQuickServiceLabel">AREA RUGS</span><h2>Rug cleaning</h2><p>Care considerations for different rug materials.</p><span className="iccQuickServiceButton">Explore rug cleaning <b>↗</b></span></Link>
        </div>
      </section>

      <section className="iccServices sectionPad" id="iccServices">
        <div className="iccSectionIntro">
          <div>
            <div className="iccEyebrow"><span /> WHAT WE CLEAN</div>
            <h2>One standard of care.<br /><em>Every surface considered.</em></h2>
          </div>
          <p>Carpet cleaning, area rugs, upholstery, pet urine and odor treatment, plus additional cleaning services for Iowa homes and workplaces.</p>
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

      <section className="iccSpaces sectionPad">
        <div className="iccSectionIntro">
          <div>
            <div className="iccEyebrow"><span /> SPACES &amp; SURFACES WE CARE FOR</div>
            <h2>Made for the spaces<br /><em>you live and work in.</em></h2>
          </div>
          <p>From everyday family spaces to busy workplaces and soft furnishings, explore the environments and surfaces we can discuss cleaning for.</p>
        </div>
        <div className="iccSpacesGroups">
          <article className="iccSpaceGroup">
            <div className="iccSpaceGroupHead"><span className="iccSpaceGroupIcon" aria-hidden="true">⌂</span><div><small>01 / AT HOME</small><h3>Residential spaces</h3><p>Comfortable, lived-in spaces deserve thoughtful care.</p></div></div>
            <div className="iccSpaceChips">{["Family homes","Living rooms","Bedrooms","Stair carpets","Apartments","Townhomes","Rental properties","Move-in homes"].map((space) => <span key={space}>{space}</span>)}</div>
          </article>
          <article className="iccSpaceGroup">
            <div className="iccSpaceGroupHead"><span className="iccSpaceGroupIcon" aria-hidden="true">▤</span><div><small>02 / AT WORK</small><h3>Commercial &amp; office spaces</h3><p>Cleaning enquiries for professional and customer-facing interiors.</p></div></div>
            <div className="iccSpaceChips">{["Home offices","Corporate offices","Reception areas","Meeting rooms","Retail spaces","Showrooms","Small businesses","Professional suites","Waiting rooms","Shared workspaces","Hallways","Commercial corridors"].map((space) => <span key={space}>{space}</span>)}</div>
          </article>
          <article className="iccSpaceGroup">
            <div className="iccSpaceGroupHead"><span className="iccSpaceGroupIcon" aria-hidden="true">◇</span><div><small>03 / FABRIC &amp; FLOOR</small><h3>Carpets, rugs &amp; furnishings</h3><p>Soft surfaces and high-use areas with different care needs.</p></div></div>
            <div className="iccSpaceChips">{["Sofas & chairs","Upholstered furniture","Area rugs","High-traffic spaces"].map((space) => <span key={space}>{space}</span>)}</div>
          </article>
        </div>
        <div className="iccSpacesFoot">
          <p>Have a home or workplace that needs attention? Tell us about your space and the service you’re looking for.</p>
          <Link className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Request a free estimate <span>↗</span></Link>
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

      <section className="iccCommercial">
        <div className="iccCommercialVisual"><img src="https://images.pexels.com/photos/13043795/pexels-photo-13043795.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=webp" alt="Commercial interior with carpeted floor" loading="lazy" /></div>
        <div className="iccCommercialCopy">
          <div className="iccEyebrow"><span /> FOR WORKPLACES &amp; BUSINESS SPACES</div>
          <h2>Professional care<br />for <em>working spaces.</em></h2>
          <p>Offices and customer-facing interiors have different foot traffic, access and scheduling needs. Tell us about your workplace to request a free estimate and discuss available appointment options for commercial carpet cleaning.</p>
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
          <div className="iccLocalPanelBottom"><strong>Carpet · Upholstery · Area Rugs · Air Ducts · Dryer Vents</strong><small>Residential &amp; commercial enquiries</small><Link href="/locations">View service areas ↗</Link></div>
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
