import type { Metadata } from "next";
import InfoPage from "../components/info-page";
export const metadata:Metadata={title:"Our Cleaning Process | Iowa Carpet Care",description:"See how to get started with carpet, upholstery, area rug, and commercial cleaning services.",alternates:{canonical:"/our-process"}};
export default function Page(){return <InfoPage kind="process"/>;}
