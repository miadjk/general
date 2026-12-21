import { Epilogue, Baskervville, Inter, Caveat } from "next/font/google";
import cafeConfig from "@/data/cafeConfig";
import "./globals.css";

const epilogue = Epilogue({ subsets: ["latin"], variable: "--font-epilogue", display: "swap" });
const baskervville = Baskervville({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-baskervville",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata = {
  metadataBase: new URL(cafeConfig.seo.siteUrl),
  title: cafeConfig.seo.title,
  description: cafeConfig.seo.description,
  // A concept site should not be indexed as if it were the café's real website.
  robots: { index: false, follow: false },
  openGraph: {
    title: cafeConfig.seo.title,
    description: cafeConfig.seo.description,
    images: [cafeConfig.hero.image.src],
    type: "website",
  },
};

export const viewport = {
  themeColor: cafeConfig.colors.cream,
};

function brandVars(colors) {
  return {
    "--brand-cream": colors.cream,
    "--brand-beige": colors.beige,
    "--brand-brown": colors.brown,
    "--brand-latte": colors.latte,
    "--brand-pink": colors.pink,
    "--brand-white": colors.white,
    "--brand-ink": colors.ink,
  };
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      style={brandVars(cafeConfig.colors)}
      className={`${epilogue.variable} ${baskervville.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink font-sans">{children}</body>
    </html>
  );
}
