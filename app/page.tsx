import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Section, SectionHeader } from "@/components/Section";
import { TestimonialSlider, type Testimonial } from "@/components/TestimonialSlider";
import { CONTACT, getWhatsAppUrl } from "@/config/contact";

/* Íconos inline para servicios */
const IconLavarropas = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v16h16V4M8 8h8M8 12h4" />
  </svg>
);
const IconHeladera = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16v16H4V4M8 8v8M8 4v4" />
  </svg>
);
const IconTermotanque = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83M12 8a4 4 0 1 1 0 8" />
  </svg>
);
const IconCocina = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 0 1 6.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0 1 20 13a7.975 7.975 0 0 1-2.343 5.657zM9.879 16.121A3 3 0 1 1 12.121 12.12 3 3 0 0 1 9.88 16.12z" />
  </svg>
);

const serviciosHome = [
  { title: "Lavarropas y secarropas", description: "Reparación y mantenimiento de lavarropas y secarropas de todas las marcas. Diagnóstico en el día.", href: "/servicios#lavarropas", icon: <IconLavarropas /> },
  { title: "Heladeras y freezers", description: "Servicio técnico especializado en refrigeración. Arreglo en domicilio con repuestos originales o equivalentes.", href: "/servicios#heladeras", icon: <IconHeladera /> },
  { title: "Termotanques y calefones", description: "Instalación, reparación y mantenimiento de termotanques y calefones a gas o eléctricos.", href: "/servicios#termotanques", icon: <IconTermotanque /> },
  { title: "Hornos y cocinas", description: "Reparación de hornos, cocinas y anafes a gas o eléctricos. Trabajamos con las principales marcas.", href: "/servicios#cocinas", icon: <IconCocina /> },
];

const diferenciales = [
  { title: "Respuesta rápida", text: "Coordinamos la visita en menos de 24 horas en la mayoría de los casos." },
  { title: "Garantía", text: "Trabajos con garantía por escrito. Transparencia en presupuesto y plazos." },
  { title: "Experiencia", text: "Técnicos capacitados y con años de experiencia en línea blanca." },
];

const pasos = [
  { num: 1, titulo: "Contacto", desc: "Escribinos por WhatsApp o llamá. Te tomamos los datos y el tipo de falla." },
  { num: 2, titulo: "Visita", desc: "Agendamos día y franja horaria. El técnico llega con herramientas y repuestos habituales." },
  { num: 3, titulo: "Diagnóstico y reparación", desc: "Revisamos el equipo, te pasamos presupuesto y, si aceptás, arreglamos en el momento." },
  { num: 4, titulo: "Garantía", desc: "Te dejamos comprobante y garantía por el trabajo realizado." },
];

const testimonios: Testimonial[] = [
  { id: "1", quote: "Muy buen servicio, rápido y eficiente. El técnico llegó en el horario acordado y solucionó el problema de la heladera.", author: "Cliente de CABA", rating: 5 },
  { id: "2", quote: "Hace años que los llamo para el calefón y la estufa. Siempre cumplen y explican bien qué hacen.", author: "Cliente Zona Norte", rating: 5 },
  { id: "3", quote: "Puntuales y profesionales. Me dieron garantía por la reparación del lavarropas.", author: "Cliente", rating: 5 },
];

