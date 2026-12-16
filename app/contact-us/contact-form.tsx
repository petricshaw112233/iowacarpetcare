"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone") || "Not provided"],
      ["Service", data.get("service")],
      ["Property type", data.get("propertyType")],
      ["City / ZIP code", data.get("location")],
      ["Approximate size", data.get("size") || "Not provided"],
      ["Cleaning details", data.get("message")],
    ];
    const body = fields.map(([label, value]) => label + ": " + String(value ?? "")).join("\n");
    const subject = encodeURIComponent("Iowa Carpet Care — Cleaning Enquiry");
    window.location.href = "mailto:info@iowacarpetcare.com?subject=" + subject + "&body=" + encodeURIComponent(body);
  }

  function handleWhatsApp() {
    const form = document.querySelector<HTMLFormElement>("#contact-form form");
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone") || "Not provided"],
      ["Service", data.get("service")],
      ["Property type", data.get("propertyType")],
      ["City / ZIP code", data.get("location")],
      ["Approximate size", data.get("size") || "Not provided"],
      ["Cleaning details", data.get("message")],
    ];
    const body = fields.map(([label, value]) => label + ": " + String(value ?? "")).join("\\n");
    window.open("https://wa.me/12282279301?text=" + encodeURIComponent("Hello Iowa Carpet Care, I'd like to request a quote.\\n\\n" + body), "_blank", "noopener,noreferrer");
  }

  return <form onSubmit={handleSubmit}>
    <div className="contactFormGrid">
      <div className="contactField"><label htmlFor="contact-name">Full name *</label><input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required /></div>
      <div className="contactField"><label htmlFor="contact-email">Email address *</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
      <div className="contactField"><label htmlFor="contact-phone">Phone number</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 (___) ___-____" /></div>
      <div className="contactField"><label htmlFor="contact-service">What needs cleaning? *</label><select id="contact-service" name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Carpet cleaning</option><option>Upholstery cleaning</option><option>Area rug cleaning</option><option>Commercial carpet cleaning</option><option>Not sure — need guidance</option></select></div>
      <div className="contactField"><label htmlFor="contact-property">Property type *</label><select id="contact-property" name="propertyType" defaultValue="" required><option value="" disabled>Select property type</option><option>Residential</option><option>Commercial</option><option>Other</option></select></div>
      <div className="contactField"><label htmlFor="contact-location">City and ZIP code *</label><input id="contact-location" name="location" autoComplete="postal-code" placeholder="City, IA ZIP" required /></div>
      <div className="contactField contactFieldFull"><label htmlFor="contact-size">Approximate area, rooms, or item size</label><input id="contact-size" name="size" placeholder="e.g. 3 rooms, one sectional sofa, 8 × 10 ft rug" /></div>
      <div className="contactField contactFieldFull"><label htmlFor="contact-message">Tell us a little more *</label><textarea id="contact-message" name="message" placeholder="Describe the material, stains, odors, condition, or any questions you have..." required /></div>
    </div>
    <div className="contactFormActions"><button className="contactSubmit" type="submit">Prepare my email enquiry <span>↗</span></button><button className="contactWhatsAppSubmit" type="button" onClick={handleWhatsApp}>Send enquiry on WhatsApp <span>↗</span></button></div>
    <p className="contactFormNote">Choose email or WhatsApp. Your selected app opens with the enquiry details filled in; review the message and press Send to contact us.</p>
  </form>;
}
