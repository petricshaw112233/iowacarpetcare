import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Iowa Carpet Care | Request a Cleaning Quote",
  description: "Contact Iowa Carpet Care to discuss carpet cleaning, upholstery cleaning, area rug care, or commercial carpet cleaning. Share your service needs and location.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return <>
    <SiteHeader />
    <main className="contactPage">
      <div className="contactWrap">
        <nav className="contactBreadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact Us</span></nav>
        <section className="contactHero">
          <div className="contactEyebrow">LET’S TALK ABOUT YOUR SPACE</div>
          <h1>Tell us what needs<br /><em>a little more care.</em></h1>
          <p>Whether it’s carpet, upholstery, area rugs, or a commercial space, share a few details and we’ll discuss the service options and next steps with you.</p>
        </section>
        <section className="contactLayout" aria-label="Contact Iowa Carpet Care">
          <div className="contactFormCard" id="contact-form">
            <h2>Send an enquiry</h2>
            <p className="contactFormIntro">Tell us about the surface, your location, and what you would like help with. Fields marked * are required.</p>
            <ContactForm />
          </div>
          <aside className="contactDetailsCard">
            <div className="contactEyebrow">GET IN TOUCH</div>
            <h2>Prefer to talk?</h2>
            <p>Choose the contact method that works best for you. You can call, email, or message us about your cleaning requirements.</p>
            <a className="contactDetailLine" href="tel:+12282279301"><span>Call our team</span><strong>+1 (228) 227-9301</strong></a>
            <a className="contactDetailLine" href="mailto:info@iowacarpetcare.com"><span>Email</span><strong>info@iowacarpetcare.com</strong></a>
            <a className="contactDetailLine" href="mailto:iowaacarpetcare@gmail.com"><span>Additional Email</span><strong>iowaacarpetcare@gmail.com</strong></a>
            <a className="contactWhatsApp" href="https://wa.me/12282279301?text=Hi%20I%27d%20like%20to%20ask%20about%20your%20cleaning%20services." target="_blank" rel="noopener noreferrer">Message us on WhatsApp ↗</a>
          </aside>
        </section>
        <section className="contactIntro">
          <div className="contactEyebrow">HELP US UNDERSTAND THE JOB</div>
          <h2>A few useful details make the conversation easier.</h2>
          <p>If you know the material, approximate size, room count, or stain and odor concerns, include them in your enquiry. If you have photos, you can attach them to the email after it opens. We can then discuss the information and suitable next steps.</p>
        </section>
      </div>
    </main>
    <SiteFooter />
  </>;
}
