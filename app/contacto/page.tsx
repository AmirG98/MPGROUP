"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { CONTACT, getWhatsAppUrl } from "@/config/contact";

type FormData = {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
};

const initial: FormData = {
  nombre: "",
  email: "",
  telefono: "",
  mensaje: "",
};

export default function ContactoPage() {
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es obligatorio.";
    if (!form.email.trim()) e.email = "El email es obligatorio.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email no válido.";
    if (!form.telefono.trim()) e.telefono = "El teléfono es obligatorio.";
    if (!form.mensaje.trim()) e.mensaje = "El mensaje es obligatorio.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    // Por ahora solo console.log y mensaje de éxito
    console.log("Formulario enviado:", form);
    setForm(initial);
    setErrors({});
    setSent(true);
  }

  return (
    <main>
      <Section>
        <SectionHeader
          title="Contacto"
          subtitle="Escribinos por WhatsApp, llamá o completá el formulario. Te respondemos a la brevedad."
        />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Formulario */}
          <div className="rounded-xl border border-border bg-background p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-bold text-foreground">
              Enviar mensaje
            </h2>
            {sent ? (
              <p className="mt-4 text-foreground-muted">
                Gracias por tu mensaje. Te contactaremos a la brevedad.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-foreground">
                    Nombre y apellido *
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    value={form.nombre}
                    onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Tu nombre"
                    autoComplete="name"
                    aria-invalid={!!errors.nombre}
                    aria-describedby={errors.nombre ? "error-nombre" : undefined}
                  />
                  {errors.nombre && (
                    <p id="error-nombre" className="mt-1 text-sm text-red-600" role="alert">
                      {errors.nombre}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="tu@email.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "error-email" : undefined}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1 text-sm text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-foreground">
                    Teléfono *
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={(e) => setForm((f) => ({ ...f, telefono: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="011 1234-5678"
                    autoComplete="tel"
                    aria-invalid={!!errors.telefono}
                    aria-describedby={errors.telefono ? "error-telefono" : undefined}
                  />
                  {errors.telefono && (
                    <p id="error-telefono" className="mt-1 text-sm text-red-600" role="alert">
                      {errors.telefono}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-foreground">
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    value={form.mensaje}
                    onChange={(e) => setForm((f) => ({ ...f, mensaje: e.target.value }))}
                    rows={4}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Contanos qué electrodoméstico tenés y qué falla presenta."
                    aria-invalid={!!errors.mensaje}
                    aria-describedby={errors.mensaje ? "error-mensaje" : undefined}
                  />
                  {errors.mensaje && (
                    <p id="error-mensaje" className="mt-1 text-sm text-red-600" role="alert">
                      {errors.mensaje}
                    </p>
                  )}
                </div>
                <Button type="submit" variant="primary" size="lg">
                  Enviar mensaje
                </Button>
              </form>
            )}
          </div>

          {/* Datos + CTA */}
          <div>
            <div className="rounded-xl border border-border bg-background-alt p-6 md:p-8">
              <h2 className="text-xl font-bold text-foreground">
                Otros medios de contacto
              </h2>
              <ul className="mt-4 space-y-3 text-foreground-muted">
                <li>
                  <span className="font-medium text-foreground">Teléfono:</span>{" "}
                  <a href={CONTACT.phoneHref} className="text-accent hover:text-accent-hover underline">
                    {CONTACT.phone}
                  </a>
                  {" / "}
                  <a href={CONTACT.phoneHref} className="text-accent hover:text-accent-hover underline">
                    {CONTACT.phoneAlt}
                  </a>
                </li>
                <li>
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  <a href={`mailto:${CONTACT.email}`} className="text-accent hover:text-accent-hover underline">
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
              <div className="mt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 font-medium text-white hover:bg-[#20BD5A] transition-colors duration-[var(--duration-normal)]"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Abrir WhatsApp
                </a>
              </div>
            </div>

            {/* Mapa opcional: placeholder */}
            <div className="mt-8 rounded-xl border border-border bg-background-alt p-8 text-center text-foreground-muted">
              <p className="text-sm">
                Cobertura: CABA y Zona Norte. Podés integrar aquí un iframe de Google Maps si lo tenés.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
