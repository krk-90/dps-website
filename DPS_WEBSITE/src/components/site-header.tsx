"use client";

import Link from "next/link";
import Image from "next/image";
import { Languages, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/locale-provider";

const links = {
  te: [["హోమ్", "/"], ["గ్యాలరీ", "/gallery"], ["సంప్రదించండి", "/contact"]],
  en: [["Home", "/"], ["Gallery", "/gallery"], ["Contact Us", "/contact"]],
};

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale } = useLocale();
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label={locale === "te" ? "ధమ్మపద ఫిలోమత్ సొసైటీ హోమ్" : "Dhammapada Philomath Society home"}>
        <Image className="brand-logo" src="/DPS_Logo.jpeg" alt="Dhammapada Philomath Society logo" width={1155} height={768} priority />
        <span>{locale === "te" ? "ధమ్మపద ఫిలోమత్ సొసైటీ" : "Dhammapada Philomath Society"}</span>
      </Link>
      <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label={locale === "te" ? "నావిగేషన్ తెరవండి" : "Toggle navigation"} aria-expanded={open}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label={locale === "te" ? "ప్రధాన నావిగేషన్" : "Main navigation"}>
        {links[locale].map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <button className="language-toggle" onClick={() => setLocale(locale === "te" ? "en" : "te")} title={locale === "te" ? "Switch to English" : "తెలుగులోకి మార్చండి"}><Languages size={16} />{locale === "te" ? "English" : "తెలుగు"}</button>
      </nav>
    </header>
  );
}