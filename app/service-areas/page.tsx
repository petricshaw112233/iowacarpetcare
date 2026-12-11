import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ServiceAreasDirectory from "../components/service-areas-directory";
import { getIowaCities } from "../lib/iowa-cities";
export const metadata:Metadata={title:"Iowa Carpet Cleaning Service Areas | Iowa Carpet Care",description:"Find carpet, upholstery, and area rug cleaning service areas across Iowa. Browse city pages and explore all cleaning services."};
export const revalidate=86400;
export default async function Page(){const cities=await getIowaCities();return <><SiteHeader/><ServiceAreasDirectory cities={cities}/><SiteFooter/></>}