export default function Home() {
  return (
    <>
      {/* 1) Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Servicio técnico de electrodomésticos en el día
            </h1>
            <p className="mt-4 text-lg text-white/90 sm:text-xl">
              Reparación y mantenimiento de línea blanca a domicilio en CABA y Zona Norte. Equipo técnico capacitado y visita coordinada en menos de 24 horas.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-medium text-white shadow-md hover:bg-[#20BD5A] transition-colors duration-[var(--duration-normal)]"
              >
                <span>WhatsApp</span>
                <span aria-hidden>→</span>
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/80 bg-transparent px-6 py-3 font-medium text-white hover:bg-white/10 transition-colors duration-[var(--duration-normal)]"
              >
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
        {/* Elemento visual: formas suaves */}
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl sm:h-96 sm:w-96" aria-hidden />
        <div className="absolute top-1/4 right-1/4 h-32 w-32 rounded-full bg-accent/20 blur-2xl" aria-hidden />
      </section>

      {/* 2) Problema + solución */}
      <Section id="problema-solucion" alt>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Cuando un electrodoméstico falla, necesitás respuesta rápida
            </h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              Una heladera que no enfría, un lavarropas que no centrifuga o un termotanque sin agua caliente afectan el día a día. Buscar un técnico de confianza, que venga a domicilio y con disponibilidad pronto, suele ser un dolor de cabeza.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              Cómo lo resolvemos
            </h3>
            <p className="mt-3 text-foreground-muted leading-relaxed">
              En MP Group coordinamos la visita en menos de 24 horas, trabajamos con las marcas que conocés y te damos presupuesto claro antes de ejecutar. El técnico llega con herramientas y repuestos habituales para resolver la mayoría de las fallas en el acto.
            </p>
            <div className="mt-6">
              <Button href="/contacto" variant="primary" size="md">
                Solicitar visita
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 3) Servicios */}
      <Section id="servicios">
        <SectionHeader
          title="Servicios que ofrecemos"
          subtitle="Reparación y mantenimiento de electrodomésticos de línea blanca a domicilio."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviciosHome.map((s) => (
            <Card
              key={s.title}
              title={s.title}
              description={s.description}
              href={s.href}
              icon={s.icon}
              ctaText="Ver más"
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/servicios" variant="secondary">
            Ver todos los servicios
          </Button>
        </div>
      </Section>

      {/* 4) Diferenciales */}
      <Section id="diferenciales" alt>
        <SectionHeader
          title="Por qué elegirnos"
          subtitle="Compromiso con la rapidez, la garantía y la experiencia."
          centered
        />
        <div className="grid gap-8 sm:grid-cols-3">
          {diferenciales.map((d) => (
            <div
              key={d.title}
              className="rounded-xl border border-border bg-background p-6 shadow-sm text-center"
            >
              <h3 className="text-lg font-semibold text-foreground">{d.title}</h3>
              <p className="mt-2 text-foreground-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5) Proceso */}
      <Section id="proceso">
        <SectionHeader
          title="Cómo trabajamos"
          subtitle="Cuatro pasos simples desde el primer contacto hasta la garantía."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((p) => (
            <div key={p.num} className="relative rounded-xl border border-border bg-background-alt p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {p.num}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{p.titulo}</h3>
              <p className="mt-2 text-sm text-foreground-muted">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href={getWhatsAppUrl()} external variant="primary">
            Empezar ahora por WhatsApp
          </Button>
        </div>
      </Section>

      {/* 6) Testimonios */}
      <Section id="testimonios" alt>
        <SectionHeader
          title="Lo que dicen nuestros clientes"
          subtitle="Experiencias reales de quienes nos eligieron para reparar sus electrodomésticos."
          centered
        />
        <div className="mx-auto max-w-2xl">
          <TestimonialSlider testimonials={testimonios} autoPlayInterval={6000} />
        </div>
      </Section>

      {/* 7) Sobre MP Group */}
      <Section id="sobre-nosotros">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Sobre MP Group
            </h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              Somos un equipo de técnicos especializados en electrodomésticos de línea blanca. Trabajamos en la Ciudad de Buenos Aires y Zona Norte con visitas a domicilio, diagnóstico en el día y reparación con garantía. Nuestro objetivo es ofrecer un servicio confiable, transparente y con respuesta rápida.
            </p>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              Trabajamos con marcas reconocidas y contamos con años de experiencia en lavarropas, heladeras, termotanques, cocinas y más. Si querés conocernos en detalle, te invitamos a leer nuestra historia y forma de trabajo.
            </p>
            <div className="mt-6">
              <Button href="/nosotros" variant="outline">
                Conocer más
              </Button>
            </div>
          </div>
          <div className="rounded-xl bg-primary/5 p-8 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
              <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 0 0-1.022-.547l-2.387-.477a6 6 0 0 0-3.86.517l-.318.158a6 6 0 0 1-3.86.517L6.05 15.21a2 2 0 0 0-1.806.547M8 4h8l-1 1v5.172a2 2 0 0 0 .586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 0 0 9 10.172V5L8 4z" />
              </svg>
            </div>
            <p className="mt-4 text-sm font-medium text-foreground-muted">
              Servicio técnico especializado
            </p>
            <p className="mt-1 text-sm text-foreground-muted">
              CABA y Zona Norte
            </p>
          </div>
        </div>
      </Section>

      {/* 8) Contacto */}
      <Section id="contacto" alt>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            ¿Necesitás un técnico?
          </h2>
          <p className="mt-4 text-foreground-muted">
            Escribinos por WhatsApp, llamá o completá el formulario. Te respondemos a la brevedad.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={getWhatsAppUrl()} external variant="primary" size="lg">
              WhatsApp
            </Button>
            <Button href={CONTACT.phoneHref} external variant="secondary" size="lg">
              {CONTACT.phone}
            </Button>
            <Button href="/contacto" variant="outline" size="lg">
              Formulario de contacto
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
