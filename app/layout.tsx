import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Macreel Infosoft | Enterprise IT Services & Technology Solutions",
  description:
    "Leading IT solutions company specializing in custom software development, web applications, mobile apps, cloud DevOps, and digital transformation.",
  keywords: [
    "Macreel Infosoft",
    "custom software development",
    "web development",
    "mobile app development",
    "ASP.NET development",
    "React Next.js developers",
    "cloud devops",
    "Noida IT company",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
