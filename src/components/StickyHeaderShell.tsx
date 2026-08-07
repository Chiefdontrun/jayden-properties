"use client";

import { useEffect, useState, type ReactNode } from "react";

// Isolated to just the scroll-driven background toggle so the static header
// content (logo, nav links, WhatsApp anchor) can stay server-rendered and
// ship no client JS of its own — see log.md, Stage 2, for why this exists.
export default function StickyHeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? "border-hairline bg-bg/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      {children}
    </header>
  );
}
