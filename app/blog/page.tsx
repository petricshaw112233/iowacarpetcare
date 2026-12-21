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
  // blog-data.ts is maintained in publishing order; reverse it to show the newest posts first.
  const latestArticles = [...blogArticles].reverse();

  return (
    <>
      <SiteHeader />
      <main className="blogPage">
        <section className="blogHero">
          <div className="eyebrow"><span /> THE IOWA CARPET CARE JOURNAL</div>
          <h1>Practical cleaning advice.<br /><em>Fresh guides, latest first.</em></h1>
          <p>Explore helpful guidance for carpets, upholstered furniture, area rugs and home cleaning. Browse the newest articles first, then find a professional service when you need extra support.</p>
          <div className="blogHeroMeta">
            <span>{blogArticles.length} cleaning guides</span>
            <span>Carpet · Upholstery · Area Rugs · Home Care</span>
          </div>
        </section>

        <section className="blogContent">
          <div className="blogSectionHeading">
            <div><div className="eyebrow"><span /> LATEST ARTICLES</div><h2>Explore the <em>latest.</em></h2></div>
            <p>New and useful cleaning advice in a simple, easy-to-browse article list.</p>
          </div>
          <div className="blogGrid">
            {latestArticles.map((article, index) => (
              <article className="blogCard" key={article.slug}>
                <div className="blogCardVisual">
                  <img src={article.mainImage} alt={article.mainImageAlt} loading={index < 3 ? "eager" : "lazy"} decoding="async" />
                  <span className="blogCardIndex">{String(index + 1).padStart(2, "0")}</span>
                  <span className="blogCardCategory">{article.category}</span>
                </div>
                <div className="blogCardBody">
                  <div className="blogCardMeta">{article.readTime} <span>•</span> Cleaning advice</div>
                  <h3><Link href={"/blog/" + article.slug}>{article.title}</Link></h3>
                  <p>{article.excerpt}</p>
                  <Link className="blogReadLink" href={"/blog/" + article.slug}>Read the guide <span>↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="blogServiceLinks">
          <div><div className="eyebrow"><span /> EXPLORE OUR SERVICES</div><h2>Ready to discuss<br /><em>your cleaning needs?</em></h2></div>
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
