import { useEffect, useState } from "react";

const ACTIVATION_OFFSET = 140;

/**
 * Tracks which `[data-section]` element is under the navbar and whether the
 * page has scrolled past the hero. Updates are batched with rAF.
 */
export function useScrollSpy(defaultId: string) {
  const [activeSection, setActiveSection] = useState(defaultId);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let raf: number | null = null;

    const update = () => {
      raf = null;
      setIsScrolled(window.scrollY > 50);

      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
      if (!sections.length) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;

      let next = defaultId;
      if (atBottom) {
        next = sections[sections.length - 1].dataset.section ?? defaultId;
      } else {
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= ACTIVATION_OFFSET && rect.bottom >= ACTIVATION_OFFSET) {
            next = section.dataset.section ?? defaultId;
            break;
          }
        }
      }
      setActiveSection(next);
    };

    const onScroll = () => {
      if (raf === null) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== null) window.cancelAnimationFrame(raf);
    };
  }, [defaultId]);

  return { activeSection, isScrolled };
}
