"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { ScrollToTopButton } from "@/components/scroll-to-top-button";
import { galleryItems } from "@/data/gallery";

export function GalleryPageContent() {
  const { locale } = useLocale();
  const en = locale === "en";

  return (
    <main>
      <section className="legal-hero section-wrap gallery-heading">
        <span className="eyebrow">{en ? "Our community" : "మా సమాజం"}</span>
        <h1>{en ? "Moments together." : "కలిసి గడిపిన క్షణాలు."}</h1>
        <p>{en ? "A glimpse of the learning, practice and connection that bring our community together." : "మన సమాజాన్ని కలిపే అభ్యాసం, సాధన, అనుబంధాల కొన్ని జ్ఞాపకాలు."}</p>
      </section>
      <section className="section-wrap gallery-grid" aria-label={en ? "Community photo gallery" : "సమాజ చిత్రాల గ్యాలరీ"}>
        {galleryItems.map((item, index) => (
          <article className="gallery-card" key={item.slug}>
            <Link className="gallery-card-link" href={`/gallery/${item.slug}`}>
              <div className="gallery-photo">
                <Image src={item.image} alt={item.alt} fill loading={index < 3 ? "eager" : "lazy"} sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" />
              </div>
              <div className="gallery-caption">
                <span>{en ? item.category.en : item.category.te}</span>
                <h2>{en ? item.title.en : item.title.te}</h2>
              </div>
            </Link>
          </article>
        ))}
      </section>
      <ScrollToTopButton />
    </main>
  );
}
