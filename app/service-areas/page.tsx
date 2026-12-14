import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ServiceAreasDirectory from "../components/service-areas-directory";
export const metadata:Metadata={title:"International Carpet Cleaning Service Areas | Iowa Carpet Care",description:"Explore Iowa Carpet Care service-area information across the United States, Canada, Australia, and the UAE. Contact us to confirm availability for your address.",alternates:{canonical:"/service-areas/"}};
export const revalidate=86400;
export default function Page(){return <><SiteHeader/><ServiceAreasDirectory/><SiteFooter/></>}
