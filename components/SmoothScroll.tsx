"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Matches old @studio-freight/react-lenis config: lerp 0.1, duration 1.2, smoothTouch false, smoothWheel true */
const lenisOptions = {
  lerp: 0.1,
  duration: 1.2,
  smoothWheel: true,
  syncTouch: false, // was smoothTouch: false
};

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
