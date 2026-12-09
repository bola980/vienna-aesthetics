import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vienna Aesthetics | Medical Spa in Holliston, MA",
  description:
    "Bespoke medical aesthetics and advanced anti-aging treatments in Holliston, MA, curated by Danielle Almeida dos Santos. 5.0 stars on Google and Vagaro with 83+ verified client reviews. Call or text (774) 417-1974.",
  openGraph: {
    title: "Vienna Aesthetics | The Art of Refined Natural Aesthetics",
    description:
      "Bespoke medical aesthetics and advanced anti-aging treatments in Holliston, MA. 5.0 stars, 83+ verified reviews. Book online or request a consultation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBFBF9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ivory text-ink font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
