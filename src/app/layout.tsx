import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import FluidCanvas from "@/components/FluidCanvas";
import LiquidCursor from "@/components/LiquidCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://miteshk-portfolio.vercel.app"),
  title: "Mitesh Khandait - Data Scientist",
  description:
    "Interactive portfolio of Mitesh Khandait, Data Scientist & AI Engineer. Featuring autonomous LLM agent systems (Qwen3 8B), 319K+ enterprise deduplication pipelines, predictive ML models, and Ruby-chan 3D AI copilot.",
  keywords: [
    "Mitesh Khandait",
    "Data Scientist",
    "AI Engineer",
    "Machine Learning",
    "LLM",
    "AI Agents",
    "Qwen3",
    "Data Engineering",
    "MLOps",
    "Portfolio",
  ],
  authors: [{ name: "Mitesh Khandait", url: "https://miteshk-portfolio.vercel.app" }],
  creator: "Mitesh Khandait",
  openGraph: {
    type: "website",
    url: "https://miteshk-portfolio.vercel.app",
    siteName: "Mitesh Khandait Portfolio",
    title: "Mitesh Khandait - Data Scientist",
    description:
      "Interactive portfolio of Mitesh Khandait, Data Scientist & AI Engineer — autonomous LLM agent systems, 319K+ enterprise deduplication pipelines, predictive ML models, and Ruby-chan 3D AI copilot.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitesh Khandait - Data Scientist",
    description:
      "Interactive portfolio of Mitesh Khandait, Data Scientist & AI Engineer — autonomous LLM agent systems, 319K+ enterprise deduplication pipelines, and Ruby-chan 3D AI copilot.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col relative bg-[#f8fafc] dark:bg-[#08090d] text-neutral-900 dark:text-neutral-100 transition-colors duration-500">
        <ThemeProvider>
          {/* Background WebGL Fluid Simulation */}
          <FluidCanvas />

          {/* Interactive Liquid Magnetic Cursor Lens */}
          <LiquidCursor />

          {/* Page Contents */}
          <div className="relative z-10 flex-1">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
