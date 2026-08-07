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
  metadataBase: new URL("https://nitin-portfolio-ivory.vercel.app"),

  title: {
    default: "Nitin Khanna | Full Stack Developer",
    template: "%s | Nitin Khanna",
  },

  description:
    "Nitin Khanna is a Full Stack Developer specializing in React, Next.js, TypeScript, Node.js, Express.js and MongoDB. Explore my portfolio, featured projects, technical skills and professional experience.",

  keywords: [
    "Nitin Khanna",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "Backend Developer",
    "Software Engineer",
    "Web Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "TypeScript",
    "Portfolio",
    "React Portfolio",
    "Next.js Portfolio",
    "Java Developer",
  ],

  authors: [
    {
      name: "Nitin Khanna",
      url: "https://nitin-portfolio-ivory.vercel.app",
    },
  ],

  creator: "Nitin Khanna",

  publisher: "Nitin Khanna",

  alternates: {
    canonical: "https://nitin-portfolio-ivory.vercel.app",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Nitin Khanna | Full Stack Developer",

    description:
      "Explore the portfolio of Nitin Khanna showcasing modern Full Stack web applications built using React, Next.js, TypeScript, Node.js and MongoDB.",

    url: "https://nitin-portfolio-ivory.vercel.app",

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
      "Modern Full Stack Developer Portfolio built using Next.js, React, TypeScript and MongoDB.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  verification: {
    google: "",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nitin Khanna",
    url: "https://nitin-portfolio-ivory.vercel.app",
    image:
      "https://nitin-portfolio-ivory.vercel.app/images/profile.jpg",
    jobTitle: "Full Stack Developer",

    description:
      "Full Stack Developer specializing in React, Next.js, TypeScript, Node.js, Express.js and MongoDB.",

    email: "mailto:nitinkhanna1119@gmail.com",

    telephone: "+918307412260",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      addressCountry: "India",
    },

    sameAs: [
     "https://github.com/itsmekhanna",
     "https://www.linkedin.com/in/nitin-khanna-29695a253/",
   ],

    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST API",
      "Git",
      "GitHub",
    ],
  };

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
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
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