"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

export default function NotFound() {
  const { locale } = useLocale();
  const en = locale === "en";

  return (
    <main className="not-found-page">
      <section className="not-found-content" aria-labelledby="not-found-title">
        <div className="not-found-mark" aria-hidden="true">404</div>
        <span className="eyebrow">{en ? "A quiet detour" : "ఒక చిన్న దారి మళ్లింపు"}</span>
        <h1 id="not-found-title">
          {en ? "This page could not be found." : "ఈ పేజీ కనిపించలేదు."}
        </h1>
        <p>
          {en
            ? "The page may have moved, or the link may be out of date. Let’s find our way back to the community."
            : "ఈ పేజీ మారి ఉండవచ్చు లేదా లింక్ పాతదై ఉండవచ్చు. సమాజం దగ్గరకు తిరిగి వెళ్దాం."}
        </p>
        <nav className="not-found-actions" aria-label={en ? "404 page navigation" : "404 పేజీ నావిగేషన్"}>
          <Link className="button coral" href="/">
            <ArrowLeft size={17} />
            {en ? "Back to home" : "హోమ్‌కు వెళ్ళండి"}
          </Link>
          <Link className="not-found-gallery-link" href="/gallery">
            {en ? "Visit the gallery" : "గ్యాలరీని చూడండి"}
            <ArrowRight size={17} />
          </Link>
        </nav>
      </section>
    </main>
  );
}
