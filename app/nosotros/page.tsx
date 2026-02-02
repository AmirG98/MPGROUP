import Link from "next/link";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { getWhatsAppUrl } from "@/config/contact";

export const metadata = {
  title: "Nosotros | MP Group - Servicio técnico de electrodomésticos",
  description: "Conocé a MP Group: equipo técnico especializado en reparación de electrodomésticos a domicilio en CABA y Zona Norte.",
};

export default function NosotrosPage() {
  return (
    <main>
      <Section>
        <SectionHeader
          title="Sobre nosotros"
          subtitle="Equipo técnico especializado en electrodomésticos de línea blanca."
        />
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Quiénes somos
            </h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              MP Group es una empresa dedicada al servicio técnico y reparación de electrodomésticos de línea blanca. Trabajamos en la Ciudad Autónoma de Buenos Aires y Zona Norte con visitas a domicilio, coordinando la llegada del técnico en menos de 24 horas en la mayoría de los casos.
            </p>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              Nuestro equipo está formado por técnicos capacitados en las marcas y tipos de equipos que reparamos. Priorizamos la transparencia: diagnóstico claro, presupuesto antes de ejecutar y garantía por escrito en los trabajos realizados.
            </p>
          </div>
          <div className="rounded-xl bg-primary/5 p-8">
            <h3 className="text-lg font-semibold text-foreground">
              Cobertura
            </h3>
            <p className="mt-3 text-foreground-muted">
              CABA y Zona Norte. Si tenés dudas sobre tu zona, escribinos o llamá y te confirmamos.
            </p>
            <h3 className="mt-6 text-lg font-semibold text-foreground">
              Compromiso
            </h3>
            <ul className="mt-3 list-inside list-disc space-y-1 text-foreground-muted">
              <li>Visita coordinada en menos de 24 horas</li>
              <li>Presupuesto previo a la reparación</li>
              <li>Garantía por el trabajo realizado</li>
              <li>Técnicos con experiencia en línea blanca</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center">
          <p className="text-foreground-muted">
            ¿Necesitás un técnico? Escribinos por WhatsApp o completá el formulario de contacto.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href={getWhatsAppUrl()} external variant="primary">
              WhatsApp
            </Button>
            <Button href="/contacto" variant="outline">
              Contacto
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
