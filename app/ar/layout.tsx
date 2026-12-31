import localFont from "next/font/local";
import ArFooter from "@/components/ar/Footer";
import ArHeader from "@/components/ar/Header";
import "./ar.css";

// Arabic letters only. adjustFontFallback is off so that Latin letters reach the English fonts.
const amiri = localFont({
  src: "../fonts/amiri-arabic-700.woff2",
  weight: "700",
  variable: "--font-amiri",
  adjustFontFallback: false,
});
const plexArabic = localFont({
  src: [
    { path: "../fonts/plex-arabic-400.woff2", weight: "400" },
    { path: "../fonts/plex-arabic-600.woff2", weight: "600" },
  ],
  variable: "--font-plex-arabic",
  adjustFontFallback: false,
});

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className={`ar ${amiri.variable} ${plexArabic.variable}`}>
      <a href="#main" className="skip">انتقل إلى المحتوى</a>
      <ArHeader />
      <main id="main">{children}</main>
      <ArFooter />
    </div>
  );
}
