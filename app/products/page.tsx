import type { Metadata } from "next";
import Link from "next/link";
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
    category: "Spot treatment",
    price: "$13.00",
    description: "A targeted carpet spot-treatment option for common household spills and marks. Always test a small, hidden area first and follow the product label.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet Shampoo",
    category: "Carpet cleaning solution",
    price: "$27.00",
    description: "A concentrated carpet-cleaning solution designed for use with compatible carpet-cleaning machines. Check the machine and product instructions before use.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet Deodorizer",
    category: "Odor care",
    price: "$8.00",
    description: "A carpet freshening product intended to help reduce everyday odors. Use only as directed and make sure the product is suitable for your carpet.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Upholstery Cleaner",
    category: "Fabric and furniture care",
    price: "$25.00",
    description: "A cleaner formulated for selected upholstery fabrics. Check the furniture care code and test an inconspicuous area before applying.",
    note: "Estimated upper-end retail example",
  },
  {
    name: "Carpet & Fabric Protector",
    category: "Protective treatment",
    price: "$28.00",
    description: "A fabric-protection spray option intended to help make some treated surfaces easier to maintain. Confirm fabric compatibility and ventilation requirements on the label.",
    note: "Estimated upper-end retail example",
  },
];

export default function ProductsPage() {
  return (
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
              <div className="productVisual" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="productBottle"><i /></div>
                <small>{product.category}</small>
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
  );
}
