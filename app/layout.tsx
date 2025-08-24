// src/app/layout.tsx

import type React from "react";
import type { Metadata } from "next";
// Vamos usar uma fonte Serif para os títulos, para combinar com a identidade "Império"
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";

// Fonte Serif para títulos (font-serif) - dá um ar mais clássico e "elite"
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: ["700", "900"],
});

// Fonte Sans-serif para o corpo do texto (font-sans)
const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "600"],
});

// Metadados Otimizados para SEO e Redes Sociais
export const metadata: Metadata = {
  // Título base, com um template para páginas filhas
  title: {
    default: "Império Cinematográfico | Curadoria de Elite",
    template: "%s | Império Cinematográfico",
  },
  // Descrição otimizada
  description: "Explore uma coleção de obras-primas do cinema, selecionadas a dedo pelos membros mais exigentes da nossa comunidade.",
  
  // Metadados para Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    title: "Império Cinematográfico | Curadoria de Elite",
    description: "Uma coleção exclusiva das maiores obras-primas do cinema.",
    // URL absoluta para a imagem de pré-visualização
    // IMPORTANTE: Troque 'https://seu-dominio.com' pelo seu domínio real quando for para produção
    images: [
      {
        url: "/og-image.png", // Caminho para a imagem na pasta /public
        width: 1200,
        height: 630,
        alt: "Logo do Império Cinematográfico",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },

  // Metadados para o Twitter (agora X )
  twitter: {
    card: "summary_large_image",
    title: "Império Cinematográfico | Curadoria de Elite",
    description: "Uma coleção exclusiva das maiores obras-primas do cinema.",
    images: ["/og-image.png"], // A mesma imagem do Open Graph
  },

  // Outros metadados úteis
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Adicionando a nova fonte Serif e mantendo o tema escuro
    <html lang="pt-BR" className={`dark ${playfair.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
