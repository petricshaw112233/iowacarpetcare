import type { Metadata } from "next";
import InfoPage from "../components/info-page";
export const metadata:Metadata={title:"Why Choose Iowa Carpet Care",description:"Learn about Iowa Carpet Care's thoughtful, surface-aware approach to carpet, upholstery, and rug cleaning.",alternates:{canonical:"/why-choose-us"}};
export default function Page(){return <InfoPage kind="why"/>;}
