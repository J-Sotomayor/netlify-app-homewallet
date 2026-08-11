import type { Metadata, Viewport } from "next";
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
  title: "HomeWallet | Finanzas claras para tu hogar",
  description:
    "Organiza ingresos, gastos, ahorros, presupuestos y metas en familia. Descarga HomeWallet para Android.",
  applicationName: "HomeWallet",
  keywords: ["finanzas familiares", "gastos del hogar", "ahorros", "presupuestos", "HomeWallet"],
  authors: [{ name: "HomeWallet" }],
  icons: {
    icon: "/assets/homewallet-app-icon.png",
    apple: "/assets/homewallet-app-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    title: "HomeWallet | El dinero del hogar, claro para todos",
    description: "Finanzas colaborativas, claras y seguras para hogares, parejas y grupos.",
    siteName: "HomeWallet",
    images: [{
      url: "/assets/homewallet-social-preview.png",
      width: 1736,
      height: 973,
      alt: "HomeWallet, aplicación de finanzas para el hogar",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HomeWallet | Finanzas claras para tu hogar",
    description: "Organiza las finanzas de tu hogar desde un solo lugar.",
    images: ["/assets/homewallet-social-preview.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
