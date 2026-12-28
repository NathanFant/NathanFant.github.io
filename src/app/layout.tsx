import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeOverride from "@/components/ThemeOverride";

const title = "Nathan Fant | AI automation and solutions engineering";
const description =
  "Nathan Fant designs AI agents and business automations. Looking for AI automation, solutions and implementation engineering roles. Benton, Arkansas, open to remote.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: title,
  description,
  icons: {
    icon: "/nf_logo_black.png",
  },
  openGraph: {
    title: title,
    description,
    url: "https://nathanfant.vercel.app",
    siteName: "Nathan Fant",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="antialiased font-sans bg-bg text-text">
        <ThemeOverride />
        {children}
      </body>
    </html>
  );
}
