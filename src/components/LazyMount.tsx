"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Defers mounting `children` (already server-rendered, just passed through)
// until the wrapper scrolls near the viewport, so below-the-fold sections
// don't cost anything in initial layout/paint. `minHeight` reserves the
// section's approximate space up front so revealing it doesn't shift layout.
export default function LazyMount({
  children,
  minHeight,
}: {
  children: ReactNode;
  minHeight: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 200px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? children : null}
    </div>
  );
}
