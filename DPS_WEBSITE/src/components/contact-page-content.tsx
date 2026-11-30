"use client";

import { Building2, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { merchant } from "@/lib/merchant";

export function ContactPageContent() {
  const { locale } = useLocale();
  const en = locale === "en";

  return (
    <main>
      <section className="legal-hero section-wrap">
        <span className="eyebrow">{en ? "Contact Us" : "సంప్రదించండి"}</span>
        <h1>{en ? "Talk to us." : "మాతో మాట్లాడండి."}</h1>
        <p>{en ? "Questions about the Dhammapada Philomath Society or its community activities? Reach us using the contact details below." : "ధమ్మపద ఫిలోమత్ సొసైటీ లేదా సమాజ కార్యక్రమాల గురించి ప్రశ్నలున్నాయా? క్రింది వివరాల ద్వారా మమ్మల్ని సంప్రదించండి."}</p>
      </section>
      <section className="contact-layout section-wrap">
        <div className="contact-card">
          <div><Building2 /><span>{en ? "Organisation" : "సంస్థ"}</span><strong>{merchant.registrant}</strong></div>
          <div><Globe2 /><span>{en ? "Website" : "వెబ్‌సైట్"}</span><a href={merchant.website}>{merchant.website.replace("https://", "")}</a></div>
          <div><Phone /><span>{en ? "Telephone" : "టెలిఫోన్"}</span><a href={`tel:${merchant.phoneHref}`}>{merchant.phone}</a></div>
          <div><Mail /><span>{en ? "Email" : "ఇమెయిల్"}</span><a href={`mailto:${merchant.email}`}>{merchant.email}</a></div>
          <div><MapPin /><span>{en ? "Address" : "చిరునామా"}</span><address>{merchant.address}</address></div>
        </div>
        <aside className="compliance-note">
          <h2>{en ? "We'd love to hear from you" : "మీ నుంచి వినడానికి సంతోషిస్తాము"}</h2>
          <p>{en ? "Get in touch to learn more about our work, share feedback, or ask how you can connect with the DPS community." : "మా పని గురించి తెలుసుకోవడానికి, అభిప్రాయాన్ని పంచుకోవడానికి లేదా డీపీఎస్ సమాజంతో ఎలా అనుసంధానం కావాలో అడగడానికి మమ్మల్ని సంప్రదించండి."}</p>
          <p><a href={`mailto:${merchant.email}`}>{en ? "Send us an email" : "మాకు ఇమెయిల్ పంపండి"} →</a></p>
        </aside>
      </section>
    </main>
  );
}
