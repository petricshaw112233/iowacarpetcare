import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/site-header";
import SiteFooter from "../../../components/site-footer";
import { serviceData } from "../../../services-data";
import { getIowaCities, slugifyCity } from "../../../lib/iowa-cities";
import { notFound } from "next/navigation";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ city: string; service: string }> };
async function getPageData(citySlug: string, serviceSlug: string) {
  const cities = await getIowaCities();
  const city = cities.find((item) => slugifyCity(item) === citySlug);
  if (!city) return null;
  for (const category of serviceData) {
    if (category.slug === serviceSlug) return { city, service: category, title: category.title, description: category.description, detail: category.intro, benefits: ["Service information tailored to your property", "Discuss material, condition, and areas of concern", "Ask about availability in your area"] };
    const sub = category.subServices.find((item) => item.slug === serviceSlug);
    if (sub) return { city, service: category, title: sub.title, description: sub.description, detail: sub.detail, benefits: sub.benefits };
  }
  return null;
}
export async function generateStaticParams() {
  const cities = await getIowaCities();
  return cities.flatMap((city) => serviceData.flatMap((category) => [
    { city: slugifyCity(city), service: category.slug },
    ...category.subServices.map((sub) => ({ city: slugifyCity(city), service: sub.slug }))
  ]));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const data = await getPageData(citySlug, serviceSlug);
  if (!data) return { title: "Cleaning Service | Iowa Carpet Care" };
  return {
    title: `${data.title} in ${data.city}, IA`,
    description: `${data.title} information for homes and businesses in ${data.city}, Iowa. Contact Iowa Carpet Care to discuss materials, cleaning needs, and availability.`,
    alternates: { canonical: `/locations/${citySlug}/${serviceSlug}` }
  };
}
export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params;
  const data = await getPageData(citySlug, serviceSlug);
  if (!data) notFound();
  const related = data.service.subServices.filter((item) => item.slug !== serviceSlug);
  return <><SiteHeader /><main className="cityLocationPage">
    <section className="cityLocationHero">
      <div className="eyebrow"><span /> IOWA CARPET CARE · LOCAL CLEANING SERVICE</div>
      <p className="cityBreadcrumb"><Link href="/">Home</Link> / <Link href="/service-areas">Service Areas</Link> / <Link href={`/locations/${citySlug}`}>{data.city}, Iowa</Link> / {data.title}</p>
      <h1>{data.title} in <em>{data.city}, Iowa.</em></h1>
      <p className="cityLocationLead">{data.description} Contact Iowa Carpet Care to discuss your property, the surface or material involved, and service availability in {data.city}.</p>
      <div className="serviceAreasActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div>
    </section>
    <section className="cityLocationIntro"><div><div className="eyebrow"><span /> {data.city.toUpperCase()} · SERVICE DETAILS</div><h2>Cleaning planned around<br /><em>your {data.title.toLowerCase()} needs.</em></h2></div><p>{data.detail} The appropriate method depends on the material, condition, and cleaning requirements. Share these details before arranging a visit.</p></section>
    <section className="cityLocationServices"><div className="cityLocationSectionHead"><div className="eyebrow"><span /> WHAT TO EXPECT</div><h2>Discuss your cleaning needs</h2></div><div className="cityServiceGrid">{data.benefits.map((benefit) => <article className="cityServiceCard" key={benefit}><strong>{benefit}</strong><span>We’ll discuss the details with you before confirming the right service approach.</span></article>)}</div></section>
    {related.length > 0 && <section className="cityLocationServices"><div className="cityLocationSectionHead"><div className="eyebrow"><span /> RELATED SERVICES</div><h2>More {data.service.title.toLowerCase()} options in {data.city}</h2></div><div className="cityServiceGrid">{related.map((item) => <Link className="cityServiceCard" href={`/locations/${citySlug}/${item.slug}`} key={item.slug}><strong>{item.title}</strong><span>{item.description}</span><b>Explore service ↗</b></Link>)}</div></section>}
    <section className="cityLocationProcess"><div><div className="eyebrow"><span/> SERVING {data.city.toUpperCase()}</div><h2>Arrange {data.title.toLowerCase()} in {data.city}.</h2><p>Tell us the area or items that need attention and any specific stains, odors, or concerns. We can discuss service details and availability.</p><Link className="primaryBtn" href="/contact-us#contact-form">Get in touch <span>↗</span></Link></div><div className="cityLocationContact"><a href="tel:+12282279301"><span>Call</span><strong>+1 (228) 227-9301</strong></a><a href="mailto:info@iowacarpetcare.com"><span>Email</span><strong>info@iowacarpetcare.com</strong></a></div></section>
    <section className="nearbyLocations"><div className="eyebrow"><span/> MORE LOCAL OPTIONS</div><h2>Explore all services in {data.city}</h2><Link href={`/locations/${citySlug}`}>View {data.city} service area ↗</Link></section>
  </main><SiteFooter /></>;
}
