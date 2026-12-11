import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ServiceAreasDirectory from "../components/service-areas-directory";

export const metadata:Metadata={
 title:"Iowa Carpet Cleaning Service Areas | Iowa Carpet Care",
 description:"Explore Iowa Carpet Care's statewide service area. Find your Iowa city and contact us about residential carpet, upholstery, area rug, and commercial carpet cleaning."
};
export const revalidate=86400;

const fallbackCities=["Des Moines","Cedar Rapids","Davenport","Sioux City","Iowa City","Waterloo","Ames","West Des Moines","Council Bluffs","Ankeny","Urbandale","Cedar Falls","Dubuque","Marion","Bettendorf","Mason City","Marshalltown","Clinton","Burlington","Fort Dodge","Muscatine","Johnston","Waukee","Altoona","Coralville","North Liberty","Indianola","Newton","Ottumwa","Oskaloosa","Boone","Clive","Pella","Carroll","Spencer","Storm Lake","Clear Lake","Grinnell","Fairfield","Decorah"];

async function getIowaCities():Promise<string[]> {
 try {
  const response=await fetch("https://iowaleague.org/cities-in-iowa/",{next:{revalidate:86400}});
  if(!response.ok) return fallbackCities;
  const html=await response.text();
  const rows=[...html.matchAll(/<tr\\b[^>]*>([\\s\\S]*?)<\\/tr>/gi)];
  const cities=rows.map(match=>{
   const cell=match[1].match(/<td\\b[^>]*>([\\s\\S]*?)<\\/td>/i);
   if(!cell) return "";
   return cell[1].replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&#0*39;|&apos;/gi,"'").replace(/&nbsp;/gi," ").replace(/&#0*8217;|&rsquo;/gi,"’").replace(/&#0*8211;|&ndash;/gi,"–").replace(/\\s+/g," ").trim();
  }).filter(city=>city.length>1 && /^[A-Za-z]/.test(city));
  const unique=[...new Set(cities)].sort((a,b)=>a.localeCompare(b));
  return unique.length>500?unique:fallbackCities;
 } catch { return fallbackCities; }
}

export default async function Page(){
 const cities=await getIowaCities();
 return <><SiteHeader/><ServiceAreasDirectory cities={cities}/><SiteFooter/></>;
}
