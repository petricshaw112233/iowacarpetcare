import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Options & Booking Deposits | Iowa Carpet Care",
  description: "Learn how booking deposits and final payments work for Iowa Carpet Care cleaning services. Request an estimate with payment details confirmed in advance.",
  alternates: { canonical: "/payment-options" },
};

export default function PaymentOptionsPage() {
  return (
    <main className="iccHome">
      <SiteHeader />
      <section className="iccHero" style={{ minHeight: "auto", paddingTop: "100px", paddingBottom: "80px" }}>
        <div className="iccHeroCopy">
          <div className="iccEyebrow"><span /> SIMPLE, CLEAR PAYMENT PROCESS</div>
          <h1>Book with a deposit.<br />Pay the <em>balance after.</em></h1>
          <p>Our planned payment approach is designed to make booking your carpet, upholstery or rug cleaning service straightforward.</p>
          <div className="iccHeroActions">
            <Link className="iccButton iccButtonPrimary" href="/contact-us#contact-form">Request an estimate <span>↗</span></Link>
            <a className="iccHeroCall" href="tel:+12282279301">Call +1 (228) 227-9301</a>
          </div>
        </div>
      </section>
      <section className="iccServices sectionPad">
        <div className="iccSectionIntro">
          <div><div className="iccEyebrow"><span /> DEPOSIT + REMAINING BALANCE</div><h2>Two simple <em>steps.</em></h2></div>
          <p>We’ll confirm the deposit amount, service details and accepted payment methods in your estimate before you book.</p>
        </div>
        <div className="iccServiceGrid">
          <article className="iccServiceCard"><div className="iccServiceBody"><span className="iccServiceNumber">01</span><h3>Deposit to confirm your booking</h3><p>Once your estimate and service details are agreed, a deposit may be required to reserve your appointment. The deposit amount and due date will be stated before you confirm.</p></div></article>
          <article className="iccServiceCard"><div className="iccServiceBody"><span className="iccServiceNumber">02</span><h3>Remaining balance after service</h3><p>The remaining balance is due after the cleaning service is completed, according to the payment terms provided with your estimate.</p></div></article>
        </div>
      </section>
      <section className="iccApproach">
        <div className="iccApproachCopy">
          <div className="iccEyebrow"><span /> BEFORE YOU BOOK</div>
          <h2>Clear terms.<br /><em>No surprises.</em></h2>
          <p>Deposit percentage or amount, payment methods, cancellation or rescheduling terms, and any applicable fees must be confirmed in your written estimate or booking confirmation. Please review those details before paying.</p>
          <Link className="iccButton iccButtonOutline" href="/contact-us#contact-form">Ask about payment terms <span>↗</span></Link>
        </div>
      </section>
      <section className="iccFinalCta">
        <div><div className="iccEyebrow"><span /> GET YOUR SERVICE ESTIMATE</div><h2>Ready to <em>book?</em></h2><p>Tell us what needs cleaning and we’ll confirm service and payment details.</p></div>
        <div className="iccFinalActions"><Link className="iccButton iccButtonLight" href="/contact-us#contact-form">Request an estimate <span>↗</span></Link><a href="tel:+12282279301">+1 (228) 227-9301</a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
