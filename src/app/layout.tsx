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
  title: "Alex Vance — AI Engineer & Data Scientist | Interactive Portfolio",
  description: "Interactive portfolio of an AI Engineer & Data Scientist. Featuring high-throughput LLM multi-agent systems, edge computer vision, and distributed MLOps.",
  keywords: ["AI Engineer", "Data Scientist", "Machine Learning", "LLM", "PyTorch", "MLOps", "Computer Vision", "Portfolio"],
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
