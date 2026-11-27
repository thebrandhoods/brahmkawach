"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Lenis is mounted at the root so the whole document shares one scroll
 * timeline. Anchor links are handled by Lenis itself, with an offset for the
 * sticky header. `autoToggle` lets the page stop cleanly whenever a modal locks
 * the body.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        anchors: { offset: -80 },
        autoRaf: true,
        autoToggle: true,
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
