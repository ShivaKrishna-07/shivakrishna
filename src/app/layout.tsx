import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Montserrat } from "next/font/google";

import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";

import { routes } from "@/data/navigationRoutes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { Analytics } from "@vercel/analytics/react";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});


const montserrat = Montserrat({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://shivakrishna.vercel.app"),
  title: "Shiva Krishna | Software Engineer, Full-Stack & AI Engineer",
  description:
    "Software engineer building AI agents and automation, full-stack products, and scalable backend systems. Explore my work, experience, and technical skills.",
  applicationName: "Shiva Krishna Portfolio",
  authors: [{ name: "Shiva Krishna", url: "https://shivakrishna.vercel.app" }],
  creator: "Shiva Krishna",
  publisher: "Shiva Krishna",
  alternates: { canonical: "/" },
  keywords: [
    "Shiva Krishna",
    "software engineer",
    "full-stack engineer",
    "AI engineer",
    "AI agents",
    "AI automation",
    "backend engineering",
    "React",
    "Next.js",
    "Node.js",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shiva Krishna Portfolio",
    title: "Shiva Krishna | Software Engineer, Full-Stack & AI Engineer",
    description:
      "AI agents and automation, full-stack products, and scalable backend systems—built from interface through deployment.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shiva Krishna’s software engineering portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiva Krishna | Software Engineer, Full-Stack & AI Engineer",
    description:
      "AI agents and automation, full-stack products, and scalable backend systems—built from interface through deployment.",
    images: ["/og-image.png"],
    creator: "@shiva_123_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/brand-mark.svg",
    shortcut: "/brand-mark.svg",
    apple: "/favicon.png",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.className} antialiased`}
      >
        <ThemeProvider attribute="class">
          <AnimatePresence mode="wait" initial={false}>


            <div className="min-h-screen">
              <Navbar routes={routes} />
              <main>{children}</main>
              <Footer/>
            </div>
          </AnimatePresence>
        </ThemeProvider>

        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Shiva Krishna",
                url: "https://shivakrishna.vercel.app",
                image: "https://shivakrishna.vercel.app/og-image.png",
                jobTitle: "Software Engineer",
                description:
                  "Software engineer building AI agents and automation, full-stack products, and scalable backend systems.",
                email: "mailto:shivakrishna6032@gmail.com",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Hyderabad",
                  addressCountry: "IN",
                },
                sameAs: [
                  "https://github.com/ShivaKrishna-07",
                  "https://www.linkedin.com/in/shivaaa07/",
                  "https://leetcode.com/u/shiva__7/",
                  "https://www.geeksforgeeks.org/user/shiva__07/",
                  "https://x.com/shiva_123_",
                ],
                knowsAbout: [
                  "AI agents",
                  "AI automation",
                  "Full-stack development",
                  "Backend engineering",
                  "React",
                  "Next.js",
                  "Node.js",
                  "TypeScript",
                  "AWS",
                  "API integrations",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Shiva Krishna Portfolio",
                url: "https://shivakrishna.vercel.app",
                inLanguage: "en-IN",
                author: { "@type": "Person", name: "Shiva Krishna" },
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
