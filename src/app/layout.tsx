import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { LgpdBanner } from "@/components/compliance/LgpdBanner";
import { SideInfoButton } from "@/components/conversion/SideInfoButton";
import { WhatsAppFloat } from "@/components/conversion/WhatsAppFloat";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransitionSplash } from "@/components/motion/PageTransitionSplash";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_CONFIG } from "@/data/uniclan";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C8102E",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default:
      "Grupo Uniclan | Saúde pra toda família — Consultas, Exames e Benefícios",
    template: "%s | Grupo Uniclan",
  },
  description:
    "Com o Grupo Uniclan você encontra consultas médicas, odontologia, exames laboratoriais, cardiológicos e de imagem, fisioterapia, psicologia e benefícios em Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo.",
  keywords: [
    "Grupo Uniclan",
    "Clínica médica em Ourinhos",
    "Clínica médica em Assis",
    "Clínica médica em Bauru",
    "Clínica médica em Chavantes",
    "Clínica médica em Santa Cruz do Rio Pardo",
    "Especialidades médicas",
    "Consultas médicas",
    "Plano de benefícios de saúde",
    "Saúde pra toda família",
  ],
  authors: [{ name: "Grupo Uniclan" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.siteUrl,
    siteName: "Grupo Uniclan",
    title: "Grupo Uniclan | Sua família merece mais saúde, cuidado e qualidade de vida",
    description:
      "Consultas, exames, odontologia e benefícios de saúde em Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo.",
    images: [
      {
        url: "/images/hero-familia.png",
        width: 1672,
        height: 940,
        alt: "Família cuidada pelo Grupo Uniclan — Saúde pra toda família",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grupo Uniclan — Saúde pra toda família",
    description:
      "Consultas médicas, exames e benefícios em cinco cidades do interior paulista.",
    images: ["/images/hero-familia.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-uniclan-ink">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-uniclan-red focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Pular para o conteúdo principal
        </a>

        <StructuredData />
        <TrackingScripts />
        <PageTransitionSplash />

        <Header />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />

        <SideInfoButton />
        <WhatsAppFloat />
        <LgpdBanner />
      </body>
    </html>
  );
}
