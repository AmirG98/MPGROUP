import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  /** Fondo alternado (gris claro) */
  alt?: boolean;
  children: ReactNode;
  className?: string;
};

/**
 * Contenedor de sección con padding consistente y opción de fondo alternado.
 */
export function Section({
  id,
  alt = false,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-12 sm:py-16 md:py-20 ${alt ? "bg-background-alt" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
};

/**
 * Encabezado de sección con título y subtítulo opcional.
 */
export function SectionHeader({
  title,
  subtitle,
  centered = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <header
      className={`mb-10 md:mb-12 ${centered ? "text-center" : ""} ${className}`}
    >
      <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-foreground-muted sm:mt-4">
          {subtitle}
        </p>
      )}
    </header>
  );
}
