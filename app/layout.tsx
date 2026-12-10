import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { ogImage, profile, siteUrl } from "@/lib/portfolio-data";
import { Intro } from "@/components/intro";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${profile.name} — AI & Data Science Undergraduate | Software Engineering Portfolio`;
const description =
  "Portfolio of Harshini A, B.Tech AI & Data Science student at Coimbatore Institute of Technology. Project case studies in FastAPI, React, OR-Tools optimisation and IoT, with internship experience and hackathon results.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s" },
  description,
  keywords: ["Harshini A", "AI and Data Science", "Coimbatore Institute of Technology", "software engineering intern", "FastAPI", "React", "OR-Tools", "IoT"],
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "profile", url: "/", siteName: `${profile.name} — Portfolio`, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "B.Tech student, Artificial Intelligence and Data Science",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Coimbatore Institute of Technology" },
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${dmMono.variable} ${inter.variable} bg-[#0B0B0B]`}>
      <body className="overflow-x-hidden bg-[#0B0B0B] font-sans text-[#F0F4FF] antialiased">
        {/* Runs before first paint: skip the intro if it already played in this tab. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("introSeen"))document.documentElement.dataset.intro="seen"}catch(e){}`,
          }}
        />
        <Intro />
        <a href="#main" className="skip-link">Skip to content</a>
        <MotionProvider>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
