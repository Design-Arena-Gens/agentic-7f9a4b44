import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Merchant Center Playbook | Defesa contra deturpação",
  description:
    "Playbook completo para aprovar o Google Merchant Center e reverter suspensões por deturpação com diagnóstico guiado, checklist e plano de ação.",
  metadataBase: new URL("https://agentic-7f9a4b44.vercel.app"),
  openGraph: {
    title: "Merchant Center Playbook | Defesa contra deturpação",
    description:
      "Plano de ação comprovado para remover deturpação, fortalecer confiança e acelerar a reativação do Merchant Center.",
    url: "https://agentic-7f9a4b44.vercel.app",
    siteName: "Merchant Center Defense",
    locale: "pt_BR",
    type: "website",
  },
  alternates: {
    canonical: "https://agentic-7f9a4b44.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
