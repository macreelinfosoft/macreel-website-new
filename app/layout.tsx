import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AOSInit } from "@/components/common/AOSInit";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Macreel Infosoft | Custom Software Development Company",
  description:
    "Leading custom software development company specializing in enterprise software, web applications, mobile apps, and digital solutions.",
  keywords: [
    "Macreel Infosoft",
    "custom software development company",
    "enterprise software development",
    "web application development",
    "mobile app development",
    "ASP.NET development",
    "React Next.js developers",
    "Noida software company",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased font-sans"
      >
        <AOSInit />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
