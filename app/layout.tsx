import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harshini A | AI Engineer & IoT Developer",
  description:
    "Portfolio of Harshini A — AI Engineer, IoT Developer, and ML Researcher. Building intelligent systems that bridge cutting-edge AI and real-world impact.",
  keywords: [
    "AI Engineer",
    "IoT Developer",
    "Machine Learning",
    "TensorFlow",
    "Python",
    "React",
    "FastAPI",
    "Portfolio",
  ],
  authors: [{ name: "Harshini A" }],
  openGraph: {
    title: "Harshini A | AI Engineer & IoT Developer",
    description:
      "Building intelligent systems that bridge cutting-edge AI and real-world impact.",
    type: "website",
    url: "https://ai-engineer-portfolio-1.vercel.app",
    images: [
      {
        url: "https://ai-engineer-portfolio-1.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Harshini A — AI & IoT Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshini A | AI Engineer & IoT Developer",
    description: "Building intelligent systems that bridge cutting-edge AI and real-world impact.",
    images: ["https://ai-engineer-portfolio-1.vercel.app/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmMono.variable} ${inter.variable} bg-[#050508]`}
    >
      <body className="font-sans antialiased bg-[#050508] text-[#F0F4FF] overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
