import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MobileActionBar } from "@/components/shared/MobileActionBar";
import { SITE_CONFIG } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Authentic Ayurvedic Healing in Mumbai`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Mumbai's most trusted Ayurvedic hospital offering Panchakarma, Shirodhara, Abhyanga & 80+ authentic treatments. 25+ years of holistic healing. Book your consultation today.",
  keywords: [
    "Ayurvedic hospital Mumbai",
    "Panchakarma Mumbai",
    "Ayurveda treatment Mumbai",
    "Shirodhara treatment",
    "holistic healing Mumbai",
    "Ayurvedic doctor Mumbai",
    "Kerala Ayurveda Mumbai",
    "Bandra Ayurvedic hospital",
    "detox treatment Mumbai",
    "Ayurvedic wellness center",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dhanvantarihospital.com",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Ancient Wisdom, Modern Healing`,
    description:
      "Experience the transformative power of authentic Ayurvedic healing. Mumbai's premier wellness destination for over 25 years.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Ancient Wisdom, Modern Healing`,
    description: "Mumbai's most trusted Ayurvedic hospital — 25+ years of holistic healing.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: "https://dhanvantarihospital.com",
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, Wellness Avenue, Bandra West",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400050",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.0595,
    longitude: 72.8296,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  medicalSpecialty: "Ayurveda",
  priceRange: "₹₹₹",
  image: "/og-image.jpg",
  sameAs: [SITE_CONFIG.instagram, SITE_CONFIG.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="font-sans bg-white text-dark antialiased">
        <TopBar />
        <Navbar />
        <main className="pb-16 lg:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileActionBar />
      </body>
    </html>
  );
}
