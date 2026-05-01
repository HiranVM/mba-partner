import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MBAPartner | Mentorship & Live Projects for MBA Students",
  description: "Join MBAPartner to get mentorship, live projects, case competitions, and placement support from top professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30">
        <Header />
        <main className="flex-1 mt-16 sm:mt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
