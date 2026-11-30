"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Users } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

export default function Home() {
  const { locale } = useLocale();
  const en = locale === "en";
  return (
    <main>
      <section className="home-hero">
        <Image src="https://images.unsplash.com/photo-1600618528240-fb9fc964b853?auto=format&fit=crop&w=2200&q=90" alt={en ? "Dhamma community in meditation" : "ధ్యానంలో ఉన్న ధమ్మ సమాజం"} fill priority sizes="100vw" />
        <div className="hero-overlay" />
        <div className="hero-content"><span className="eyebrow light">{en ? "Dhammapada Philomath Society · Hyderabad" : "ధమ్మపద ఫిలోమత్ సొసైటీ · హైదరాబాద్"}</span><h1>{en ? <>Learn the Dhamma.<br />Walk with community.</> : <>ధమ్మాన్ని నేర్చుకోండి.<br />సమాజంతో నడవండి.</>}</h1><p>{en ? "A community platform for bringing wisdom, compassion and service into life through Dhammachari training." : "ధమ్మచారి శిక్షణ ద్వారా జ్ఞానం, కరుణ, సేవలను జీవితంలో ఆచరించే సమాజ వేదిక."}</p><div className="hero-actions"><Link className="button coral" href="/gallery">{en ? "Explore the gallery" : "గ్యాలరీని చూడండి"} <ArrowRight size={18} /></Link><Link className="text-link light" href="/contact">{en ? "Contact us" : "మమ్మల్ని సంప్రదించండి"}</Link></div></div>
        <div className="hero-note"><strong>20+</strong><span>{en ? "years of community-based Dhamma service" : "ఏళ్ల సమాజ ఆధారిత ధమ్మ సేవ"}</span></div>
      </section>
      <section className="pathways section-wrap"><div className="section-intro"><span className="eyebrow">{en ? "Explore DPS" : "డీపీఎస్‌ను తెలుసుకోండి"}</span><h2>{en ? "Dhamma becomes a way of life when we practise together." : "కలిసి ఆచరించినప్పుడే ధమ్మం జీవన మార్గమవుతుంది."}</h2><p>{en ? "Discover our community and get in touch to learn more." : "మా సమాజాన్ని తెలుసుకోండి, మరిన్ని వివరాల కోసం మమ్మల్ని సంప్రదించండి."}</p></div><div className="pathway-list"><Link href="/contact"><span><Users /></span><div><small>{en ? "01 · Connection" : "01 · అనుబంధం"}</small><h3>{en ? "Contact us" : "మమ్మల్ని సంప్రదించండి"}</h3><p>{en ? "Reach out with questions or to connect with our community." : "ప్రశ్నలతో లేదా మా సమాజంతో అనుసంధానం కోసం మమ్మల్ని సంప్రదించండి."}</p></div><ArrowRight /></Link><Link href="/gallery"><span><BookOpen /></span><div><small>{en ? "02 · Moments" : "02 · క్షణాలు"}</small><h3>{en ? "Community gallery" : "సమాజ గ్యాలరీ"}</h3><p>{en ? "Browse moments from Dhamma learning and community gatherings." : "ధమ్మ అధ్యయనం, సమాజ సమావేశాల జ్ఞాపకాలను చూడండి."}</p></div><ArrowRight /></Link><Link href="/gallery"><span><CalendarDays /></span><div><small>{en ? "03 · Community" : "03 · సమాజం"}</small><h3>{en ? "Our activities" : "మా కార్యక్రమాలు"}</h3><p>{en ? "See the people, places and shared experiences of DPS." : "డీపీఎస్ ప్రజలు, ప్రదేశాలు, అనుభవాలను చూడండి."}</p></div><ArrowRight /></Link></div></section>
      <section className="quote-band"><blockquote>{en ? "“Dhamma blossoms not in words, but in the way we live.”" : "“ధమ్మం మాటల్లో కాదు, మన జీవన విధానంలో వికసిస్తుంది.”"}</blockquote><span>{en ? "Dhammapada Philomath Society" : "ధమ్మపద ఫిలోమత్ సొసైటీ"}</span></section>
    </main>
  );
}
