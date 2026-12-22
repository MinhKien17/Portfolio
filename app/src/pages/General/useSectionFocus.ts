import { useEffect } from "react";

/**
 * Dims every section except the one with the largest visible ratio. The ratio
 * map is needed because a short last section never fills a fixed center band.
 */
export function useSectionFocus() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-focus-section]"),
    );
    if (sections.length === 0) return;

    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }

        let active: Element | null = null;
        let best = 0;
        for (const [section, ratio] of ratios) {
          if (ratio > best) {
            best = ratio;
            active = section;
          }
        }

        for (const section of sections) {
          section.classList.toggle("is-active", section === active);
          section.classList.toggle("is-receded", section !== active);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
}
