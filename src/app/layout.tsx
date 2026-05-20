import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReadingProgress from "@/components/ReadingProgress";
import CursorGlow from "@/components/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PULSE — Attendance Intelligence",
  description: "Track attendance, predict risk, and stay academically safe. The attendance intelligence platform built for students.",
  keywords: ["attendance", "student", "intelligence", "risk prediction", "academic"],
  openGraph: {
    title: "PULSE — Attendance Intelligence",
    description: "Track attendance, predict risk, and stay academically safe.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <ReadingProgress />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
