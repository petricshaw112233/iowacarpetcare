import Link from "next/link";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findService, serviceData } from "../../services-data";
type Props={params:Promise<{slug:string[]}>};
export function generateStaticParams(){return serviceData.flatMap(s=>[{slug:[s.slug]},...s.subServices.map(x=>({slug:[s.slug,x.slug]}))]);}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug[0]);
  if (!service) return { title: "Cleaning Services | Iowa Carpet Care" };
  const sub = slug.length > 1 ? service.subServices.find((item) => item.slug === slug[1]) : undefined;
  if (slug.length > 1 && !sub) return { title: "Cleaning Services | Iowa Carpet Care" };
  const title = (sub ? sub.title : service.title) + " in Iowa | Iowa Carpet Care";
  const description = sub
    ? `${sub.title} in Iowa for homes and businesses. ${sub.description} Contact Iowa Carpet Care to discuss materials, condition, and service availability.`
    : `${service.title} in Iowa for residential and commercial properties. ${service.description} Explore related services and request information from Iowa Carpet Care.`;
  const canonical = "/services/" + slug.join("/");
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description,
      url: "https://iowacarpetcare.com" + canonical,
      siteName: "Iowa Carpet Care",
      images: [{ url: service.image, alt: service.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [service.image] },
  };
}
export default async function ServicePage({params}:Props){const {slug}=await params;const service=findService(slug[0]);if(!service)notFound();const sub=slug.length>1?service.subServices.find(x=>x.slug===slug[1]):undefined;if(slug.length>1&&!sub)notFound();const isCarpet=service.slug==="carpet-cleaning";
const isUpholstery=service.slug==="upholstery-cleaning";
const serviceDetails=isCarpet?{
  sectionTitle:"A closer look at carpet care",
  intro:"Carpet cleaning needs can vary from one room to another. Fiber type, pile, backing, foot traffic, and the history of spills all help determine what should be discussed before a cleaning visit.",
  cards:[["Everyday rooms","Living rooms, bedrooms, stairs, and hallways can collect tracked-in soil and everyday debris. Tell us which rooms see the most use."],["Spots and traffic lanes","Entrances, walkways, and areas around furniture may show soil differently. Point out visible marks and explain what caused them, if known."],["Homes with pets","Pet accidents can affect carpet fibers and sometimes the backing. Share whether the issue is recent, recurring, or has been treated before."]],
  steps:[["Review the space","Identify rooms, carpet type, access, and the areas that need attention."],["Discuss problem areas","Point out stains, odors, traffic lanes, and any products already used."],["Consider the material","The carpet fiber, backing, condition, and care guidance help shape suitable options."],["Confirm expectations","Discuss the scope, preparation, and what can realistically be expected from the service."]],
  careTitle:"Keeping carpets in better condition between visits",
  care:["Vacuum regularly using equipment appropriate for the carpet pile and manufacturer guidance.","Blot fresh spills gently with a clean, absorbent cloth; avoid rubbing the spot deeper into the fibers.","Use only cleaning products labelled as suitable for your carpet type, and test products in an inconspicuous area when appropriate.","Place suitable mats at entrances and address tracked-in dirt before it spreads through the home."]
}:isUpholstery?{
  sectionTitle:"A closer look at upholstery care",
  intro:"Furniture fabrics differ in fiber content, dye, texture, backing, and construction. A careful service discussion starts with the item's care label and a clear description of its condition.",
  cards:[["Sofas and sectionals","Large seating areas have multiple cushions, seams, and contact points. Share the approximate size and the areas that receive the most use."],["Chairs and dining seats","Armrests, seat pads, and backs may show different types of wear or staining. Let us know how many pieces need attention."],["Fabric and care labels","Some textiles are sensitive to moisture, heat, or agitation. Provide the care code or manufacturer instructions whenever available."]],
  steps:[["Identify each item","List the furniture pieces, approximate sizes, and upholstery materials if known."],["Point out concerns","Describe spills, marks, odors, worn areas, and any previous spot treatments."],["Review care guidance","Check labels and discuss fabric sensitivities before a method is selected."],["Plan the visit","Confirm which pieces are included and how the space should be prepared."]],
  careTitle:"Simple upholstery care between professional visits",
  care:["Vacuum fabric furniture with a suitable upholstery attachment when the care instructions allow it.","Blot spills promptly with a clean cloth and avoid aggressive scrubbing.","Check the manufacturer's cleaning code before applying water or a household product.","Keep removable cushions in their recommended positions and rotate them only when the manufacturer allows it."]
}:{
  sectionTitle:"A closer look at area rug care",
  intro:"Rugs can be made from wool, cotton, synthetic fibers, natural materials, or blends, with different dyes, backings, fringes, and construction methods. Those details matter when discussing cleaning options.",
  cards:[["Everyday area rugs","Common living spaces and entry rugs can collect dust, grit, and spills. Share the dimensions, fiber, and condition of the rug."],["Wool and natural fibers","Natural fibers may respond differently to moisture and cleaning products. Mention the fiber and any care information you have."],["Decorative and patterned rugs","Older, handwoven, Oriental, and Persian rugs may need additional consideration for dyes, fringe, and construction."]],
  steps:[["Describe the rug","Share its size, fiber, construction, backing, and any available care label."],["Explain the concern","Point out stains, odors, color changes, fringe damage, or previous cleaning attempts."],["Consider rug sensitivities","Fiber, dye stability, age, and backing help determine which options should be discussed."],["Agree on the scope","Confirm which rug or rugs need attention and what the service discussion will cover."]],
  careTitle:"Helping area rugs stay presentable between visits",
  care:["Vacuum in a direction and with a setting suitable for the rug's pile and construction.","Rotate rugs when appropriate to distribute everyday wear and sunlight exposure.","Blot fresh spills carefully and avoid rubbing, soaking, or using untested chemicals.","Use a suitable rug pad recommended for the rug and floor surface."]
};

const guideTitle=sub ? "What to know about "+sub.title.toLowerCase() : "A practical guide to "+service.title.toLowerCase();
const guideParagraphs=isCarpet?[
"Carpet is exposed to foot traffic, dust, tracked-in debris, food and drink spills, and the everyday activity of a busy household. Soil can collect in the pile and become more noticeable in hallways, entrances, family rooms, and other frequently used areas. A thoughtful cleaning plan starts by understanding the carpet type, its current condition, and the areas that need the most attention.",
"Before arranging carpet cleaning, make a note of visible spots, pet-related accidents, worn traffic lanes, and any areas that have been treated with household products. Sharing this information helps set realistic expectations and allows the cleaning approach to be considered in relation to the carpet fiber, backing, and manufacturer care guidance.",
"Not every mark responds in the same way. The age and source of a stain, previous cleaning attempts, dye stability, and carpet construction can all affect the result. Some discoloration or wear may be permanent, so it is important to discuss problem areas before service rather than assume every spot can be completely removed.",
"To help maintain carpets between professional visits, vacuum regularly with equipment suitable for the carpet, address fresh spills promptly by blotting rather than rubbing, and use products only when they are appropriate for the fiber. Avoid over-wetting the carpet and follow manufacturer recommendations for routine care."
]:isUpholstery?[
"Upholstered furniture is used throughout the day and can collect dust, body oils, food crumbs, drink spills, and marks from regular contact. Sofas and chairs also contain different fabrics, seams, cushion fillings, and construction details. The right cleaning conversation begins with identifying the upholstery material and checking any care label or manufacturer instructions.",
"Fabric codes and fiber type matter. A method suitable for one textile may be unsuitable for another, and some materials can be sensitive to moisture, heat, agitation, or particular cleaning solutions. If a care label is available, keep it nearby. If the fabric is delicate, vintage, or has special finishes, mention that before service is planned.",
"Preparation can make the visit more straightforward. Remove loose personal items, point out stains and high-use areas, and explain whether a mark is recent or has been treated before. Be realistic about older stains, fading, abrasion, and wear: cleaning can address some soil and spots, but it cannot restore damaged fibers or reverse color loss.",
"Between cleanings, vacuum fabric furniture using an upholstery attachment when appropriate, rotate or rearrange removable cushions if the manufacturer allows it, and deal with fresh spills using the care instructions for the fabric. Avoid applying general-purpose household cleaners without checking that they are safe for the upholstery."
]:[
"Area rugs vary widely in fiber, weave, pile height, backing, dyes, age, and construction. A small synthetic rug and a hand-knotted wool rug should not automatically receive the same treatment. Before cleaning, identify the material if possible, check any care label, and share details about fringe, backing, color changes, stains, and previous cleaning.",
"Special attention is useful for wool, natural fibers, Oriental and Persian rugs, and older decorative pieces. Dye stability, shrinkage risk, fringe condition, and the rug's construction can influence which methods are appropriate. If you are unsure about the material or origin, photographs and any available purchase or care information can help start the conversation.",
"Spills and pet accidents can affect more than the visible surface, depending on the rug's pile and backing. Explain what caused the mark, how long it has been present, and whether a household product has already been used. Previous treatments can change how a stain responds, so sharing that history is more useful than trying several products at home.",
"For everyday maintenance, vacuum in a way that suits the rug's pile and construction, rotate it when appropriate to distribute wear, and use a rug pad recommended for the floor and rug type. Blot fresh spills carefully and avoid aggressive scrubbing, excess moisture, or untested chemicals."
];
const faqItems=[
{q:"How do I choose the right "+(sub?.title??service.title)+" option?",a:"Start with the surface or item that needs attention, its material, the size of the area, and the issue you want addressed. Share any care-label details and describe stains or previous treatments so the service can be discussed accurately."},
{q:"Should I mention stains or previous cleaning attempts?",a:"Yes. Tell us what caused the stain if known, when it happened, and which products or methods have already been tried. This information helps set appropriate expectations and avoid unsuitable repeat treatments."},
{q:"Can every stain or odor be completely removed?",a:"No cleaning service can guarantee removal of every stain or odor. Results depend on the material, cause, age, previous treatments, and whether the fibers or backing have been permanently affected."}
];
return <><SiteHeader /><main className="servicePage">
<div className="servicePageTop"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{sub?.title??service.title}</span></div>
<section className="servicePageHero"><div className="servicePageCopy"><div className="eyebrow"><span/> IOWA CARPET CARE SERVICES</div><h1>{sub?.title??service.title}</h1><p className="servicePageLead">{sub?.description??service.intro}</p><p className="servicePageDescription">{sub?.detail??service.description}</p><div className="servicePageActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Free Quote <span>→</span></Link><Link className="serviceBackLink" href="/services">Explore all services</Link></div></div><div className="servicePageImage"><img src={service.image} alt={service.alt}/></div></section>
{sub?<><section className="serviceDetailSection"><div className="eyebrow"><span/> WHAT TO EXPECT</div><h2>Care that starts with <em>the details.</em></h2><div className="serviceBenefitGrid">{sub.benefits.map((b,i)=><article key={b}><span>0{i+1}</span><h3>{b}</h3><p>We discuss the material, condition, and areas that need attention before recommending a suitable service.</p></article>)}</div></section><section className="relatedServiceSection"><div><div className="eyebrow"><span/> MORE IN THIS CATEGORY</div><h2>Explore related <em>services.</em></h2></div><div className="relatedServiceGrid">{service.subServices.filter(x=>x.slug!==sub.slug).slice(0,4).map(x=><Link href={`/services/${service.slug}/${x.slug}`} key={x.slug}><span>{x.title}</span><b>↗</b></Link>)}</div></section></>:<section className="subServiceSection"><div className="sectionHeading"><div><div className="eyebrow"><span/> EXPLORE YOUR OPTIONS</div><h2>Choose the care<br/><em>you need.</em></h2></div><p>Each service has its own considerations. Select an option to learn more about the cleaning and care it covers.</p></div><div className="subServiceGrid">{service.subServices.map((x,i)=><Link className="subServiceCard" href={`/services/${service.slug}/${x.slug}`} key={x.slug}><span className="subServiceNumber">0{i+1}</span><h3>{x.title}</h3><p>{x.description}</p><span className="subServiceLink">Explore service <b>↗</b></span></Link>)}</div></section>}
<section className="serviceOverviewSection"><div className="eyebrow"><span/> SERVICE DETAILS</div><h2>{serviceDetails.sectionTitle}</h2><p className="serviceOverviewIntro">{serviceDetails.intro}</p><div className="serviceOverviewGrid">{serviceDetails.cards.map((item,i)=><article key={item[0]}><span>0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div></section>
<section className="serviceProcessSection"><div className="eyebrow"><span/> HOW TO PLAN YOUR SERVICE</div><h2>A clear process, <em>from the first conversation.</em></h2><div className="serviceProcessGrid">{serviceDetails.steps.map((item,i)=><article key={item[0]}><span>0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div></section>
<section className="serviceCareSection"><div><div className="eyebrow"><span/> BETWEEN PROFESSIONAL VISITS</div><h2>{serviceDetails.careTitle}</h2><p>Everyday maintenance can help manage routine soil and keep you aware of changes in the material. Always follow product labels and the manufacturer's care instructions.</p></div><ul>{serviceDetails.care.map(item=><li key={item}>{item}</li>)}</ul></section>
<section className="serviceGuideSection">
  <div className="eyebrow"><span/> HELPFUL CLEANING INFORMATION</div>
  <h2>{guideTitle}</h2>
  <div className="serviceGuideCopy">{guideParagraphs.map((p,i)=><p key={i}>{p}</p>)}</div>
  <div className="serviceGuideChecklist"><h3>What to share before booking</h3><ul><li>The type of carpet, furniture fabric, or rug fiber, if known.</li><li>The approximate size or number of rooms and items.</li><li>Where stains, odors, or heavily used areas are located.</li><li>Any care-label instructions or products previously used.</li></ul></div>
</section>
<section className="serviceFaqSection"><div className="eyebrow"><span/> COMMON QUESTIONS</div><h2>Questions about {sub?.title??service.title.toLowerCase()}</h2><div className="serviceFaqGrid">{faqItems.map(item=><article key={item.q}><h3>{item.q}</h3><p>{item.a}</p></article>)}</div></section>
<section className="servicePageCta"><div><div className="eyebrow"><span/> READY TO GET STARTED?</div><h2>Let’s find the right care<br/><em>for your space.</em></h2><p>Tell us what needs cleaning and we’ll help you discuss the next step.</p></div><Link className="lightBtn" href="/contact-us#contact-form">Get a Free Quote <span>↗</span></Link></section></main><SiteFooter /></>}