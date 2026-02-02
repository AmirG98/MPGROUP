import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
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
  title: {
    default: "MP Group | Servicio técnico de electrodomésticos",
    template: "%s | MP Group",
  },
  description:
    "Servicio técnico y reparación de electrodomésticos de línea blanca a domicilio en CABA y Zona Norte. Visita en menos de 24 horas.",
  openGraph: {
    title: "MP Group | Servicio técnico de electrodomésticos",
    description: "Reparación de lavarropas, heladeras, termotanques y más. CABA y Zona Norte.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased flex flex-col`}
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
