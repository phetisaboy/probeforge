
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AppLayout from "../components/AppLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PROBEFORGE | AI Security Copilot",
    template: "%s | PROBEFORGE",
  },
  description:
    "An AI-powered security workstation for authorized security assessments, CTF challenges, and security investigations.",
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
      <body className="min-h-full flex flex-col bg-[#080D1B] text-white">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
