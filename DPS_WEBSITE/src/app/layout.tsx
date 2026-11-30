import type { Metadata } from "next";
import { Noto_Sans_Telugu, Noto_Serif_Telugu } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";

const notoSansTelugu = Noto_Sans_Telugu({
  variable: "--font-telugu-sans",
  subsets: ["telugu"],
});

const notoSerifTelugu = Noto_Serif_Telugu({
  variable: "--font-telugu-serif",
  subsets: ["telugu"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dhammapadaphilomathsociety.com"),
  title: { default: "Dhammapada Philomath Society", template: "%s | DPS" },
  description: "ధమ్మచారి శిక్షణ, ధమ్మ అధ్యయనం మరియు సమాజ అనుసంధానం కోసం ధమ్మపద ఫిలోమత్ సొసైటీ.",
  icons: { icon: "/DPS_Logo.jpeg", apple: "/DPS_Logo.jpeg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="te" data-scroll-behavior="smooth" className={`${notoSansTelugu.variable} ${notoSerifTelugu.variable}`}>
      <body><LocaleProvider initialLocale="te"><SiteHeader />{children}<SiteFooter /></LocaleProvider></body>
    </html>
  );
}
