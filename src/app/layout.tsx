import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechViz - Interactive Technology Learning Platform",
  description: "Master technical concepts through interactive visualizations. Learn DSA, C++, SQL, Machine Learning, AI, and more with 2D/3D animations.",
  keywords: ["TechViz", "Interactive Learning", "DSA", "C++", "SQL", "Machine Learning", "AI", "Visualization", "Next.js", "Programming"],
  authors: [{ name: "TechViz Team" }],
  icons: {
    icon: "/techviz-logo.png",
  },
  openGraph: {
    title: "TechViz - Interactive Technology Learning",
    description: "Master technical concepts through interactive visualizations",
    url: "https://techviz.dev",
    siteName: "TechViz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechViz - Interactive Technology Learning",
    description: "Master technical concepts through interactive visualizations",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
