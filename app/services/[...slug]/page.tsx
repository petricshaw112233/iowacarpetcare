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
  const title = sub ? `${sub.title} in Iowa | Iowa Carpet Care` : `${service.title} in Iowa | Iowa Carpet Care`;
  const description = sub
    ? `${sub.title} in Iowa for homes and businesses. ${sub.description} Ask Iowa Carpet Care about the right care for your material and confirm availability.`
    : `${service.title.toLowerCase()} in Iowa for residential and commercial properties. ${service.description} Explore service details and contact Iowa Carpet Care to discuss your needs.`;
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
if (sub) {
  const focusedGuides: Record<string, string[]> = {
    "residential-carpet-cleaning": [
      "Residential carpet cleaning enquiries often involve living rooms, bedrooms, stairs, hallways, and family spaces. Before arranging service, make a note of the rooms involved, approximate carpeted area, fiber type if known, and the places where everyday foot traffic is most noticeable.",
      "Households may have different concerns, including tracked-in soil, food and drink spills, pet accidents, or visible traffic lanes. Explain what caused each mark, how long it has been present, and whether you have already used a spot cleaner. Previous products can affect how a stain responds.",
      "Prepare by moving small breakable items and personal belongings from the areas being discussed, securing pets, and following any preparation instructions provided when the service is arranged. Keep manufacturer care instructions available and avoid applying additional chemicals immediately before a professional assessment.",
      "Cleaning outcomes vary with carpet fiber, backing, age, wear, stain source, and previous treatment. Some discoloration, fading, or physical damage cannot be reversed by cleaning, so identify these areas before service and agree on realistic expectations."
    ],
    "commercial-carpet-cleaning": [
      "Commercial carpet cleaning needs depend on the type of workplace, carpeted floor area, daily foot traffic, access arrangements, and business operating hours. Offices, reception areas, corridors, meeting rooms, and customer-facing spaces can have different cleaning priorities.",
      "When requesting information, share the approximate square footage, number of rooms or floors, carpet condition, access restrictions, and whether the work needs to be planned around staff or customers. Identify high-traffic lanes and any visible spills or recurring concerns.",
      "A practical service discussion should cover the areas included, furniture or equipment that may need moving, entry arrangements, and the timing that works for the business. Do not assume every commercial carpet or backing can use the same cleaning method.",
      "Drying expectations and results depend on the carpet construction, soil level, cleaning process, ventilation, and indoor conditions. Discuss access and re-entry expectations before arranging work, especially in spaces that need to remain operational."
    ],
    "pet-stain-and-odor-treatment": [
      "Pet accidents can affect carpet pile, backing, and sometimes the material beneath the carpet. The visible spot does not always show the full extent of the affected area, particularly when liquid has spread or a previous treatment has changed the appearance.",
      "Share whether the accident is recent or recurring, the approximate location, the type of pet accident if known, and whether you have used enzyme cleaners, deodorizers, or other products. Avoid layering multiple household chemicals because residues can complicate further treatment.",
      "Odor treatment depends on the source, how far it has penetrated, the carpet and backing materials, and whether the affected area has dried or been treated before. A surface clean may not resolve an issue that has reached the backing or subfloor.",
      "No service can promise complete removal in every case. Persistent odor, discoloration, or damaged backing may require additional assessment. Point out all known affected areas so the scope and realistic expectations can be discussed."
    ],
    "carpet-spot-and-stain-treatment": [
      "Carpet spot and stain treatment starts with identifying the substance, carpet fiber, and age of the mark. Food, drinks, oils, ink, mud, and other spills can respond differently, so the source of a stain is useful information when known.",
      "Blot fresh liquid spills gently with a clean, absorbent cloth rather than rubbing. Avoid hot water, aggressive brushing, or combining cleaning products unless the carpet manufacturer specifically recommends them. Record any product already applied.",
      "Older stains may have bonded with fibers, altered carpet dye, or attracted soil after an earlier cleaning attempt. Some marks are permanent discoloration rather than removable soil, so an assessment should distinguish cleaning opportunities from fiber or dye damage.",
      "Share a photograph, the approximate date of the spill, the substance involved, and any previous treatment. These details help the team discuss appropriate options and avoid promising that every stain can be completely removed."
    ],
    "deep-carpet-cleaning": [
      "Deep carpet cleaning is often considered when routine vacuuming no longer addresses embedded soil, traffic lanes, or a general buildup in frequently used rooms. The carpet's fiber, pile, backing, and condition should be identified before selecting a cleaning approach.",
      "Describe the areas that receive the most foot traffic, the approximate age of the carpet, visible spots, pet-related concerns, and any previous professional or rental-machine cleaning. Residue from earlier products can affect the next cleaning process.",
      "Preparation may include removing small items, clearing access to the carpeted rooms, and identifying furniture that cannot be moved. Follow the instructions provided for your specific appointment rather than assuming all rooms require the same preparation.",
      "A deeper clean can address some embedded soil, but it cannot restore worn pile, reverse fading, or repair damaged fibers. Results and drying time depend on the material, soil level, method, ventilation, and indoor conditions."
    ],
    "sofa-cleaning": [
      "Sofas collect everyday dust, body oils, food crumbs, pet hair, and spills across seat cushions, arms, backs, and seams. Fabric type and manufacturer care instructions determine which cleaning options should be considered.",
      "Check the upholstery care code and share it when requesting service. Codes such as W, S, WS, or X indicate different care limitations; a method suitable for water-cleanable fabric may be unsuitable for solvent-only or vacuum-only materials.",
      "Before service, remove loose items, point out stains and heavily used cushions, and explain any products already applied. Avoid saturating cushions or using a general household cleaner without confirming it is suitable for the fabric.",
      "Cleaning can improve some removable soil and marks, but it cannot reverse fabric fading, abrasion, pilling, weakened seams, or permanent dye changes. Results depend on the textile, stain history, and previous care."
    ],
    "sectional-couch-cleaning": [
      "Sectional couches contain multiple seating sections, cushions, corners, and fabric panels. Their size and layout can make it useful to plan the work by section and identify the cushions or contact areas that receive the most use.",
      "Share the sectional configuration, approximate dimensions, number of seats, fabric or care-code information, and whether cushions are fixed or removable. Mention access constraints such as narrow hallways, stairs, or limited room around the furniture.",
      "Identify spills, pet-related marks, body-oil buildup, and any previous spot treatments. Different panels may have different levels of wear or staining, and the same product should not be applied to every fabric without checking its care instructions.",
      "Cleaning results depend on fabric construction, dye stability, cushion condition, and stain history. Discuss any delicate trims, leather sections, decorative finishes, or manufacturer restrictions before arranging service."
    ],
    "armchair-and-chair-cleaning": [
      "Armchairs and upholstered chairs can collect soil on armrests, seat pads, headrests, and the areas where hands make regular contact. The frame style, fabric, seams, and cushion construction all influence how the item should be cared for.",
      "List the number and type of chairs, identify the upholstery material or care code if available, and point out stains, worn areas, or loose trim. Accent chairs and older pieces may have delicate finishes that need to be discussed in advance.",
      "Vacuum loose dust with a suitable upholstery attachment only when the fabric instructions allow it. Avoid soaking the seat or applying household stain removers before confirming they are compatible with the textile.",
      "Some marks may be permanent because of dye loss, abrasion, or fabric wear rather than removable soil. Share the item's age and any previous cleaning attempts so expectations can be discussed before service."
    ],
    "dining-chair-cleaning": [
      "Dining chair upholstery is exposed to food crumbs, drink spills, cooking oils, and frequent contact. Seat pads and chair backs may be made from different materials, so identify whether the chairs are fabric, leather, vinyl, or a combination before discussing cleaning.",
      "Count the chairs, describe whether the seats are fixed or removable, and share any available fabric label or manufacturer care code. Point out the specific stains and explain whether they are recent, dried, or have been treated with a household product.",
      "For fresh spills, gently remove loose food and blot liquid without rubbing it into the upholstery. Avoid using dish soap, bleach, or multipurpose sprays unless the chair manufacturer confirms they are suitable for the material.",
      "Older food stains, oil marks, dye transfer, and worn fabric can respond differently. Cleaning cannot repair cracked coatings, frayed seams, or permanent discoloration, so mention any damage as well as the visible spots."
    ],
    "mattress-cleaning": [
      "Mattress cleaning enquiries can involve surface dust, accidental spills, and general freshness concerns. Mattress covers, ticking, foam, latex, springs, and specialty finishes have different care requirements, so identify the mattress type and check its manufacturer instructions first.",
      "Explain the issue you want addressed, whether the mattress has a removable washable protector, and whether any liquid has penetrated beyond the surface. Mention previous spot treatments or products because moisture and residues can affect later care.",
      "Avoid over-wetting a mattress or applying strong household chemicals. Excess moisture may be difficult to remove from layered materials and can create drying concerns. Follow the manufacturer's guidance and any preparation instructions provided for the service.",
      "Not every stain or odor can be removed, particularly if it has penetrated internal layers or caused permanent discoloration. Cleaning should not be presented as a substitute for manufacturer-approved sanitation or repair where those are needed."
    ],
    "everyday-area-rug-cleaning": [
      "Everyday area rugs vary in size, pile, fiber, backing, and construction. Rugs placed near entrances, under dining tables, or in living rooms can collect different types of grit, spills, and tracked-in soil.",
      "Share the rug dimensions, fiber label if available, backing type, and the floor surface beneath it. Mention whether the rug has fringe, a non-slip backing, color changes, or a history of pet accidents.",
      "Routine care may include vacuuming with a setting suitable for the pile, rotating the rug when appropriate, and blotting fresh spills carefully. Avoid soaking the rug or applying untested chemicals, especially when the fiber and dye stability are unknown.",
      "Cleaning options depend on fiber, construction, backing, dye stability, and condition. Some rugs may need specialist assessment, and cleaning cannot reverse sun fading, worn pile, or damage to the backing."
    ],
    "oriental-and-persian-rug-cleaning": [
      "Oriental and Persian rugs can be hand-knotted, handwoven, or machine-made, and may use wool, silk, cotton, synthetic fibers, or blends. Knotting, dyes, fringe, age, and previous repairs are important details when considering cleaning.",
      "Share any information about the rug's origin, fiber, dimensions, age, and care history. If the rug has loose fringe, color bleeding, fading, moth damage, or previous repairs, point these out before any cleaning method is selected.",
      "Avoid spot-cleaning an unfamiliar rug with household products. Some dyes can bleed or change when exposed to moisture or unsuitable chemicals, and aggressive brushing can damage pile or fringe. Follow specialist advice for valuable or fragile pieces.",
      "A careful assessment should consider dye stability, fiber sensitivity, backing, and structural condition. Cleaning may improve removable soil but cannot restore lost color, repair worn knots, or reverse damage from earlier treatments."
    ],
    "wool-rug-cleaning": [
      "Wool is a natural fiber with characteristics that differ from many synthetic rug materials. Pile construction, yarn quality, dyes, backing, and the rug's age all affect how it responds to moisture, agitation, and cleaning products.",
      "Share the rug's dimensions, whether it is wool or a wool blend, any care label, and concerns such as spills, pet accidents, color changes, or fringe wear. Mention previous cleaning attempts and any known dye bleeding.",
      "Avoid high heat, harsh alkaline products, vigorous scrubbing, and excess moisture unless a qualified specialist has confirmed they are appropriate. For valuable, handwoven, or older wool rugs, request an assessment before applying any spot treatment.",
      "Cleaning outcomes depend on fiber condition, dye stability, backing, and the source of the stain. Shrinkage, dye migration, and texture changes are risks when unsuitable methods are used, so care instructions and material assessment matter."
    ],
    "synthetic-rug-cleaning": [
      "Synthetic rugs may use polypropylene, polyester, nylon, or blended fibers, but pile construction, backing, dyes, and adhesives still vary. The fiber label is useful because not every synthetic rug has the same cleaning limits.",
      "Share the rug's dimensions, fiber information, backing type, and the location of spots or high-traffic soil. Note whether the rug has a rubberized or non-slip backing, which may have its own care restrictions.",
      "Vacuum with a setting appropriate for the pile and blot fresh spills promptly. Avoid aggressive scrubbing, excessive heat, or strong chemicals that could affect dyes, backing, or adhesives even when the face fiber is synthetic.",
      "Cleaning options depend on the rug's construction and condition, not only the face fiber. Heat sensitivity, backing deterioration, dye transfer, and previous treatments can affect the result and should be discussed beforehand."
    ],
    "rug-stain-and-odor-treatment": [
      "Rug stains and odors can originate from food, drinks, pets, soil, or products previously used on the rug. A visible mark may be limited to the pile or may have reached the backing, depending on the spill and rug construction.",
      "Describe what caused the issue, when it happened, whether the area is still damp, and what products have already been applied. Share the rug fiber, backing, dimensions, and any available care instructions.",
      "Blot fresh liquid gently and avoid rubbing, soaking, or mixing cleaning products. Natural fibers, unstable dyes, delicate fringe, and older rugs may be particularly sensitive to household stain removers.",
      "Odor and stain results depend on the source, age, fiber, backing, and previous treatment. Some discoloration or odor may be permanent or may require further assessment; no complete-removal guarantee should be assumed."
    ]
  };
  const focusedCopy = focusedGuides[sub.slug];
  if (focusedCopy) guideParagraphs.splice(0, guideParagraphs.length, ...focusedCopy);
}

