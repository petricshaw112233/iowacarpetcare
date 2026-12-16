import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import "./products.css";

export const metadata: Metadata = {
  title: "Carpet & Upholstery Cleaning Products | Iowa Carpet Care",
  description: "Explore carpet stain removers, carpet shampoo, deodorizer, upholstery cleaner and fabric protectors, with estimated retail price examples.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Carpet & Upholstery Cleaning Products | Iowa Carpet Care",
    description: "Explore cleaning product types and estimated retail price examples from Iowa Carpet Care.",
    url: "https://iowacarpetcare.com/products",
    type: "website",
  },
};

const products = [
  {
    name: "Carpet Stain Remover",
    image: "https://www.officecrave.com/image/data/product_image_alt_large/701049.JPG",
    alt: "Resolve carpet and rug spot and stain remover spray bottle",
    category: "Spot treatment",
    price: "$13.00",
    description: "A targeted carpet spot-treatment option for common household spills and marks. Always test a small, hidden area first and follow the product label.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet Shampoo",
    image: "https://kirby.com/cdn/shop/files/FRAG_FREE_KIRBY_SHAMP.png?v=1782429906&width=1780",
    alt: "Carpet shampoo cleaning solution in a one-gallon container",
    category: "Carpet cleaning solution",
    price: "$27.00",
    description: "A concentrated carpet-cleaning solution designed for use with compatible carpet-cleaning machines. Check the machine and product instructions before use.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet Deodorizer",
    image: "https://www.gosupps.com/media/catalog/product/6/1/610-zgkT-pL.jpg",
    alt: "Carpet deodorizer powder container",
    category: "Odor care",
    price: "$8.00",
    description: "A carpet freshening product intended to help reduce everyday odors. Use only as directed and make sure the product is suitable for your carpet.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Upholstery Cleaner",
    image: "https://static.wixstatic.com/media/9e97ae_2c9adecd9ba541a2983ccb94237511d3~mv2.jpg/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/9e97ae_2c9adecd9ba541a2983ccb94237511d3~mv2.jpg",
    alt: "Upholstery and fabric cleaner spray bottle",
    category: "Fabric and furniture care",
    price: "$25.00",
    description: "A cleaner formulated for selected upholstery fabrics. Check the furniture care code and test an inconspicuous area before applying.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet & Fabric Protector",
    image: "https://cdn-tp3.mozu.com/24645-37138/cms/37138/files/48b86ee2-3584-4421-906b-5706220a0659?_mzcb=_1556655581642&quality=50",
    alt: "Scotchgard rug and carpet protector spray can",
    category: "Protective treatment",
    price: "$28.00",
    description: "A fabric-protection spray option intended to help make some treated surfaces easier to maintain. Confirm fabric compatibility and ventilation requirements on the label.",
    note: "Estimated upper-end retail example",
  },
];

export default function ProductsPage() {
  return (
    <>
    <SiteHeader />
    <main className="productsPage">
      <section className="productsHero">
        <span className="productsEyebrow">CARE FOR CARPETS & FABRICS</span>
        <h1>Cleaning <em>Products</em></h1>
        <p>Browse common carpet, rug and upholstery care product types, with a simple price reference for each.</p>
      </section>

      <section className="productsSection" aria-labelledby="products-list-title">
        <div className="productsSectionHeading">
          <span className="productsEyebrow">PRODUCT GUIDE</span>
          <h2 id="products-list-title">Products for everyday <em>care</em></h2>
          <p>These are indicative retail price examples, not confirmed Iowa Carpet Care inventory or live supplier quotes. Contact us to ask about availability before purchasing.</p>
        </div>
        <div className="productsGrid">
          {products.map((product, index) => (
            <article className="productCard" key={product.name}>
              <div className="productVisual">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <img src={product.image} alt={product.alt} loading="lazy" />
              </div>
              <div className="productInfo">
                <span className="productCategory">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="productPriceRow">
                  <span>Price reference</span>
                  <strong>{product.price}</strong>
                </div>
                <small className="productPriceNote">{product.note}</small>
                <a className="productBuyButton" href={`https://wa.me/12282279301?text=${encodeURIComponent(`Hi Iowa Carpet Care, I am interested in buying ${product.name} listed at ${product.price}. Please confirm availability and ordering details.`)}`} target="_blank" rel="noopener noreferrer">Buy Now <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="productsContact">
        <div>
          <span className="productsEyebrow">NEED HELP CHOOSING?</span>
          <h2>Not sure which product is right for your surface?</h2>
          <p>Ask our team before using a cleaner on carpet, rugs or upholstery. Always follow the product label and care instructions.</p>
        </div>
        <Link href="/contact-us">Contact Iowa Carpet Care <span>↗</span></Link>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
