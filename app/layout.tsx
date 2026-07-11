import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chitrangisamal.dev"),
  title: "Chitrangi Samal — Software Engineer",
  description:
    "Final-year CS student building scalable full-stack software and AI-powered applications. Skilled in Python, FastAPI, React, TypeScript, PostgreSQL, and RAG systems.",
  keywords: [
    "Chitrangi Samal",
    "Software Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "AI Engineer",
    "Computer Science Portfolio",
  ],
  authors: [{ name: "Chitrangi Samal" }],
  openGraph: {
    title: "Chitrangi Samal — Software Engineer",
    description:
      "Final-year CS student building scalable full-stack software and AI-powered applications.",
    url: "https://chitrangisamal.dev",
    siteName: "Chitrangi Samal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chitrangi Samal — Software Engineer",
    description:
      "Final-year CS student building scalable full-stack software and AI-powered applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-base-950`}
      >
        {children}
      </body>
    </html>
  );
}