const faqItems=[
{q:"How do I choose the right "+(sub?.title??service.title)+" option?",a:"Start with the surface or item that needs attention, its material, the size of the area, and the issue you want addressed. Share any care-label details and describe stains or previous treatments so the service can be discussed accurately."},
{q:"Should I mention stains or previous cleaning attempts?",a:"Yes. Tell us what caused the stain if known, when it happened, and which products or methods have already been tried. This information helps set appropriate expectations and avoid unsuitable repeat treatments."},
{q:"Can every stain or odor be completely removed?",a:"No cleaning service can guarantee removal of every stain or odor. Results depend on the material, cause, age, previous treatments, and whether the fibers or backing have been permanently affected."}
];
const canonical=`https://iowacarpetcare.com/services/${slug.join("/")}`;
const pageTitle=sub?.title??service.title;
const serviceSchema={"@context":"https://schema.org","@type":"Service","name":`${pageTitle} in Iowa`,"serviceType":pageTitle,"description":sub?.description??service.description,"areaServed":{"@type":"State","name":"Iowa"},"provider":{"@type":"Organization","name":"Iowa Carpet Care","url":"https://iowacarpetcare.com"},"url":canonical};
const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://iowacarpetcare.com/"},{"@type":"ListItem","position":2,"name":"Services","item":"https://iowacarpetcare.com/services"},{"@type":"ListItem","position":3,"name":service.title,"item":`https://iowacarpetcare.com/services/${service.slug}`},...(sub?[{"@type":"ListItem","position":4,"name":sub.title,"item":canonical}]:[])]};
const faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqItems.map(item=>({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))};
return <><SiteHeader /><main className="servicePage">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
<div className="servicePageTop"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{sub?.title??service.title}</span></div>
<section className="servicePageHero"><div className="servicePageCopy"><div className="eyebrow"><span/> IOWA CARPET CARE SERVICES</div><h1>{sub?.title??service.title}</h1><p className="servicePageLead">{sub?.description??service.intro}</p><p className="servicePageDescription">{sub?.detail??service.description}</p><div className="servicePageActions"><Link className="primaryBtn" href="/contact-us#contact-form">Request a Free Quote <span>→</span></Link><a className="servicePhoneLink" href="tel:+12282279301">Call +1 (228) 227-9301</a><Link className="serviceBackLink" href="/services">Explore all services</Link></div></div><div className="servicePageImage"><img src={service.image} alt={service.alt}/></div></section>
{sub?<><section className="serviceDetailSection"><div className="eyebrow"><span/> WHAT TO EXPECT</div><h2>Care that starts with <em>the details.</em></h2><div className="serviceBenefitGrid">{sub.benefits.map((b,i)=><article key={b}><span>0{i+1}</span><h3>{b}</h3><p>We discuss the material, condition, and areas that need attention before recommending a suitable service.</p></article>)}</div></section><section className="relatedServiceSection"><div><div className="eyebrow"><span/> MORE IN THIS CATEGORY</div><h2>Explore related <em>services.</em></h2></div><div className="relatedServiceGrid">{service.subServices.filter(x=>x.slug!==sub.slug).slice(0,4).map(x=><Link href={`/services/${service.slug}/${x.slug}`} key={x.slug}><span>{x.title}</span><b>↗</b></Link>)}</div></section></>:<section className="subServiceSection"><div className="sectionHeading"><div><div className="eyebrow"><span/> EXPLORE YOUR OPTIONS</div><h2>Choose the care<br/><em>you need.</em></h2></div><p>Each service has its own considerations. Select an option to learn more about the cleaning and care it covers.</p></div><div className="subServiceGrid">{service.subServices.map((x,i)=><Link className="subServiceCard" href={`/services/${service.slug}/${x.slug}`} key={x.slug}><span className="subServiceNumber">0{i+1}</span><h3>{x.title}</h3><p>{x.description}</p><span className="subServiceLink">Explore service <b>↗</b></span></Link>)}</div></section>}
<section className="serviceOverviewSection"><div className="eyebrow"><span/> SERVICE DETAILS</div><h2>{serviceDetails.sectionTitle}</h2><p className="serviceOverviewIntro">{serviceDetails.intro}</p><div className="serviceOverviewGrid">{serviceDetails.cards.map((item,i)=><article key={item[0]}><span>0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div></section>
<section className="serviceProcessSection"><div className="eyebrow"><span/> HOW TO PLAN YOUR SERVICE</div><h2>A clear process, <em>from the first conversation.</em></h2><div className="serviceProcessGrid">{serviceDetails.steps.map((item,i)=><article key={item[0]}><span>0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div></section>
<section className="serviceCareSection"><div><div className="eyebrow"><span/> BETWEEN PROFESSIONAL VISITS</div><h2>{serviceDetails.careTitle}</h2><p>Everyday maintenance can help manage routine soil and keep you aware of changes in the material. Always follow product labels and the manufacturer's care instructions.</p></div><ul>{serviceDetails.care.map(item=><li key={item}>{item}</li>)}</ul></section>
<section className="serviceGuideSection">
  <div className="eyebrow"><span/> HELPFUL CLEANING INFORMATION</div>
  <h2>{guideTitle}</h2>
  <div className="serviceGuideCopy">{guideParagraphs.map((p,i)=><p key={i}>{p}</p>)}</div>
  <div className="serviceGuideCopy serviceGuideExtended">
    <h3>Understanding {pageTitle.toLowerCase()}: service options, preparation and realistic results</h3>
    <p>When comparing {pageTitle.toLowerCase()} options, focus on the actual surface, type of soil or stain, and material care requirements rather than choosing a method based on a general promise. A service plan should begin with the property's needs, the item's condition, and the areas that matter most. Iowa Carpet Care invites customers to describe their cleaning priorities so the next step can be discussed clearly.</p>
    <p>Every property is different. A family room with regular foot traffic may need a different approach from a rarely used bedroom, while a reception area or shared office can have its own scheduling and access needs. Details such as approximate size, layout, furniture, material, and frequency of use help clarify the scope. Mention special access requirements or priority areas when requesting a quote.</p>
    <p>Material identification is one of the most important parts of planning cleaning. Carpet fibers, upholstery textiles, rug yarns, backing materials, dyes, seams, and finishes can react differently to moisture, heat, agitation, and cleaning products. If you have a care label or manufacturer instructions, keep them available. When the material is unknown, describe the item and share clear photos where helpful; avoid testing strong chemicals or aggressive methods yourself.</p>
    <p>Stain treatment depends on the cause and history of a mark. Food, drinks, oils, mud, pet accidents, ink, and everyday tracked-in soil do not all respond in the same way. Tell the cleaner what caused the issue if known, whether it is recent or old, and what products have already been used. Previous spot treatments can leave residue or alter fiber appearance, so this helps set appropriate expectations.</p>
    <p>For homes with children or pets, customers often want to address spills, everyday soil, and recurring areas of use. Keep the service conversation specific: identify rooms or items, point out affected areas, and explain whether there is a lingering odor or visible stain. Do not assume cleaning can sanitize every surface, remove every allergen, or fully resolve deep contamination; outcomes depend on material, condition, and scope.</p>
    <p>Commercial customers may need to consider business hours, employee and customer movement, furniture or equipment, room access, and the time a surface may need before normal use. Explain whether the work is for an office, retail area, rental property, or another business environment. A service inquiry can cover the areas to be cleaned, scheduling preferences, and practical preparation. Availability and appointment details should always be confirmed directly.</p>
    <p>Before a visit, remove small personal belongings and breakable items from the areas being discussed, secure pets when appropriate, and make sure the team can access the surfaces. Do not move heavy furniture or disconnect equipment if doing so could cause injury or damage. Ask which preparation steps are needed for your particular service; instructions can vary with material, property layout, and cleaning method.</p>
    <p>After cleaning, follow care and drying instructions for the specific surface. Ventilation, indoor temperature, humidity, material thickness, and moisture used can influence drying. Keep people and pets away from damp areas when advised, avoid replacing furniture before the surface is ready, and use protective pads where recommended. Different carpets, rugs, mattresses, and upholstered items will not necessarily dry at the same rate.</p>
    <p>Professional cleaning can help address removable soil and some stains, but it cannot repair physical wear, restore faded dye, reverse fiber damage, or guarantee removal of every odor. Older stains may have permanently changed the material; pet accidents or spills may have reached backing or underlying layers; and delicate items can have special limitations. A transparent service discussion should identify these possibilities rather than promise a perfect result before inspection.</p>
    <p>For a useful quote request, share the service you are interested in, approximate size or number of items, material if known, your Iowa location, and the main concern you want addressed. Include photos or care-label details if available. Iowa Carpet Care can then discuss the requested scope, service availability, and next step. If you are unsure which option fits, describe the problem in everyday language and ask for guidance instead of choosing based on a keyword alone.</p>
  </div>
  <div className="serviceGuideChecklist"><h3>What to share before booking</h3><ul><li>The type of carpet, furniture fabric, or rug fiber, if known.</li><li>The approximate size or number of rooms and items.</li><li>Where stains, odors, or heavily used areas are located.</li><li>Any care-label instructions or products previously used.</li></ul></div>
</section>
<section className="serviceFaqSection"><div className="eyebrow"><span/> COMMON QUESTIONS</div><h2>Questions about {sub?.title??service.title.toLowerCase()}</h2><div className="serviceFaqGrid">{faqItems.map(item=><article key={item.q}><h3>{item.q}</h3><p>{item.a}</p></article>)}</div></section>
<section className="servicePageCta"><div><div className="eyebrow"><span/> READY TO GET STARTED?</div><h2>Let’s find the right care<br/><em>for your space.</em></h2><p>Tell us what needs cleaning and we’ll help you discuss the next step.</p></div><div className="serviceCtaActions"><Link className="lightBtn" href="/contact-us#contact-form">Get a Free Quote <span>↗</span></Link><a href="tel:+12282279301">Call +1 (228) 227-9301</a></div></section></main><SiteFooter /></>}