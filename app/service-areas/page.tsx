import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ServiceAreasDirectory from "../components/service-areas-directory";

export const metadata: Metadata = {
  title: "Carpet Cleaning Service Areas | Iowa Carpet Care",
  description:
    "Explore listed carpet, upholstery, and rug cleaning service-area information. Contact Iowa Carpet Care to confirm availability for your exact address.",
  alternates: { canonical: "/service-areas" },
};

export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <SiteHeader />
      <ServiceAreasDirectory />
      <SiteFooter />
    </>
  );
}
