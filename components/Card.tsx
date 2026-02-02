import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  href?: string;
  ctaText?: string;
  className?: string;
};

/**
 * Tarjeta de contenido con título, descripción, ícono opcional y CTA.
 * Fondos y bordes suaves, hover con transición.
 */
export function Card({
  title,
  description,
  icon,
  href,
  ctaText = "Ver más",
  className = "",
}: CardProps) {
  const content = (
    <>
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-foreground-muted leading-relaxed">{description}</p>
      {href && (
        <span className="mt-4 inline-flex items-center gap-1 text-accent font-medium hover:text-accent-hover transition-colors duration-[var(--duration-normal)]">
          {ctaText}
          <span aria-hidden>→</span>
        </span>
      )}
    </>
  );

  const wrapperClass =
    "block rounded-xl border border-border bg-background p-6 shadow-sm hover:shadow-md transition-shadow duration-[var(--duration-normal)] text-left " +
    className;

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {content}
      </Link>
    );
  }

  return <div className={wrapperClass}>{content}</div>;
}
