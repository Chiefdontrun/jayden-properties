"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonials";

const ROTATE_MS = 6000;

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="relative min-h-[220px] rounded-2xl border border-hairline bg-surface p-8 text-center sm:p-10">
        <Quote className="mx-auto text-accent" size={28} aria-hidden="true" />
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.name}
            className={`transition-opacity duration-500 ${
              active === index ? "opacity-100" : "pointer-events-none absolute inset-0 p-8 opacity-0 sm:p-10"
            }`}
            aria-hidden={active !== index}
          >
            <p className="mt-4 font-body text-base text-text sm:text-lg">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <p className="mt-5 font-display text-sm font-semibold text-text">
              {testimonial.name}
            </p>
            <p className="font-data text-xs uppercase tracking-widest text-muted">
              {testimonial.context}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.name}
            onClick={() => setActive(index)}
            aria-label={`Show testimonial from ${testimonial.name}`}
            className="p-1.5"
          >
            <span
              className={`block h-1.5 w-1.5 rounded-full transition-colors ${
                active === index ? "bg-accent" : "bg-hairline"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
