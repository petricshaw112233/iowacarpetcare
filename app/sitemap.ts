import type { MetadataRoute } from "next";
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

  // Only submit primary pages and verified Iowa city hubs. Avoid auto-generated city/service combinations and international markets that are not confirmed service territories.
  const paths = [...new Set([...corePaths, ...servicePaths, ...cities.map((city) => "/locations/" + slugifyCity(city))])];

  return paths.map((path) => ({
    url: base + path,
    changeFrequency: path === "/" || path === "/service-areas" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/services" || path === "/service-areas" ? 0.9 : path.startsWith("/locations/") || path.startsWith("/services/") ? 0.8 : path.startsWith("/blog/") ? 0.65 : 0.7,
  }));
}