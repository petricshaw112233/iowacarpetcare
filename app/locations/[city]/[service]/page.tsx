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
type PageData = {
  city: string;
  service: (typeof serviceData)[number];
  title: string;
  description: string;
  detail: string;
  benefits: string[];
  isSubService: boolean;
};

async function getPageData(citySlug: string, serviceSlug: string): Promise<PageData | null> {
  const cities = await getIowaCities();
  const city = cities.find((item) => slugifyCity(item) === citySlug);
  if (!city) return null;

  for (const category of serviceData) {
    if (category.slug === serviceSlug) {
      return {
        city,
        service: category,
        title: category.title,
        description: category.description,
        detail: category.intro,
        benefits: [
          "Service information for homes and businesses",
          "Guidance based on the surface, material, and condition",
          "A chance to discuss the scope and availability for your address",
        ],
        isSubService: false,
      };
    }
    const sub = category.subServices.find((item) => item.slug === serviceSlug);
    if (sub) return { city, service: category, title: sub.title, description: sub.description, detail: sub.detail, benefits: sub.benefits, isSubService: true };
  }
  return null;
}

export async function generateStaticParams() {
  const cities = await getIowaCities();
  return cities.flatMap((city) => serviceData.flatMap((category) => [
    { city: slugifyCity(city), service: category.slug },
    ...category.subServices.map((sub) => ({ city: slugifyCity(city), service: sub.slug })),
  ]));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const data = await getPageData(citySlug, serviceSlug);
  if (!data) return { title: "Iowa Cleaning Services | Iowa Carpet Care", robots: { index: false, follow: true } };

  const rawTitle = `${data.title} in ${data.city}, IA | Iowa Carpet Care`;
  const title = rawTitle.length<=60?rawTitle:rawTitle.slice(0,57).trimEnd()+"...";
  const rawDescription = `Need ${data.title.toLowerCase()} in ${data.city}, IA? Review service details and care considerations for your home or business, then contact Iowa Carpet Care to confirm address availability.`;
  const description = rawDescription.length<=160?rawDescription:rawDescription.slice(0,157).trimEnd()+"...";
  const canonical = `/locations/${citySlug}/${serviceSlug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description,
      url: `https://iowacarpetcare.com${canonical}`,
      siteName: "Iowa Carpet Care",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function makeFaqs(data: PageData) {
  return [
    {
      question: `Do you offer ${data.title.toLowerCase()} in ${data.city}, Iowa?`,
      answer: `Iowa Carpet Care provides information about ${data.title.toLowerCase()} for ${data.city}, Iowa. Contact the team with your ZIP code and property details to confirm whether the requested service is available for your address.`,
    },
    {
      question: `What information should I share before arranging ${data.title.toLowerCase()}?`,
      answer: `Share the surface or item, approximate size or quantity, material or care-label details if known, and any stains, odors, or areas of concern. Mention previous cleaning attempts so the service requirements can be discussed accurately.`,
    },
    {
      question: `Can cleaning remove every stain or odor?`,
      answer: `No cleaning result can be guaranteed for every stain or odor. Outcomes depend on the source and age of the issue, the material, condition, and any previous treatment. Discuss problem areas before service so expectations can be realistic.`,
    },
    {
      question: `How can I request a quote in ${data.city}?`,
      answer: `Use the contact form or call +1 (228) 227-9301. Include your city or ZIP code, property type, the service you need, and any details that may affect the work. Availability and scope can then be discussed.`,
    },
  ];
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params;
  const data = await getPageData(citySlug, serviceSlug);
  if (!data) notFound();

  const related = data.service.subServices.filter((item) => item.slug !== serviceSlug);
  const faqs = makeFaqs(data);
  const canonical = `https://iowacarpetcare.com/locations/${citySlug}/${serviceSlug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${data.title} in ${data.city}, Iowa`,
    serviceType: data.title,
    description: data.description,
    areaServed: { "@type": "City", name: data.city, containedInPlace: { "@type": "State", name: "Iowa" } },
    provider: { "@type": "Organization", name: "Iowa Carpet Care", url: "https://iowacarpetcare.com" },
    url: canonical,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://iowacarpetcare.com/" },
      { "@type": "ListItem", position: 2, name: "Iowa Service Areas", item: "https://iowacarpetcare.com/locations" },
      { "@type": "ListItem", position: 3, name: data.city, item: `https://iowacarpetcare.com/locations/${citySlug}` },
      { "@type": "ListItem", position: 4, name: data.title, item: canonical },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <>
    <SiteHeader />
    <main className="cityLocationPage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="cityLocationHero">
        <div className="eyebrow"><span /> IOWA CARPET CARE · LOCAL CLEANING SERVICE</div>
        <p className="cityBreadcrumb"><Link href="/">Home</Link> / <Link href="/locations">Iowa Service Areas</Link> / <Link href={`/locations/${citySlug}`}>{data.city}, Iowa</Link> / {data.title}</p>
        <h1>{data.title} in <em>{data.city}, Iowa.</em></h1>
        <p className="cityLocationLead">{data.description} Explore the service considerations below, then contact Iowa Carpet Care to discuss your property, the material or surface involved, and availability for your address in {data.city}.</p>
        <div className="serviceAreasActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div>
      </section>

      <section className="cityLocationIntro">
        <div><div className="eyebrow"><span /> {data.city.toUpperCase()} · SERVICE DETAILS</div><h2>{data.title} planned around<br /><em>your property and its needs.</em></h2></div>
        <p>{data.detail} The appropriate service approach depends on the material, condition, size of the area, and the issue you want addressed. Share these details before arranging a visit so the scope and expectations can be discussed.</p>
      </section>

      <section className="cityLocationServices">
        <div className="cityLocationSectionHead"><div className="eyebrow"><span /> WHEN TO CONSIDER THIS SERVICE</div><h2>What may need attention?</h2><p>{data.title} enquiries can involve different materials, property types, and cleaning concerns. These are useful details to discuss with the team.</p></div>
        <div className="cityServiceGrid">{data.benefits.map((benefit, index) => <article className="cityServiceCard" key={benefit}><span className="cityProfileServiceIndex">0{index + 1} · SERVICE CONSIDERATION</span><strong>{benefit}</strong><span>Describe the specific area or item and share any care instructions or previous treatment details.</span></article>)}</div>
      </section>

      <section className="cityProfileNeeds">
        <div className="cityLocationSectionHead"><div className="eyebrow"><span /> PLAN BEFORE YOU BOOK</div><h2>Details that help us understand the job</h2></div>
        <div className="cityProfileNeedsGrid">
          <article><span>01 / MATERIAL</span><h3>Identify the surface</h3><p>Share the carpet fiber, upholstery fabric, rug construction, or care-label information if you know it. Different materials can have different cleaning requirements.</p></article>
          <article><span>02 / CONDITION</span><h3>Describe the concern</h3><p>Point out visible spots, odors, high-traffic areas, wear, or damage. Explain what caused the issue and whether you have tried any products already.</p></article>
          <article><span>03 / PROPERTY</span><h3>Explain the space</h3><p>Tell us whether the request is for a home, apartment, rental property, office, or another space in {data.city}. Approximate room count and access details are useful.</p></article>
        </div>
      </section>

      <section className="cityProfileAdvantage">
        <div><div className="eyebrow"><span /> HOW TO GET STARTED IN {data.city.toUpperCase()}</div><h2>A clear enquiry.<br /><em>A considered next step.</em></h2><p>Providing accurate details helps the team understand the request. Service availability and scheduling are confirmed for the specific address rather than assumed from a city listing.</p></div>
        <div className="cityProfileSteps">
          <article><b>01</b><div><strong>Share your location</strong><p>Provide your {data.city} ZIP code and property type.</p></div></article>
          <article><b>02</b><div><strong>Describe the service</strong><p>Tell us which rooms or items need attention and what concerns you have.</p></div></article>
          <article><b>03</b><div><strong>Confirm the details</strong><p>Discuss availability, scope, preparation, and the next step with our team.</p></div></article>
        </div>
      </section>

      {related.length > 0 && <section className="cityLocationServices">
        <div className="cityLocationSectionHead"><div className="eyebrow"><span /> RELATED SERVICES</div><h2>More {data.service.title.toLowerCase()} options in {data.city}</h2><p>Explore related cleaning information before deciding which service best matches your needs.</p></div>
        <div className="cityServiceGrid">{related.map((item) => <Link className="cityServiceCard" href={`/locations/${citySlug}/${item.slug}`} key={item.slug}><strong>{item.title}</strong><span>{item.description}</span><b>Explore service ↗</b></Link>)}</div>
      </section>}

      <section className="cityLocationProcess">
        <div><div className="eyebrow"><span /> REQUEST {data.title.toUpperCase()} IN {data.city.toUpperCase()}</div><h2>Talk through your cleaning requirements.</h2><p>Use the contact form to share your city or ZIP code, property type, service needs, and preferred timing. You can also call or email the team directly.</p><Link className="primaryBtn" href="/contact-us#contact-form">Request a Quote <span>↗</span></Link><p><Link href={`/locations/${citySlug}`}>View all cleaning services in {data.city} ↗</Link> · <Link href={`/services/${data.service.slug}`}>Explore {data.service.title} in Iowa ↗</Link></p></div>
        <div className="cityLocationContact"><a href="tel:+12282279301"><span>PHONE</span><strong>+1 (228) 227-9301</strong></a><a href="mailto:info@iowacarpetcare.com"><span>EMAIL</span><strong>info@iowacarpetcare.com</strong></a></div>
      </section>

      <section className="cityLocationFaq cityProfileFaq">
        <div className="eyebrow"><span /> LOCAL SERVICE QUESTIONS</div><h2>{data.title} in {data.city}: FAQs</h2>
        {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <section className="nearbyLocations"><div className="eyebrow"><span /> EXPLORE THIS SERVICE AREA</div><h2>More cleaning options in {data.city}</h2><p>Compare the available service categories for your property.</p><Link href={`/locations/${citySlug}`}>View {data.city} service area ↗</Link></section>
    </main>
    <SiteFooter />
  </>;
}
