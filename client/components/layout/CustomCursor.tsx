import { useEffect, useRef } from "react";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, label";

/**
 * Glowing cursor dot. Only enabled for mouse/trackpad users who have not asked
 * for reduced motion — touch devices keep their normal behaviour.
 */
export default function CustomCursor() {
  const hasFinePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = hasFinePointer && !reducedMotion;
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!enabled || !dot) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let raf: number | null = null;
    let x = 0;
    let y = 0;

    const render = () => {
      raf = null;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x = e.clientX;
      y = e.clientY;
      dot.classList.add("is-visible");
      const target = e.target as Element | null;
      dot.classList.toggle("is-hovering", Boolean(target?.closest(INTERACTIVE)));
      if (raf === null) raf = window.requestAnimationFrame(render);
    };

    const onLeave = () => dot.classList.remove("is-visible");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf !== null) window.cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
