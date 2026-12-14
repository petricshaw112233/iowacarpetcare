import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { blogArticles,getBlogArticle,getRelatedArticles } from "../../blog-data";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return blogArticles.map(article=>({slug:article.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const article=getBlogArticle(slug);
 if(!article)return {title:"Cleaning Guide | Iowa Carpet Care"};
 return {title:article.title+" | Iowa Carpet Care",description:article.excerpt,alternates:{canonical:"/blog/"+article.slug},openGraph:{type:"article",title:article.title,description:article.excerpt,url:"https://iowacarpetcare.com/blog/"+article.slug,images:[{url:article.mainImage,alt:article.mainImageAlt}]}};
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
 const related=getRelatedArticles(article);const serviceUrl="/services/"+article.service;
 const schema={"@context":"https://schema.org","@type":"BlogPosting","headline":article.title,"description":article.excerpt,"mainEntityOfPage":"https://iowacarpetcare.com/blog/"+article.slug,"author":{"@type":"Organization","name":"Iowa Carpet Care"},"publisher":{"@type":"Organization","name":"Iowa Carpet Care","url":"https://iowacarpetcare.com"},"articleSection":article.category,"image":article.mainImage,"keywords":[article.primaryKeyword,...article.secondaryKeywords].join(", ")};
 const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://iowacarpetcare.com/"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://iowacarpetcare.com/blog/"},{"@type":"ListItem","position":3,"name":article.title,"item":"https://iowacarpetcare.com/blog/"+article.slug}]};
 return <><SiteHeader/><main className="blogArticlePage">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/>
 <div className="blogBreadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{article.category}</span></div>
 <article><header className="blogArticleHeader"><div className="eyebrow"><span/> {article.category.toUpperCase()} <b className="funnelPill">{article.funnel} · {article.intent}</b></div><h1>{article.title}</h1><p className="blogArticleExcerpt">{article.excerpt}</p><div className="blogArticleMeta"><span>{article.readTime}</span><span>Practical home-care guide</span></div></header>
 <figure className="blogArticleHeroImage"><img src={article.mainImage} alt={article.mainImageAlt} fetchPriority="high" decoding="async"/><figcaption>Featured image · Pexels</figcaption></figure>
 <div className="blogArticleLayout"><div className="blogArticleBody">{article.sections.map((section,index)=><React.Fragment key={section.heading}><section><span className="blogArticleSectionNumber">0{index+1}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i}>{renderLinkedText(paragraph)}</p>)}</section>{index===0&&<figure className="blogArticleInlineImage"><img src={article.inlineImage} alt={article.inlineImageAlt} loading="lazy" decoding="async"/><figcaption>Supporting image · Pexels</figcaption></figure>}</React.Fragment>)}
 <section className="blogExternalResources"><h2>Further reading and care resources</h2><p>For product-specific instructions, always follow the care label and manufacturer guidance. These independent resources provide additional background:</p><ul>{article.externalLinks.map(resource=><li key={resource.url}><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.label} ↗</a><span>{resource.reason}</span></li>)}</ul></section>
 <div className="blogInlineCta"><div><strong>Looking for professional cleaning help?</strong><p>Share details about your surface, material, and the areas that need attention.</p></div><Link href={serviceUrl}>Explore {article.category} <span>↗</span></Link></div>
 </div><aside className="blogArticleAside"><div className="blogAsideCard"><span>RELATED SERVICE</span><h3>{article.category}</h3><p>Learn about service options, preparation, and details that can help plan the right care.</p><Link href={serviceUrl}>View service page ↗</Link></div><div className="blogAsideCard blogAsideContact"><span>HAVE A QUESTION?</span><h3>Talk through your cleaning needs.</h3><p>Share the material, area, and any stains or concerns you would like to discuss.</p><Link href="/#contact">Request a quote ↗</Link></div></aside></div></article>
 {article.contentType==="pillar"&&<section className="blogClusterLinks"><div className="eyebrow"><span/> EXPLORE THIS TOPIC CLUSTER</div><h2>Supporting <em>articles.</em></h2><div className="relatedBlogGrid">{related.map(item=><article key={item.slug}><span>{item.funnel} · {item.intent}</span><h3><Link href={"/blog/"+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p><Link href={"/blog/"+item.slug}>Read article ↗</Link></article>)}</div></section>}
 {article.contentType!=="pillar"&&<section className="relatedBlogSection"><div className="eyebrow"><span/> KEEP READING</div><h2>More helpful <em>guides.</em></h2><div className="relatedBlogGrid">{related.map(item=><article key={item.slug}><span>{item.funnel} · {item.category} · {item.readTime}</span><h3><Link href={"/blog/"+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p><Link href={"/blog/"+item.slug}>Read article ↗</Link></article>)}</div></section>}
 </main><SiteFooter/></>;
}