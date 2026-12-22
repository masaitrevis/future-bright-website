import { contactEmail } from "@/lib/contactEmail";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { initDatabase } from "@/db/init";

// Initialize database on app start
initDatabase().catch(console.error);

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const SITE_URL = "https://www.fbrightventures.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Future Bright Ventures Ltd | Business Excellence, Sustainability, Strategy & Service",
    template: "%s | Future Bright Ventures Ltd",
  },
  description:
    "Future Bright Ventures Ltd — Where Business Excellence meets Sustainability, Strategy & Service. A dynamic East African conglomerate with subsidiaries in consultancy, training, eco-farming, travel, real estate, hospitality, and CSR.",
  keywords: [
    "Future Bright Ventures",
    "Bright Elite",
    "Nairobi",
    "Kenya",
    "East Africa",
    "consultancy",
    "training",
    "eco-farming",
    "real estate",
    "tours",
    "travel",
    "corporate",
    "sustainability",
  ],
  authors: [{ name: "Future Bright Ventures Ltd" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Future Bright Ventures Ltd",
    description:
      "Where Business Excellence meets Sustainability, Strategy & Service",
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: "Future Bright Ventures Ltd",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Future Bright Ventures Ltd — Business Excellence, Sustainability, Strategy & Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Future Bright Ventures Ltd",
    description:
      "Where Business Excellence meets Sustainability, Strategy & Service",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Future Bright Ventures Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-main.jpg`,
  description:
    "A dynamic East African conglomerate with subsidiaries in consultancy, training, eco-farming, travel, real estate, hospitality, and CSR.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  email: contactEmail,
  telephone: "+254720938031",
  sameAs: [
    "https://www.tiktok.com/@FUTUREBRIGHTVENTURES",
    "https://facebook.com/share/1XRk1ii3Jy",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Future Bright Ventures Ltd",
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
