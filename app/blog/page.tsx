import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { blogArticles } from "../blog-data";

export const metadata: Metadata = {
  title: "Carpet, Upholstery & Rug Cleaning Guides | Iowa Carpet Care",
  description: "Practical carpet, upholstery and area rug care advice from Iowa Carpet Care. Explore cleaning guidance and learn about our professional services.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  // Blog data is entered in publishing order; newest posts are appended last.
  const latestArticles = [...blogArticles].reverse();

  return (
    <>
      <SiteHeader />
      <main className="blogPage">
        <section className="blogHero">
          <div className="eyebrow"><span /> THE IOWA CARPET CARE JOURNAL</div>
          <h1>Cleaning guides &amp; advice.<br /><em>Latest articles first.</em></h1>
          <p>Browse practical carpet, upholstery, area rug and home cleaning advice. The newest articles appear first, followed by earlier guides.</p>
          <div className="blogHeroMeta"><span>{blogArticles.length} cleaning articles</span><span>Carpet · Upholstery · Area Rugs · Home Care</span></div>
        </section>

        <section className="blogTopicHubs">
          <div className="blogSectionHeading">
            <div><div className="eyebrow"><span /> TOPIC HUBS &amp; DEEP-DIVE GUIDES</div><h2>Explore a topic.<br /><em>Find focused answers.</em></h2></div>
            <p>Start with a broad cleaning guide, then explore focused articles covering individual questions, materials, stains, maintenance and service decisions.</p>
          </div>
          <div className="blogTopicHubGrid">
            {blogArticles.filter(article => article.contentType === "pillar").map((pillar) => {
              const clusters = blogArticles.filter(article => article.parentSlug === pillar.slug);
              return (
                <article className="blogTopicHub" key={pillar.slug}>
                  <span className="blogTopicHubLabel">PILLAR GUIDE · {pillar.category}</span>
                  <h3><Link href={"/blog/" + pillar.slug}>{pillar.title}</Link></h3>
                  <p>{pillar.excerpt}</p>
                  <Link className="blogTopicHubMainLink" href={"/blog/" + pillar.slug}>Read the main guide ↗</Link>
                  {clusters.length > 0 && <div className="blogNanoTopicGrid">
                    {clusters.map(cluster => <Link key={cluster.slug} href={"/blog/" + cluster.slug}><span>{cluster.category}</span><strong>{cluster.title}</strong><b>Read article ↗</b></Link>)}
                  </div>}
                </article>
              );
            })}
          </div>
        </section>

        <section className="blogContent">
          <div className="blogSectionHeading">
            <div><div className="eyebrow"><span /> BLOG ARTICLES</div><h2>Latest <em>posts.</em></h2></div>
            <p>Simple article list with image, title, publication date and a direct link to read more.</p>
          </div>
          <div className="blogList">
            {latestArticles.map((article) => (
              <article className="blogListItem" key={article.slug}>
                <Link className="blogListImage" href={"/blog/" + article.slug} aria-label={"Read " + article.title}>
                  <img src={article.mainImage} alt={article.mainImageAlt} loading="lazy" decoding="async" />
                </Link>
                <div className="blogListCopy">
                  <span className="blogListCategory">{article.category}</span>
                  <h3><Link href={"/blog/" + article.slug}>{article.title}</Link></h3>
                  <p>{article.excerpt}</p>
                  <div className="blogListBottom">
                    <time dateTime={article.publishedDate || undefined}>{article.publishedDate ? new Date(article.publishedDate + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Publication date not listed"}</time>
                    <Link className="blogReadLink" href={"/blog/" + article.slug}>Read More <span>↗</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="blogServiceLinks">
          <div><div className="eyebrow"><span /> EXPLORE OUR SERVICES</div><h2>Need professional<br /><em>cleaning support?</em></h2></div>
          <div className="blogServiceLinkGrid">
            <Link href="/services/carpet-cleaning">Carpet Cleaning <span>↗</span></Link>
            <Link href="/services/upholstery-cleaning">Upholstery Cleaning <span>↗</span></Link>
            <Link href="/services/area-rug-cleaning">Area Rug Cleaning <span>↗</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
