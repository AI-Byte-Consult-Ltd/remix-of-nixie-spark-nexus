import { useEffect, useRef } from "react";
import { createOrb, type OrbVariant } from "./orbEngine";

/** Soft edges, so the field melts into the page instead of ending on a line. */
const FADE = "radial-gradient(ellipse 50% 50% at 50% 50%, black 62%, transparent 100%)";

/**
 * The living orb of the «Our Ecosystem» block (see orbEngine.ts).
 * Decorative: aria-hidden, no pointer events. Animates only while on screen
 * and the tab is visible; phones get fewer particles; reduced motion draws
 * one still frame.
 */
const EcosystemOrb = ({ variant = "stream", scale, className = "" }: { variant?: OrbVariant; scale?: number; className?: string }) => {
  const fieldRef = useRef<HTMLCanvasElement | null>(null);
  const coreRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const core = coreRef.current;
    if (!field || !core || !field.getContext("2d")) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const lite = window.innerWidth < 768;
    const orb = createOrb(field, core, { variant, lite, scale });
    orb.resize();

    let onScreen = false;
    const sync = () => {
      if (reduce) return;
      if (onScreen && document.visibilityState === "visible") orb.start();
      else orb.stop();
    };
    if (reduce) orb.still();

    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        sync();
      },
      { rootMargin: "120px" },
    );
    io.observe(field);
    document.addEventListener("visibilitychange", sync);

    let rt = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(rt);
      rt = window.setTimeout(() => {
        orb.resize();
        if (reduce) orb.still();
      }, 120);
    });
    ro.observe(field);

    return () => {
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(rt);
      document.removeEventListener("visibilitychange", sync);
      orb.destroy();
    };
  }, [variant, scale]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      aria-hidden="true"
    >
      <canvas ref={fieldRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={coreRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};

export default EcosystemOrb;
