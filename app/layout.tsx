import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import NoScrollOnNav from "@/components/NoScrollOnNav";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import FounderNoteModal from "@/components/FounderNoteModal";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bizboxstory.com"),
  title: "BizBox Story | AI-Powered Digital Marketing Agency",
  description: "Revenue-driven digital marketing agency helping SMEs scale with AI SEO, Content Marketing, Google Ads & Social Media. Serving US, UK, Australia & India.",
  authors: [{ name: "Shay Mehta", url: "https://shaymehta.com" }],
  publisher: "BizBox Story",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "BizBox Story",
  "url": "https://bizboxstory.com",
  "@id": "https://bizboxstory.com/#organization",
  "logo": "https://bizboxstory.com/images/logo.png",
  "image": "https://bizboxstory.com/images/logo.png",
  "email": "info@bizboxstory.com",
  "telephone": "+1-508-786-8636",
  "founder": {
    "@type": "Person",
    "name": "Shailesh (Shay) Mehta",
    "url": "https://bizboxstory.com/shay-mehta"
  },
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "1285 Main St",
      "addressLocality": "Holden",
      "addressRegion": "MA",
      "postalCode": "01520",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "122, Woodstock Ave, Nirvana Country, Sector 50",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "postalCode": "122018",
      "addressCountry": "IN"
    }
  ],
  "areaServed": ["US", "GB", "AU", "CA", "AE", "IN"],
  "description": "Revenue-driven digital marketing agency helping SMEs scale with AI SEO, Content Marketing, Google Ads & Social Media.",
  "sameAs": [
    "https://www.facebook.com/bizboxstory",
    "https://twitter.com/bizboxstory",
    "https://www.instagram.com/bizboxstory/",
    "https://www.linkedin.com/company/bizboxstory",
    "https://www.youtube.com/channel/UCe9JMzeUCb1X1AtLnQgn0Bw"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} font-dm h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-brand-ink bg-brand-surface selection:bg-brand-gold selection:text-brand-ink overflow-x-hidden" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <GoogleAnalytics />
        <MetaPixel />
        <NoScrollOnNav />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <FounderNoteModal />
      </body>
    </html>
  );
}
