"use client";

import type { FormEvent } from "react";

const WHATSAPP_NUMBER = "916381864001";

export function EnquiryForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Message: ${formData.get("message")}`,
    ].join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="enquiry-name">Your name</label>
      <input id="enquiry-name" name="name" required autoComplete="name" placeholder="Your name" className="field" />
      <label className="sr-only" htmlFor="enquiry-phone">Phone number</label>
      <input id="enquiry-phone" name="phone" required type="tel" inputMode="tel" pattern="[0-9+ ]{10,15}" autoComplete="tel" placeholder="Phone number" className="field" />
      <label className="sr-only" htmlFor="enquiry-message">What do you need?</label>
      <textarea id="enquiry-message" name="message" required rows={4} placeholder="What do you need?" className="field" />
      <button type="submit" className="btn">Send on WhatsApp</button>
    </form>
  );
}
