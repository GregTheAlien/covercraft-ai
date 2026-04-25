import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoverCraft AI — Land the Interview",
  description:
    "Generate a tailored, professional cover letter in 60 seconds. Pay once, download instantly.",
  openGraph: {
    title: "CoverCraft AI — Land the Interview",
    description: "AI-powered cover letters that actually get callbacks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${inter.className} min-h-full flex flex-col bg-white text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
