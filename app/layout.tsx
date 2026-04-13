import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Feedback 360 — Renato Kialka",
  description: "Avaliação de currículo e feedback 360 para Renato Kialka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="min-h-full" style={{ backgroundColor: "#0E0C08", color: "#F5F0E8", fontFamily: "Inter, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
