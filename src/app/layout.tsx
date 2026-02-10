import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGradient } from "@/components/BackgroundGradient";

export const metadata: Metadata = {
  title: "Naqash Amjad | Full Stack Developer",
  description:
    "Full Stack Developer with expertise in MERN stack, system architecture, and scalable web applications. Building solutions at the intersection of research and production.",
  keywords: [
    "Full Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Web Development",
  ],
  authors: [{ name: "Naqash Amjad", url: "https://naqashamjad.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://naqashamjad.com",
    title: "Naqash Amjad | Full Stack Developer",
    description:
      "Full Stack Developer with expertise in MERN stack and system architecture.",
    siteName: "Naqash Amjad Portfolio",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-text overflow-x-hidden">
        <BackgroundGradient />
        <CustomCursor />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
