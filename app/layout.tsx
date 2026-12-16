import type { Metadata } from "next";
import {
  DM_Sans,
  Geist,
  Geist_Mono,
  Inter,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QubeGrid Theme Studio — Live Storefront Customizer",
  description:
    "Interactive theme customization dashboard with real-time storefront preview, dynamic CSS tokens, section reordering, and undo/redo history.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fontVariables = [
    geistSans.variable,
    geistMono.variable,
    inter.variable,
    plusJakartaSans.variable,
    spaceGrotesk.variable,
    playfairDisplay.variable,
    dmSans.variable,
  ].join(" ");

  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f4f5f7] text-slate-900 font-sans selection:bg-indigo-500/15 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
