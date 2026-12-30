import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const title = "BIPE | Postgraduate degrees and corporate training";
const description =
  "UK MBA, European Master’s and DBA routes for working professionals, plus CPD courses and corporate training, led by Dr Asif Zaman, PhD.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bipeducation.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "BIPE", locale: "en_GB", type: "website", images: ["/images/corporate-training.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
