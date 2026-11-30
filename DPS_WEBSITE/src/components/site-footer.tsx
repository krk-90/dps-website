"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/components/locale-provider";

export function SiteFooter() {
  const { locale } = useLocale();
  const en = locale === "en";
  return <footer className="site-footer"><div><Image className="footer-logo" src="/DPS_Logo.jpeg" alt="Dhammapada Philomath Society logo" width={1155} height={768} /><p>{en ? "Dhammapada Philomath Society" : "ధమ్మపద ఫిలోమత్ సొసైటీ"}<br /><small>{en ? "Wisdom · Compassion · Community" : "జ్ఞానం · కరుణ · సమాజం"}</small></p></div><nav><Link href="/">{en ? "Home" : "హోమ్"}</Link><Link href="/gallery">{en ? "Gallery" : "గ్యాలరీ"}</Link><Link href="/contact">{en ? "Contact Us" : "సంప్రదించండి"}</Link></nav><small>© {new Date().getFullYear()} {en ? "Dhammapada Philomath Society. For the community." : "ధమ్మపద ఫిలోమత్ సొసైటీ. సమాజం కోసం."}</small></footer>;
}