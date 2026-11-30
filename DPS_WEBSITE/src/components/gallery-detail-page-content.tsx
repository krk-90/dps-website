"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollToTopButton } from "@/components/scroll-to-top-button";
import { useLocale } from "@/components/locale-provider";
import type { GalleryItem } from "@/data/gallery";

export function GalleryDetailPageContent({ item }: { item: GalleryItem }) {
  const { locale } = useLocale();
  const en = locale === "en";
  const photos = [{ src: item.image, alt: item.alt }, ...item.images];
  const photoCount = photos.length;
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const activePhoto = photos[activePhotoIndex];

  function movePhoto(direction: -1 | 1) {
    setActivePhotoIndex((current) => (current + direction + photoCount) % photoCount);
  }

  useEffect(() => {
    if (!viewerOpen) return;

    const dialog = viewerRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [viewerOpen]);

  useEffect(() => {
    if (!viewerOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        setActivePhotoIndex((current) => (current - 1 + photoCount) % photoCount);
      }
      if (event.key === "ArrowRight") {
        setActivePhotoIndex((current) => (current + 1) % photoCount);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewerOpen, photoCount]);

  return (
    <main>
      <section className="gallery-detail-photo" aria-label={en ? item.title.en : item.title.te}>
        <div className="gallery-detail-photo-background" aria-hidden="true">
          <Image src={activePhoto.src} alt="" fill sizes="100vw" />
        </div>
        <button
          className="gallery-detail-photo-trigger"
          type="button"
          onClick={() => setViewerOpen(true)}
          aria-label={en ? `Open photo: ${activePhoto.alt}` : `చిత్రాన్ని తెరవండి: ${activePhoto.alt}`}
        >
          <Image src={activePhoto.src} alt={activePhoto.alt} fill loading="eager" sizes="100vw" />
        </button>
        <Link className="gallery-detail-back" href="/gallery">
          <ArrowLeft size={17} aria-hidden="true" />
          {en ? "Back to gallery" : "గ్యాలరీకి తిరిగి వెళ్ళండి"}
        </Link>
        {photoCount > 1 && (
          <>
            <button
              className="gallery-detail-photo-arrow previous"
              type="button"
              onClick={() => movePhoto(-1)}
              aria-label={en ? "Previous photo" : "మునుపటి చిత్రం"}
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button
              className="gallery-detail-photo-arrow next"
              type="button"
              onClick={() => movePhoto(1)}
              aria-label={en ? "Next photo" : "తర్వాతి చిత్రం"}
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
            <span className="gallery-detail-photo-count" aria-live="polite">
              {activePhotoIndex + 1} / {photoCount}
            </span>
          </>
        )}
      </section>

      <section className="section-wrap gallery-detail-info">
        <div>
          <span className="eyebrow">{en ? item.category.en : item.category.te}</span>
          <h1>{en ? item.title.en : item.title.te}</h1>
          <p>{en ? item.description.en : item.description.te}</p>
        </div>
        <aside className="gallery-detail-count" aria-label={en ? "Photo count" : "చిత్రాల సంఖ్య"}>
          <span>{en ? "Photos in this story" : "ఈ కథనంలోని చిత్రాలు"}</span>
          <strong>{item.images.length + 1}</strong>
        </aside>
      </section>

      <section className="section-wrap gallery-detail-gallery">
        <div className="gallery-detail-gallery-heading">
          <span className="eyebrow">{en ? "Photo collection" : "చిత్రాల సమాహారం"}</span>
          <h2>{en ? "More moments" : "మరిన్ని క్షణాలు"}</h2>
        </div>
        {item.images.length > 0 ? (
          <div className="gallery-detail-grid">
            {item.images.map((image, index) => (
              <button
                className="gallery-detail-image"
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => {
                  setActivePhotoIndex(index + 1);
                  setViewerOpen(true);
                }}
                aria-label={
                  en
                    ? `Open photo ${index + 2} of ${photoCount}: ${image.alt}`
                    : `${photoCount} చిత్రాల్లో ${index + 2}వ చిత్రాన్ని తెరవండి: ${image.alt}`
                }
              >
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 100vw, 50vw" />
              </button>
            ))}
          </div>
        ) : (
          <p className="gallery-detail-empty">
            {en ? "More photos will be added here soon." : "మరిన్ని చిత్రాలు త్వరలో ఇక్కడ జోడించబడతాయి."}
          </p>
        )}
      </section>
      {viewerOpen && (
        <dialog
          className="gallery-lightbox"
          ref={viewerRef}
          aria-label={en ? "Photo viewer" : "చిత్ర వీక్షణ"}
          onCancel={(event) => {
            event.preventDefault();
            setViewerOpen(false);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setViewerOpen(false);
          }}
        >
          <div className="gallery-lightbox-background" aria-hidden="true">
            <Image src={activePhoto.src} alt="" fill sizes="100vw" />
          </div>
          <div className="gallery-lightbox-toolbar">
            <span aria-live="polite">{activePhotoIndex + 1} / {photoCount}</span>
            <button
              className="gallery-lightbox-close"
              type="button"
              onClick={() => setViewerOpen(false)}
              aria-label={en ? "Close photo viewer" : "చిత్ర వీక్షణను మూసివేయండి"}
            >
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <div className="gallery-lightbox-stage">
            {photoCount > 1 && (
              <button
                className="gallery-lightbox-arrow previous"
                type="button"
                onClick={() => movePhoto(-1)}
                aria-label={en ? "Previous photo" : "మునుపటి చిత్రం"}
              >
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
            )}
            <div className="gallery-lightbox-image">
              <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="100vw" />
            </div>
            {photoCount > 1 && (
              <button
                className="gallery-lightbox-arrow next"
                type="button"
                onClick={() => movePhoto(1)}
                aria-label={en ? "Next photo" : "తర్వాతి చిత్రం"}
              >
                <ChevronRight size={28} aria-hidden="true" />
              </button>
            )}
          </div>
          {photoCount > 1 && (
            <div className="gallery-lightbox-thumbnails" aria-label={en ? "Choose a photo" : "చిత్రాన్ని ఎంచుకోండి"}>
              {photos.map((photo, index) => (
                <button
                  className={index === activePhotoIndex ? "gallery-lightbox-thumbnail active" : "gallery-lightbox-thumbnail"}
                  key={`${photo.src}-${index}`}
                  type="button"
                  onClick={() => setActivePhotoIndex(index)}
                  aria-label={en ? `Show photo ${index + 1}: ${photo.alt}` : `${index + 1}వ చిత్రాన్ని చూపించండి: ${photo.alt}`}
                  aria-current={index === activePhotoIndex ? "true" : undefined}
                >
                  <span>
                    <Image src={photo.src} alt="" fill sizes="80px" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </dialog>
      )}
      <ScrollToTopButton />
    </main>
  );
}
