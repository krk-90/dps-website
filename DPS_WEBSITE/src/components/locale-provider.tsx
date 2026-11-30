"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/locale";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);
const localeListeners = new Set<() => void>();

function subscribeToLocale(listener: () => void) {
  localeListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSavedLocale(): Locale {
  return window.localStorage.getItem("dps-locale") === "en" ? "en" : "te";
}

export function LocaleProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocale, getSavedLocale, () => initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(nextLocale: Locale) {
    window.localStorage.setItem("dps-locale", nextLocale);
    document.documentElement.lang = nextLocale;
    localeListeners.forEach((listener) => listener());
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}