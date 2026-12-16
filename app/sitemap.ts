import type { MetadataRoute } from "next";
import { allInternationalPaths } from "./lib/international-locations";
import { blogArticles } from "./blog-data";
import { serviceData } from "./services-data";
import { getIowaCities, slugifyCity } from "./lib/iowa-cities";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://iowacarpetcare.com";
  const cities = await getIowaCities();

  const corePaths = [
    "/",
    "/contact-us",
    "/service-areas",
    "/locations",
    "/services",
    "/products",
    "/commercial-cleaning",
    "/residential-services",
    "/our-process",
    "/why-choose-us",
    "/blog",
    ...blogArticles.map((article) => "/blog/" + article.slug),
  ];

  const servicePaths = serviceData.flatMap((category) => [
    "/services/" + category.slug,
    ...category.subServices.map((service) => "/services/" + category.slug + "/" + service.slug),
  ]);

  const iowaLocationPaths = cities.flatMap((city) => {
    const citySlug = slugifyCity(city);
    return [
      "/locations/" + citySlug,
      ...serviceData.flatMap((category) => [
        "/locations/" + citySlug + "/" + category.slug,
        ...category.subServices.map((service) => "/locations/" + citySlug + "/" + service.slug),
      ]),
    ];
  });

  const internationalPaths = allInternationalPaths().map((parts) => "/service-areas/" + parts.join("/"));
  const paths = [...new Set([...corePaths, ...servicePaths, ...iowaLocationPaths, ...internationalPaths])];

  return paths.map((path) => ({
    url: base + path,
    changeFrequency: path === "/" || path === "/service-areas" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/services" || path === "/service-areas" ? 0.9 : path.startsWith("/locations/") || path.startsWith("/services/") ? 0.8 : path.startsWith("/blog/") ? 0.65 : 0.7,
  }));
}