import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import ScrollProgress from "@/components/effects/ScrollProgress";
import SmoothScroll from "@/components/providers/SmoothScroll";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),

  title: {
    default: "Nitin Khanna | Full Stack Developer",
    template: "%s | Nitin Khanna",
  },

  description:
    "Nitin Khanna is a Full Stack Developer specializing in React, Next.js, Node.js, Express.js, MongoDB, and TypeScript. Explore my portfolio, projects, and skills.",

  keywords: [
    "Nitin Khanna",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "TypeScript",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
  ],

  authors: [
    {
      name: "Nitin Khanna",
    },
  ],

  creator: "Nitin Khanna",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Nitin Khanna | Full Stack Developer",
    description:
      "Portfolio of Nitin Khanna showcasing modern Full Stack web applications.",

    url: "https://your-domain.vercel.app",

    siteName: "Nitin Khanna Portfolio",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nitin Khanna Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nitin Khanna | Full Stack Developer",
    description:
      "Portfolio showcasing modern Full Stack web applications.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>

        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",

              "@type": "Person",

              name: "Nitin Khanna",

              url: "https://your-domain.vercel.app",

              image:
                "https://your-domain.vercel.app/images/profile.jpg",

              jobTitle: "Full Stack Developer",

              email: "mailto:nitinkhanna1119@gmail.com",

              telephone: "+918307412260",

              address: {
                "@type": "PostalAddress",
                addressLocality: "Sonipat",
                addressRegion: "Haryana",
                addressCountry: "India",
              },

              sameAs: [
                "https://github.com/your-github",
                "https://linkedin.com/in/your-linkedin",
              ],
            }),
          }}
        />

        <SmoothScroll>
          <ScrollProgress />
          {children}
        </SmoothScroll>

      </body>
    </html>
  );
}