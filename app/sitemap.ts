import type { MetadataRoute } from "next";
import { allInternationalPaths } from "./lib/international-locations";
import { blogArticles } from "./blog-data";
export default function sitemap(): MetadataRoute.Sitemap {
 const base="https://iowacarpetcare.com";
 const paths=["/","/contact-us","/service-areas","/blog",...blogArticles.map(article=>"/blog/"+article.slug),...allInternationalPaths().map(parts=>`/service-areas/${parts.join("/")}`)];
 return paths.map(path=>({url:`${base}${path==="/"?"":path+"/"}`,lastModified:new Date(),changeFrequency:path==="/service-areas"?"weekly":"monthly",priority:path==="/" ? 1 : path==="/service-areas" ? 0.9 : path.split("/").length===3 ? 0.8 : 0.65}));
}