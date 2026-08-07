"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// Closed by default and not needed until the user opens it, so its JS
// (focus trap, keydown handling) shouldn't compete with initial hydration.
// ssr: false because it portals to document.body, which doesn't exist
// server-side, and because there's nothing worth prerendering in a
// closed-by-default drawer anyway.
const NavDrawer = dynamic(() => import("./NavDrawer"), { ssr: false });

export default function MenuTriggers() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setDrawerOpen(true)}
        aria-label="Open full menu"
        className="hidden h-11 w-11 items-center justify-center rounded-sm text-text transition-colors hover:text-accent min-[900px]:flex"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
          <path d="M0 1H20M0 7H20M0 13H20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      <button
        onClick={() => setDrawerOpen(true)}
        aria-label="Open menu"
        className="flex h-11 w-11 items-center justify-center rounded-sm text-text transition-colors hover:text-accent min-[900px]:hidden"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
          <path d="M0 1H20M0 7H20M0 13H20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
