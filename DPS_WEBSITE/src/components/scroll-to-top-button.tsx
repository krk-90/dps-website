"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { locale } = useLocale();

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 320);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="gallery-scroll-top"
      type="button"
      aria-label={locale === "en" ? "Back to top" : "పైకి వెళ్ళండి"}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
