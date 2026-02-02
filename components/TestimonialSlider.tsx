"use client";

import { useState, useEffect } from "react";

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  rating?: number;
};

type TestimonialSliderProps = {
  testimonials: Testimonial[];
  /** Intervalo en ms para auto-avance (0 = desactivado) */
  autoPlayInterval?: number;
  className?: string;
};

/**
 * Slider simple de testimonios: navegación por puntos y opcional auto-play.
 * Respeta prefers-reduced-motion (desactiva auto-play).
 */
export function TestimonialSlider({
  testimonials,
  autoPlayInterval = 5000,
  className = "",
}: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1 || reducedMotion || autoPlayInterval <= 0) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, autoPlayInterval);
    return () => clearInterval(id);
  }, [testimonials.length, autoPlayInterval, reducedMotion]);

  if (!testimonials.length) return null;

  const current = testimonials[index];

  return (
    <div className={`relative ${className}`}>
      <div className="rounded-xl border border-border bg-background p-6 shadow-md sm:p-8">
        {current.rating != null && (
          <div className="mb-3 flex gap-0.5 text-accent" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < current.rating! ? "opacity-100" : "opacity-30"}>
                ★
              </span>
            ))}
          </div>
        )}
        <blockquote className="text-lg text-foreground sm:text-xl">
          &ldquo;{current.quote}&rdquo;
        </blockquote>
        <cite className="mt-4 block not-italic font-medium text-foreground-muted">
          — {current.author}
        </cite>
      </div>

      {/* Dots */}
      <div
        className="mt-6 flex justify-center gap-2"
        role="tablist"
        aria-label="Seleccionar testimonio"
      >
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Testimonio ${i + 1}`}
            className={`h-2.5 w-2.5 rounded-full transition-colors duration-[var(--duration-normal)] ${
              i === index ? "bg-accent" : "bg-border hover:bg-foreground-muted"
            }`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
