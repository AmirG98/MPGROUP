import Link from "next/link";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { getWhatsAppUrl } from "@/config/contact";

const servicios = [
  {
    id: "lavarropas",
    title: "Lavarropas y secarropas",
    description: "Reparación y mantenimiento de lavarropas y secarropas de todas las marcas. Diagnóstico de fallas mecánicas, eléctricas y de desagote. Trabajamos con repuestos originales o equivalentes de calidad.",
  },
  {
    id: "lavavajillas",
    title: "Lavavajillas",
    description: "Servicio técnico para lavavajillas. Revisión de bomba, electroválvulas, calefacción y programación. Reparación en domicilio con garantía.",
  },
  {
    id: "heladeras",
    title: "Heladeras y freezers",
    description: "Especialistas en refrigeración doméstica. Reparación de compresores, termostatos, burletes y sistemas de frío. Diagnóstico y presupuesto sin cargo en la visita.",
  },
  {
    id: "termotanques",
    title: "Termotanques y calefones",
    description: "Instalación, reparación y mantenimiento de termotanques y calefones a gas o eléctricos. Revisión de resistencia, ánodo, válvulas y seguridad.",
  },
  {
    id: "cocinas",
    title: "Hornos y cocinas",
    description: "Reparación de hornos, cocinas y anafes a gas o eléctricos. Trabajamos con las principales marcas del mercado. Encendido, hornallas y termostatos.",
  },
  {
    id: "estufas",
    title: "Estufas",
    description: "Servicio técnico para estufas a gas y tiro balanceado. Revisión de seguridad, piloto y quemadores. Reparación en domicilio.",
  },
];

export const metadata = {
  title: "Servicios | MP Group - Servicio técnico de electrodomésticos",
  description: "Reparación y mantenimiento de lavarropas, heladeras, termotanques, cocinas y más. Servicio a domicilio en CABA y Zona Norte.",
};

export default function ServiciosPage() {
  return (
    <main>
      <Section>
        <SectionHeader
          title="Nuestros servicios"
          subtitle="Reparación y mantenimiento de electrodomésticos de línea blanca a domicilio en CABA y Zona Norte."
        />
        <div className="space-y-12">
          {servicios.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-xl border border-border bg-background p-6 shadow-sm md:p-8"
            >
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {s.title}
              </h2>
              <p className="mt-3 text-foreground-muted leading-relaxed">
                {s.description}
              </p>
              <div className="mt-4">
                <Button
                  href={getWhatsAppUrl(`Hola, me interesa el servicio de ${s.title.toLowerCase()}.`)}
                  external
                  variant="primary"
                  size="sm"
                >
                  Solicitar visita por WhatsApp
                </Button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-border bg-background-alt p-8 text-center">
          <h3 className="text-lg font-semibold text-foreground">
            ¿No encontrás tu electrodoméstico?
          </h3>
          <p className="mt-2 text-foreground-muted">
            Escribinos por WhatsApp o llamá y contanos qué necesitás. Si trabajamos con ese tipo de equipo, te coordinamos la visita.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href={getWhatsAppUrl()} external variant="primary">
              WhatsApp
            </Button>
            <Button href="/contacto" variant="outline">
              Formulario de contacto
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
