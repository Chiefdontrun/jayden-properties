"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SearchBar from "./SearchBar";

// PLACEHOLDER photography: stock real-estate photos standing in for actual
// Jayden Properties listings. Swap for real listing photos once the admin
// dashboard exists (later stage).
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80&auto=format&fit=crop",
];

const ROTATE_MS = 5000;
// How long before a slide's turn its image starts loading. Long enough for
// it to be decoded and ready by the time the crossfade reaches it, short
// enough that we're not eager-loading every slide on first paint.
const PRELOAD_LEAD_MS = 1500;

export default function Hero() {
  const [active, setActive] = useState(0);
  // Only the first slide is mounted (and loading) up front. Every other
  // slide's <Image> mounts, and therefore starts fetching, a couple of
  // seconds before its turn in the rotation rather than all at once.
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const id = setInterval(() => {
      setActive((current) => (current + 1) % HERO_IMAGES.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const nextIndex = (active + 1) % HERO_IMAGES.length;
    const delay = Math.max(ROTATE_MS - PRELOAD_LEAD_MS, 0);
    const timer = setTimeout(() => {
      setLoaded((prev) => {
        if (prev.has(nextIndex)) return prev;
        const next = new Set(prev);
        next.add(nextIndex);
        return next;
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-bg">
      <div className="absolute inset-0">
        {HERO_IMAGES.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {loaded.has(index) && (
              <Image
                src={src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover ${active === index ? "animate-kenburns" : ""}`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/45 to-bg/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.25),rgba(10,10,10,0.8))]" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-32 text-center sm:px-6">
        <p
          className="animate-fade-up font-data text-xs uppercase tracking-[0.3em] text-accent opacity-0"
          style={{ animationDelay: "0ms" }}
        >
          Accra &middot; Ghana
        </p>

        <h1
          className="animate-fade-up mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text opacity-0 sm:text-6xl md:text-7xl"
          style={{ animationDelay: "120ms" }}
        >
          Building Trust. <span className="text-accent">Opening Doors.</span>
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-xl font-body text-base text-muted opacity-0 sm:text-lg"
          style={{ animationDelay: "260ms" }}
        >
          We handle homes, land, and short stays across Accra, and we stay on the deal until it closes.
        </p>

        <div
          className="animate-fade-up mt-10 w-full max-w-2xl opacity-0"
          style={{ animationDelay: "420ms" }}
        >
          <SearchBar />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 sm:flex">
        {HERO_IMAGES.map((src, index) => (
          <span
            key={src}
            className="h-[3px] w-6 overflow-hidden rounded-full bg-text/20"
          >
            <span
              className={`block h-full w-full origin-left bg-accent ${
                active === index ? "animate-dot-fill" : "scale-x-0"
              }`}
              style={active === index ? undefined : { transform: index < active ? "scaleX(1)" : "scaleX(0)" }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}
