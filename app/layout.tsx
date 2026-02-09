import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Vini Alves — Consultoria Estratégica & Growth",
  description:
    "Consultoria estratégica para transformar Instagram + WhatsApp em um canal previsível de clientes.",
  openGraph: {
    title: "Vini Alves — Consultoria Estratégica & Growth",
    description:
      "Plano prático para transformar Instagram + WhatsApp em um canal previsível de clientes.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Vini Alves — Consultoria Estratégica & Growth",
    description:
      "Plano prático para transformar Instagram + WhatsApp em um canal previsível de clientes."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen bg-base-900 text-base-100">
        {children}
      </body>
    </html>
  );
}
