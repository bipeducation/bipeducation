import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { basePath } from "@/lib/site";
import "./globals.css";
import "./lms.css";

const playfair = localFont({
  src: "./fonts/playfair-display.woff2",
  weight: "400 900",
  variable: "--font-playfair",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bipeducation.com"),
  title: "BIPE",
  // The draft on GitHub Pages stays out of search engines. The real domain has no
  // base path, so this switches itself off there.
  ...(basePath ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#faf8f1", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
