import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ─── Fonts ─────────────────────────────────────────────────────────── */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "AegisX — Autonomous Cyber Defense Platform",
    template: "%s | AegisX",
  },
  description:
    "AegisX is a premium AI-powered Autonomous Purple SOC platform for real-time threat detection, attack simulation, and self-healing cyber defense.",
  keywords: ["cybersecurity", "SOC", "threat detection", "autonomous defense", "AI security"],
  authors: [{ name: "AegisX Team" }],
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#080d1a",
  colorScheme: "dark",
};

/* ─── Root Layout ────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
