import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "VizeDraw — A workspace for technical drawings",
  description:
    "VizeDraw helps construction, manufacturing, and engineering teams organize drawing sets, run review markups, compare revisions, and export quantities in one place.",
  keywords:
    "technical drawings, PDF viewer, construction drawings, engineering drawings, revision management, markup tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased" style={{ background: "#030B18", color: "#ffffff" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
