import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { serviceData } from "../../services-data";
import { getIowaCities,slugifyCity } from "../../lib/iowa-cities";
import { notFound } from "next/navigation";

export const revalidate=86400;
export const dynamicParams=true;

export async function generateStaticParams(){
 const cities=await getIowaCities();
 return cities.map(city=>({city:slugifyCity(city)}));
}
async function findCity(slug:string){
 const cities=await getIowaCities();
 return cities.find(city=>slugifyCity(city)===slug);
}
type Props={params:Promise<{city:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {city:slug}=await params;
 const city=await findCity(slug);
 if(!city) return {title:"Iowa Carpet Cleaning Service Areas | Iowa Carpet Care"};
 return {
  title:`Carpet Cleaning in ${city}, Iowa | Iowa Carpet Care`,
  description:`Looking for carpet cleaning in ${city}, Iowa? Explore carpet, upholstery, sofa, mattress, area rug, stain and commercial cleaning services from Iowa Carpet Care.`,
  alternates:{canonical:`/locations/${slug}/`}
 };
}
export default async function CityLocationPage({params}:Props){
 const {city:slug}=await params;
 const city=await findCity(slug);
 if(!city) notFound();
 const allServices=serviceData.flatMap(category=>[{title:category.title,href:`/locations/${slug}/${category.slug}`,description:category.description},...category.subServices.map(service=>({title:service.title,href:`/locations/${slug}/${service.slug}`,description:service.description}))]);
 const faqs=[
  {q:`Do you offer carpet cleaning in ${city}, Iowa?`,a:`Iowa Carpet Care serves customers throughout Iowa, including ${city}. Contact us with your address and the service you need so we can discuss scheduling.`},
  {q:`What cleaning services can I request in ${city}?`,a:`You can ask about carpet cleaning, upholstery and sofa cleaning, mattress cleaning, area rug cleaning, pet stain and odor treatment, and commercial carpet cleaning.`},
  {q:`Can I request more than one service?`,a:`Yes. Tell us which rooms, furniture pieces, or rugs need attention and we can discuss the services together.`}
 ];
 return <><SiteHeader/><main className="cityLocationPage">
  <section className="cityLocationHero"><div className="eyebrow"><span/> IOWA CARPET CARE · LOCAL SERVICE AREA</div><p className="cityBreadcrumb"><Link href="/">Home</Link> / <Link href="/service-areas">Service Areas</Link> / {city}, Iowa</p><h1>Carpet &amp; upholstery cleaning in <em>{city}, Iowa.</em></h1><p className="cityLocationLead">Looking for professional cleaning care in {city}? Explore our complete range of carpet, upholstery, area rug, stain treatment, and commercial cleaning services. Contact Iowa Carpet Care to discuss your property and arrange service.</p><div className="serviceAreasActions"><Link className="primaryBtn" href="/#contact">Request a Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section>
  <section className="cityLocationIntro"><div><div className="eyebrow"><span/> CLEANING SERVICES IN {city.toUpperCase()}</div><h2>Complete cleaning services<br/><em>for {city} properties.</em></h2></div><p>From carpeted rooms and busy commercial spaces to upholstered furniture and area rugs, explore the service options below. The right cleaning approach depends on the material, condition, and type of soil or staining.</p></section>
  <section className="cityLocationServices"><div className="cityLocationSectionHead"><div className="eyebrow"><span/> ALL AVAILABLE SERVICES</div><h2>Our cleaning services in {city}</h2><p>Choose a service to learn more, or contact us to discuss several cleaning needs in one visit.</p></div><div className="cityServiceGrid">{allServices.map(service=><Link className="cityServiceCard" href={service.href} key={service.href}><strong>{service.title}</strong><span>{service.description}</span><b>Explore service ↗</b></Link>)}</div></section>
  <section className="cityLocationProcess"><div><div className="eyebrow"><span/> SIMPLE BOOKING</div><h2>Arrange cleaning in {city}.</h2><p>Tell us your location, the surfaces or furniture you want cleaned, and any particular stains or concerns. We’ll discuss the service details and scheduling with you.</p><Link className="primaryBtn" href="/#contact">Get in touch <span>↗</span></Link></div><div className="cityLocationContact"><a href="tel:+12282279301"><span>Call</span><strong>+1 (228) 227-9301</strong></a><a href="mailto:info@iowacarpetcare.com"><span>Email</span><strong>info@iowacarpetcare.com</strong></a></div></section>
  <section className="cityLocationFaq"><div className="eyebrow"><span/> COMMON QUESTIONS</div><h2>Cleaning in {city}: FAQs</h2>{faqs.map(item=><details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>
  <section className="nearbyLocations"><div className="eyebrow"><span/> MORE IOWA COMMUNITIES</div><h2>Explore other Iowa service areas</h2><Link href="/service-areas">View all 20 major Iowa cities ↗</Link></section>
 </main><SiteFooter/></>;
}
