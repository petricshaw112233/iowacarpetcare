import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { serviceData } from "../../services-data";
import { getIowaCities,slugifyCity } from "../../lib/iowa-cities";
import { notFound } from "next/navigation";

export const revalidate=86400;
export const dynamicParams=true;
export async function generateStaticParams(){const cities=await getIowaCities();return cities.map(city=>({city:slugifyCity(city)}));}
async function findCity(slug:string){const cities=await getIowaCities();return cities.find(city=>slugifyCity(city)===slug);}
type Props={params:Promise<{city:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {city:slug}=await params;const city=await findCity(slug);
 if(!city)return {title:"Iowa Carpet Cleaning Service Areas | Iowa Carpet Care"};
 const rawTitle=`Cleaning Services in ${city}, IA | Iowa Carpet Care`;
 const title=rawTitle.length<=60?rawTitle:rawTitle.slice(0,57).trimEnd()+"...";
 const rawDescription=`Explore carpet, upholstery, area rug and commercial cleaning services in ${city}, IA. Contact Iowa Carpet Care to confirm service availability for your address.`;
 const description=rawDescription.length<=160?rawDescription:rawDescription.slice(0,157).trimEnd()+"...";
 const canonical=`/locations/${slug}`;
 return {
  title,
  description,
  alternates:{canonical},
  openGraph:{type:"website",title,description,url:`https://iowacarpetcare.com${canonical}`,siteName:"Iowa Carpet Care"},
  twitter:{card:"summary",title,description},
 };
}
export default async function CityLocationPage({params}:Props){
 const {city:slug}=await params;const city=await findCity(slug);if(!city)notFound();
 const allServices=serviceData.flatMap(category=>[{title:category.title,href:`/locations/${slug}/${category.slug}`,description:category.description,group:category.title},...category.subServices.map(service=>({title:service.title,href:`/locations/${slug}/${service.slug}`,description:service.description,group:category.title}))]);
 const otherCities=(await getIowaCities()).filter(item=>item!==city).slice(0,8);
 const faqs=[
  {q:`Do you provide carpet cleaning in ${city}, Iowa?`,a:`Iowa Carpet Care lists ${city} in its Iowa service-area directory. Contact us with your address and the service you need so our team can confirm availability and scheduling.`},
  {q:`What cleaning services can I ask about in ${city}?`,a:`You can explore carpet cleaning, upholstery and sofa cleaning, mattress cleaning, area rug cleaning, pet stain and odor treatment, and commercial carpet cleaning on this page.`},
  {q:`Can I combine carpet, sofa, and rug cleaning?`,a:`You can include multiple items in one enquiry. Share the rooms, furniture pieces, rug details, and any particular stains or concerns so the requested work can be discussed together.`},
  {q:`How do I confirm service availability for my address?`,a:`Call or email Iowa Carpet Care with your city, ZIP code, property type, and the cleaning services you are interested in. Availability and scheduling can then be confirmed.`}
 ];
 const canonical=`https://iowacarpetcare.com/locations/${slug}`;
 const serviceSchema={"@context":"https://schema.org","@type":"Service","name":`Carpet, upholstery and area rug cleaning information in ${city}, Iowa`,"serviceType":["Carpet Cleaning","Upholstery Cleaning","Area Rug Cleaning"],"areaServed":{"@type":"City","name":city,"containedInPlace":{"@type":"State","name":"Iowa"}},"provider":{"@type":"Organization","name":"Iowa Carpet Care","url":"https://iowacarpetcare.com"},"url":canonical};
 const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://iowacarpetcare.com/"},{"@type":"ListItem","position":2,"name":"Iowa Service Areas","item":"https://iowacarpetcare.com/locations"},{"@type":"ListItem","position":3,"name":city,"item":canonical}]};
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(item=>({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))};
 return <><SiteHeader/><main className="cityLocationPage">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
  <section className="cityLocationHero cityProfileHero">
   <div className="eyebrow"><span/> IOWA CARPET CARE · LOCAL SERVICE AREA</div>
   <p className="cityBreadcrumb"><Link href="/">Home</Link> / <Link href="/locations">Iowa Service Areas</Link> / {city}, Iowa</p>
   <h1>Carpet cleaning &amp; upholstery services in <em>{city}, Iowa.</em></h1>
   <p className="cityLocationLead">Iowa Carpet Care helps homeowners, property managers, and businesses explore professional carpet, upholstery, and area rug cleaning in {city}. Review the services available in our directory and contact our team to confirm options for your property and address.</p>
   <div className="serviceAreasActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div>
   <div className="cityProfileHighlights"><span><b>01</b> RESIDENTIAL CARPET CARE</span><span><b>02</b> UPHOLSTERY &amp; AREA RUGS</span><span><b>03</b> COMMERCIAL CARPET CARE</span></div>
  </section>
  <section className="cityLocationIntro cityProfileIntro"><div><div className="eyebrow"><span/> CLEANING SERVICES IN {city.toUpperCase()}</div><h2>Cleaning options for<br/><em>{city} homes &amp; businesses.</em></h2></div><p>Different properties call for different cleaning plans. Whether you are looking after family living spaces, rental interiors, office flooring, or upholstered furniture, start by selecting the service that matches the surface and the work you need done. Our team can discuss the details and confirm availability for your location.</p></section>
  <section className="cityLocationServices cityProfileServices"><div className="cityLocationSectionHead"><div className="eyebrow"><span/> SERVICES IN {city.toUpperCase()}</div><h2>Explore our cleaning services</h2><p>Select a service to view details, considerations, and options for your property in {city}.</p></div><div className="cityServiceGrid">{allServices.map((service,index)=><Link className="cityServiceCard cityProfileServiceCard" href={service.href} key={service.href}><span className="cityProfileServiceIndex">{String(index+1).padStart(2,"0")} · {service.group}</span><strong>{service.title}</strong><span>{service.description}</span><b>View service details ↗</b></Link>)}</div></section>
  <section className="cityProfileNeeds"><div className="cityLocationSectionHead"><div className="eyebrow"><span/> CLEANING FOR DIFFERENT PROPERTIES</div><h2>Support for the spaces you manage</h2></div><div className="cityProfileNeedsGrid"><article><span>01 / RESIDENTIAL</span><h3>Homes &amp; apartments</h3><p>Explore carpet, sofa, mattress, and area rug cleaning for everyday living spaces. Share the surface type and areas that need attention.</p><Link href={`/locations/${slug}/carpet-cleaning`}>Residential carpet options ↗</Link></article><article><span>02 / COMMERCIAL</span><h3>Offices &amp; workplaces</h3><p>Discuss carpeted offices, shared spaces, entrances, and customer-facing interiors. Service scope and timing can be considered around your property needs.</p><Link href={`/locations/${slug}/commercial-carpet-cleaning`}>Commercial carpet options ↗</Link></article><article><span>03 / FURNISHINGS</span><h3>Furniture &amp; rugs</h3><p>Ask about upholstery, sofas, chairs, mattresses, and area rugs. Material, construction, condition, and care instructions help determine the right approach.</p><Link href={`/locations/${slug}/upholstery-cleaning`}>Upholstery options ↗</Link></article></div></section>
  <section className="cityProfileAdvantage"><div><div className="eyebrow"><span/> THE IOWA CARPET CARE APPROACH</div><h2>Clear information.<br/><em>Careful planning.</em></h2><p>We start with the details that matter: the surface, the condition, the type of concern, and the needs of your property. Share those details with our team before arranging service.</p></div><div className="cityProfileSteps"><article><b>01</b><div><strong>Tell us about your property</strong><p>Share your {city} location, property type, and the areas that need cleaning.</p></div></article><article><b>02</b><div><strong>Choose the service</strong><p>Review the service information and explain any stains, odors, or material concerns.</p></div></article><article><b>03</b><div><strong>Confirm availability</strong><p>Our team can discuss the requested work, scheduling, and next steps with you.</p></div></article></div></section>
  <section className="nearbyLocations"><div className="eyebrow"><span/> MORE IOWA SERVICE AREAS</div><h2>Explore cleaning information in other Iowa cities</h2><p>Service pages are organized by city. Select another location to review its listed cleaning options and contact us to confirm availability for your address.</p><div className="cityServiceGrid">{otherCities.map(item=><Link className="cityServiceCard" href={`/locations/${slugifyCity(item)}`} key={item}><strong>{item}, Iowa</strong><span>Explore carpet, upholstery and rug cleaning information</span><b>View city services ↗</b></Link>)}</div><p><Link href="/locations">View the complete Iowa service-area directory ↗</Link> · <Link href="/services">Browse statewide cleaning services ↗</Link></p></section>
  <section className="cityLocationProcess cityProfileContact"><div><div className="eyebrow"><span/> REQUEST SERVICE IN {city.toUpperCase()}</div><h2>Let’s discuss your cleaning needs in {city}.</h2><p>Tell us whether you need carpet, upholstery, area rug, or commercial cleaning. Include your ZIP code and preferred timing so we can respond with the right next steps.</p><Link className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></Link></div><div className="cityLocationContact"><a href="tel:+12282279301"><span>PHONE</span><strong>+1 (228) 227-9301</strong></a><a href="mailto:info@iowacarpetcare.com"><span>EMAIL</span><strong>info@iowacarpetcare.com</strong></a></div></section>
  <section className="cityLocationFaq cityProfileFaq"><div className="eyebrow"><span/> LOCAL SERVICE QUESTIONS</div><h2>Carpet cleaning in {city}: FAQs</h2>{faqs.map(item=><details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>
  <section className="nearbyLocations cityProfileNearby"><div className="eyebrow"><span/> OTHER IOWA SERVICE AREAS</div><h2>Explore nearby Iowa communities</h2><div className="cityProfileNearbyGrid">{otherCities.map(name=><Link href={`/locations/${slugifyCity(name)}`} key={name}>{name}, IA <b>↗</b></Link>)}</div><Link className="cityProfileAllCities" href="/locations">View all 20 Iowa service areas ↗</Link></section>
 </main><SiteFooter/></>;
}
