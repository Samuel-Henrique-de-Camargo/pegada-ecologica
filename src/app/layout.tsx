import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Box } from '@mui/material';
import ThemeProvider from '../components/ThemeProvider';
import NavegacaoPrincipal from '../components/NavegacaoPrincipal';
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Calculadora de Pegada Ecológica",
  description: "Descubra sua pegada ecológica e saiba quantos planetas seriam necessários se todos vivessem como você. Receba dicas personalizadas para um estilo de vida mais sustentável.",
  keywords: "pegada ecológica, sustentabilidade, meio ambiente, calculadora ambiental, planeta terra",
  authors: [{ name: "Pegada Ecológica Team" }],
  openGraph: {
    title: "Calculadora de Pegada Ecológica",
    description: "Descubra sua pegada ecológica e receba dicas personalizadas para um estilo de vida mais sustentável.",
    type: "website",
    locale: "pt_BR",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="theme-color" content="#2e7d32" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="application-name" content="Pegada Ecológica" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Pegada Ecológica" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#2e7d32" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <NavegacaoPrincipal />
            <Box component="main" sx={{ flexGrow: 1 }}>
              {children}
            </Box>
          </Box>
        </ThemeProvider>
      </body>
    </html>
  );
}
