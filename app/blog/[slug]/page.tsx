import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { blogArticles,getBlogArticle,getRelatedArticles } from "../../blog-data";
type Props={params:Promise<{slug:string}>};
const blogSeoTitles: Record<string, string> = {
  "basement-carpet-moisture-problems": "Basement Carpet Moisture Warning Signs",
  "area-rug-color-bleeding-cleaning": "Area Rug Color Bleeding: Causes & Care",
  "carpet-dust-allergen-routine-care": "Carpet Dust & Allergen Maintenance",
  "upholstery-water-rings-and-cleaning-marks": "Water Rings on Upholstery: Care Guide",
  "commercial-carpet-maintenance-traffic-zones": "Commercial Carpet Maintenance Plan",
  "carpet-after-water-leak-cleaning-vs-restoration": "Carpet After a Water Leak: Next Steps",
  "commercial-carpet-cleaning-spill-response-plan": "Commercial Carpet Spill Response",
  "vacuum-carpet-pile-and-brush-settings": "How to Vacuum Carpet Safely",
  "area-rug-cleaning-after-pet-accident": "Pet Urine on Area Rugs: First Steps",
  "carpet-cleaning-residue-and-sticky-feel": "Sticky Carpet After Cleaning: Causes",
  "complete-carpet-cleaning-guide": "Carpet Cleaning Guide: Care & Stains",
  "upholstery-cleaning-guide": "Upholstery Cleaning Guide & Sofa Care",
  "area-rug-cleaning-guide": "Area Rug Cleaning Guide & Fiber Care",
  "how-often-should-you-clean-carpet": "How Often Should Carpets Be Cleaned?",
  "carpet-still-dirty-after-vacuuming": "Why Carpet Still Looks Dirty",
  "blot-carpet-spill-without-spreading": "How to Blot a Carpet Spill",
  "pet-accidents-carpet-guide": "Pet Accidents on Carpet: Cleaning Guide",
  "office-carpet-maintenance-guide": "Office Carpet Maintenance Guide",
  "fabric-sofa-care-between-cleans": "Fabric Sofa Care Between Cleanings",
  "upholstery-cleaning-codes-explained": "Upholstery Cleaning Codes: W, S, WS & X",
  "sofa-cushion-cleaning-safely": "How to Clean Sofa Cushions Safely",
  "area-rug-fiber-types-explained": "Area Rug Fiber Types Explained",
  "wool-rug-cleaning-mistakes": "Wool Rug Cleaning Mistakes to Avoid",
  "persian-oriental-rug-care": "Persian & Oriental Rug Care Guide",
  "rug-pad-benefits-and-maintenance": "Do You Need a Rug Pad? Benefits & Fit",
  "carpet-vs-area-rug-cleaning": "Carpet vs. Area Rug Cleaning",
  "professional-carpet-cleaning-vs-rental-machine": "Professional Cleaning vs. Rental Machines",
  "how-to-choose-carpet-cleaning-company": "Choose a Carpet Cleaner: 9 Questions",
  "commercial-carpet-cleaning-quote-checklist": "Commercial Carpet Quote Checklist",
  "when-to-hire-professional-upholstery-cleaning": "When to Hire an Upholstery Cleaner",
  "professional-area-rug-cleaning-what-to-ask": "Area Rug Cleaning: Questions to Ask",
  "how-long-does-carpet-take-to-dry": "Carpet Drying Time After Cleaning",
  "prepare-home-for-professional-carpet-cleaning": "Prepare for Professional Carpet Cleaning",
  "carpet-cleaning-move-in-move-out-checklist": "Carpet Cleaning Checklist for Moving",
  "what-to-expect-professional-carpet-cleaning-appointment": "What to Expect from Carpet Cleaning",
  "iowa-winter-carpet-salt-and-mud-care": "Iowa Winter Carpet Care: Salt & Mud",
  "carpet-pile-shading-vs-stains": "Carpet Pile Shading vs. Stains: Guide",
  "carpet-cleaning-stairs-and-steps": "How to Clean Carpeted Stairs Safely",
  "carpet-cleaning-before-open-house": "Carpet Cleaning Before a Home Showing",
  "carpet-cleaning-for-home-renovation-dust": "Carpet Care After Renovation Dust",
  "carpet-cleaning-for-rental-property-turnover": "Rental Property Carpet Cleaning Checklist",
};
export function generateStaticParams(){return blogArticles.map(article=>({slug:article.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const article=getBlogArticle(slug);
 if(!article)return {title:"Cleaning Guide | Iowa Carpet Care",description:"Carpet, upholstery and rug cleaning advice from Iowa Carpet Care.",robots:{index:false,follow:true}};
 const seoTitle = blogSeoTitles[article.slug] ?? article.title;
 const fullTitle=seoTitle.length<=43?seoTitle+" | Iowa Carpet Care":seoTitle;const metaDescription=article.excerpt.length<=160?article.excerpt:article.excerpt.slice(0,157).trimEnd()+"...";return {title:fullTitle.length<=60?fullTitle:seoTitle.slice(0,60),description:metaDescription,alternates:{canonical:"/blog/"+article.slug},openGraph:{type:"article",title:fullTitle.length<=60?fullTitle:seoTitle.slice(0,60),description:metaDescription,url:"https://iowacarpetcare.com/blog/"+article.slug,images:[{url:article.mainImage,alt:article.mainImageAlt}]}};
}
function renderLinkedText(text:string){
 const parts=text.split(/(\[[^\]]+\]\([^)]+\))/g);
 return parts.map((part,index)=>{
  const match=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if(!match)return part;
  const isExternal=/^https?:\/\//.test(match[2]);
  return isExternal?<a key={index} href={match[2]} target="_blank" rel="noopener noreferrer">{match[1]}</a>:<Link key={index} href={match[2]}>{match[1]}</Link>;
 });
}
export default async function BlogArticlePage({params}:Props){
 const {slug}=await params;const article=getBlogArticle(slug);if(!article)notFound();
 const related=getRelatedArticles(article);const serviceUrl="/services/"+article.service;const inlineImageIsUnique=!blogArticles.some(item=>item.slug!==article.slug&&(item.mainImage===article.inlineImage||item.inlineImage===article.inlineImage));
 const schema={"@context":"https://schema.org","@type":"BlogPosting","headline":article.title,"description":article.excerpt,"mainEntityOfPage":"https://iowacarpetcare.com/blog/"+article.slug,"author":{"@type":"Organization","name":"Iowa Carpet Care"},"publisher":{"@type":"Organization","name":"Iowa Carpet Care","url":"https://iowacarpetcare.com"},"articleSection":article.category,"image":article.mainImage,"keywords":[article.primaryKeyword,...article.secondaryKeywords].join(", ")};
 const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://iowacarpetcare.com/"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://iowacarpetcare.com/blog/"},{"@type":"ListItem","position":3,"name":article.title,"item":"https://iowacarpetcare.com/blog/"+article.slug}]};
 return <><SiteHeader/><main className="blogArticlePage">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/>
 <div className="blogBreadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{article.category}</span></div>
 <article><header className="blogArticleHeader"><div className="eyebrow"><span/> {article.category.toUpperCase()} </div><h1>{article.title}</h1><p className="blogArticleExcerpt">{article.excerpt}</p><div className="blogArticleMeta"><span>{article.readTime}</span><time dateTime={article.publishedDate || undefined}>{article.publishedDate ? new Date(article.publishedDate + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Publication date not listed"}</time><span>Practical home-care guide</span></div></header>
 <figure className="blogArticleHeroImage"><img src={article.mainImage} alt={article.mainImageAlt} fetchPriority="high" decoding="async"/><figcaption>Featured image · Pexels</figcaption></figure>
 <div className="blogArticleLayout"><div className="blogArticleBody">{article.sections.map((section,index)=><React.Fragment key={section.heading}><section><h2>{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i}>{renderLinkedText(paragraph)}</p>)}</section>{index===0&&inlineImageIsUnique&&<figure className="blogArticleInlineImage"><img src={article.inlineImage} alt={article.inlineImageAlt} loading="lazy" decoding="async"/><figcaption>Supporting image · Pexels</figcaption></figure>}</React.Fragment>)}
 <section className="blogExternalResources"><h2>Further reading and care resources</h2><p>For product-specific instructions, always follow the care label and manufacturer guidance. These independent resources provide additional background:</p><ul>{(article.externalLinks ?? []).map(resource=><li key={resource.url}><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.label} ↗</a><span>{resource.reason}</span></li>)}</ul></section>
 <div className="blogInlineCta"><div><strong>Looking for professional cleaning help?</strong><p>Share details about your surface, material, and the areas that need attention.</p></div><Link href={serviceUrl}>Explore {article.category} <span>↗</span></Link></div>
 <nav className="blogContextLinks" aria-label="Related Iowa Carpet Care pages"><p>Explore related information:</p><Link href={serviceUrl}>Related {article.category.toLowerCase()} service</Link><Link href="/services">All cleaning services</Link><Link href="/locations">Iowa service areas</Link><Link href="/contact-us#contact-form">Request a cleaning quote</Link></nav>
 </div><aside className="blogArticleAside"><div className="blogAsideCard"><span>RELATED SERVICE</span><h3>{article.category}</h3><p>Learn about service options, preparation, and details that can help plan the right care.</p><Link href={serviceUrl}>View service page ↗</Link></div><div className="blogAsideCard blogAsideContact"><span>HAVE A QUESTION?</span><h3>Talk through your cleaning needs.</h3><p>Share the material, area, and any stains or concerns you would like to discuss.</p><Link href="/contact-us#contact-form">Request a quote ↗</Link></div></aside></div></article>
 {article.contentType==="pillar"&&<section className="blogRelatedGuides"><div className="eyebrow"><span/> MORE CLEANING GUIDES</div><h2>Supporting <em>articles.</em></h2><div className="relatedBlogGrid">{related.map(item=><article key={item.slug}><span>{item.category} · {item.readTime}</span><h3><Link href={"/blog/"+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p><Link href={"/blog/"+item.slug}>Read article ↗</Link></article>)}</div></section>}
 {article.contentType!=="pillar"&&<section className="relatedBlogSection"><div className="eyebrow"><span/> KEEP READING</div><h2>More helpful <em>guides.</em></h2><div className="relatedBlogGrid">{related.map(item=><article key={item.slug}><span>{item.category} · {item.readTime}</span><h3><Link href={"/blog/"+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p><Link href={"/blog/"+item.slug}>Read article ↗</Link></article>)}</div></section>}
 </main><SiteFooter/></>;
}