import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contactá a MP Group por WhatsApp, teléfono o formulario. Servicio técnico de electrodomésticos en CABA y Zona Norte.",
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
