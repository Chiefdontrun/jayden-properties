"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/nav";

export default function WhatsAppBubble() {
  const [mounted, setMounted] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    // Delay lets the entrance animation read as an arrival, not part of the
    // initial page-load flash.
    const timer = setTimeout(() => setMounted(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -16px 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Jayden on WhatsApp"
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-bg shadow-lg shadow-black/40 transition-all duration-500 hover:bg-accent-hover ${
        mounted && !nearFooter
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-50 opacity-0"
      } ${mounted && !nearFooter ? "animate-bubble-pulse" : ""}`}
    >
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16.02 4c-6.63 0-12.02 5.38-12.02 12.02 0 2.12.56 4.15 1.62 5.95L4 28l6.2-1.62a11.97 11.97 0 0 0 5.82 1.48h.01c6.63 0 12.02-5.38 12.02-12.02C28.05 9.38 22.67 4 16.02 4Zm7.03 17.02c-.3.83-1.72 1.59-2.37 1.66-.62.07-1.4.1-2.27-.14-.52-.15-1.19-.37-2.05-.73-3.6-1.55-5.95-5.17-6.13-5.41-.18-.24-1.47-1.95-1.47-3.73 0-1.77.93-2.64 1.26-3 .33-.36.72-.45.96-.45.24 0 .48 0 .69.01.22.01.52-.08.81.62.3.72 1.02 2.5 1.11 2.68.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.38.47-.54.63-.18.18-.37.37-.16.73.21.36.94 1.55 2.02 2.51 1.39 1.24 2.56 1.62 2.92 1.8.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1.99 2.46 1.17.36.18.6.27.69.42.09.15.09.85-.21 1.68Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
