import type { Metadata } from "next";
import InfoPage from "../components/info-page";
export const metadata:Metadata={title:"Commercial Carpet Cleaning | Iowa Carpet Care",description:"Discuss commercial carpet cleaning for offices, workspaces, and customer-facing interiors.",alternates:{canonical:"/commercial-cleaning"}};
export default function Page(){return <InfoPage kind="commercial"/>;}
