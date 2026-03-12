import type { Metadata, Viewport } from "next";
import { Fraunces, Sora } from "next/font/google";

import { ServiceWorkerRegistration } from "@/components/providers/service-worker-registration";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const bodyFont = Sora({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Quase Tudo | Estoque leve para revendedoras",
    template: "%s | Quase Tudo",
  },
  description:
    "Controle de estoque mobile-first para sacoleiras e revendedoras acompanharem entradas, saídas produtos em risco em menos de 30 segundos.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Quase Tudo",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f1e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${bodyFont.variable} ${displayFont.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ServiceWorkerRegistration />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
