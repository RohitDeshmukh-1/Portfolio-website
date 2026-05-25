import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohit | AI Engineer & Agentic Systems Architect",
  description:
    "Engineering Intelligence Beyond Earth — Portfolio of an AI Engineer specializing in agentic systems, multi-agent orchestration, ML research, and space-tech exploration.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Agentic Systems",
    "Multi-Agent",
    "RAG",
    "LLM",
    "MLOps",
    "Full Stack Developer",
    "Astrophysics",
    "Portfolio",
  ],
  authors: [{ name: "Rohit" }],
  creator: "Rohit",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Rohit | AI Engineer & Agentic Systems Architect",
    description:
      "Engineering Intelligence Beyond Earth — A cinematic journey through the universe of an AI engineer.",
    siteName: "Rohit's Cosmic Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit | AI Engineer & Agentic Systems Architect",
    description:
      "Engineering Intelligence Beyond Earth — A cinematic journey through the universe of an AI engineer.",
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
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-void text-text-primary antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
