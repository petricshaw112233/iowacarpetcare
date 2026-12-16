import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { getIowaCities, slugifyCity } from "../lib/iowa-cities";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Iowa Carpet Cleaning Service Areas | Iowa Carpet Care",
  description: "Browse Iowa Carpet Care's listed service areas across 20 Iowa cities. Explore carpet, upholstery, area rug and commercial cleaning options, then confirm availability for your address.",
  alternates: { canonical: "/locations" },
  openGraph: {
    type: "website",
    title: "Iowa Carpet Cleaning Service Areas | Iowa Carpet Care",
    description: "Browse listed Iowa Carpet Care service areas across 20 Iowa cities, with carpet, upholstery, area rug and commercial cleaning information.",
    url: "https://iowacarpetcare.com/locations",
    siteName: "Iowa Carpet Care",
  },
  twitter: { card: "summary", title: "Iowa Carpet Cleaning Service Areas | Iowa Carpet Care" },
};

export default async function IowaLocationsPage() {
  const cities = await getIowaCities();

  return (
    <>
      <SiteHeader />
      <main className="cityLocationPage">
        <section className="cityLocationHero cityProfileHero">
          <div className="eyebrow"><span /> IOWA CARPET CARE · SERVICE AREAS</div>
          <p className="cityBreadcrumb"><Link href="/">Home</Link> / Iowa Service Areas</p>
          <h1>Carpet cleaning service areas across <em>Iowa.</em></h1>
          <p className="cityLocationLead">
            Explore Iowa Carpet Care's city pages for carpet cleaning, upholstery care, area rug cleaning, and residential or commercial service information. Choose your city to review the services and share your location with our team to confirm availability.
          </p>
          <div className="serviceAreasActions">
            <a className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></a>
            <a href="tel:+12282279301">Call +1 (228) 227-9301</a>
          </div>
          <div className="cityProfileHighlights">
            <span><b>{String(cities.length).padStart(2, "0")}</b> IOWA CITY PAGES</span>
            <span><b>03</b> CORE CLEANING CATEGORIES</span>
            <span><b>HOME</b> RESIDENTIAL &amp; COMMERCIAL</span>
          </div>
        </section>

        <section className="cityLocationServices cityProfileServices">
          <div className="cityLocationSectionHead">
            <div className="eyebrow"><span /> BROWSE BY CITY</div>
            <h2>Find cleaning information in your Iowa community</h2>
            <p>Select a city to explore carpet, upholstery, area rug, and commercial cleaning options.</p>
          </div>
          <div className="cityProfileNearbyGrid">
            {cities.map((city) => (
              <Link href={"/locations/" + slugifyCity(city)} key={city}>
                {city}, Iowa <b>↗</b>
              </Link>
            ))}
          </div>
        </section>

        <section className="cityProfileNeeds">
          <div className="cityLocationSectionHead">
            <div className="eyebrow"><span /> SERVICES ACROSS IOWA</div>
            <h2>Explore the cleaning service you need</h2>
          </div>
          <div className="cityProfileNeedsGrid">
            <article>
              <span>01 / CARPET</span>
              <h3>Carpet cleaning</h3>
              <p>Explore residential and commercial carpet care, including everyday soil, traffic areas, spots, and pet-related concerns.</p>
              <Link href="/services/carpet-cleaning">Carpet cleaning services ↗</Link>
            </article>
            <article>
              <span>02 / UPHOLSTERY</span>
              <h3>Upholstery cleaning</h3>
              <p>Review cleaning considerations for sofas, sectionals, chairs, mattresses, and other upholstered furniture.</p>
              <Link href="/services/upholstery-cleaning">Upholstery services ↗</Link>
            </article>
            <article>
              <span>03 / AREA RUGS</span>
              <h3>Area rug cleaning</h3>
              <p>Learn about rug care based on fiber, backing, dyes, construction, condition, and the type of concern.</p>
              <Link href="/services/area-rug-cleaning">Area rug services ↗</Link>
            </article>
          </div>
        </section>

        <section className="cityProfileContact cityLocationProcess">
          <div>
            <div className="eyebrow"><span /> CHECK SERVICE AVAILABILITY</div>
            <h2>Not sure which service or city page to choose?</h2>
            <p>Send your city, ZIP code, property type, and the surfaces that need attention. Iowa Carpet Care can discuss the requested work and confirm availability for your address.</p>
            <Link className="primaryBtn" href="/contact-us#contact-form">Contact Iowa Carpet Care <span>↗</span></Link>
          </div>
          <div className="cityLocationContact">
            <a href="tel:+12282279301"><span>PHONE</span><strong>+1 (228) 227-9301</strong></a>
            <a href="mailto:info@iowacarpetcare.com"><span>EMAIL</span><strong>info@iowacarpetcare.com</strong></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
