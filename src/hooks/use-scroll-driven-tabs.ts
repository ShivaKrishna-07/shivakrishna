import { useCallback, useEffect, useRef } from "react";

/** Keep a showcase pinned while page scroll progress selects its tabs. */
export function useScrollDrivenTabs(
  itemCount: number,
  onSelect: (index: number) => void,
) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const onSelectRef = useRef(onSelect);
  const itemCountRef = useRef(itemCount);
  onSelectRef.current = onSelect;
  itemCountRef.current = itemCount;

  useEffect(() => {
    let frame = 0;
    const updateFromScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!window.matchMedia("(min-width: 901px)").matches) return;
        const section = sectionRef.current;
        const stage = section?.querySelector<HTMLElement>(".showcase-sticky-stage");
        if (!section || !stage || itemCountRef.current < 2) return;

        const scrollDistance = section.offsetHeight - stage.offsetHeight;
        if (scrollDistance <= 0) return;
        const sectionStart = window.scrollY + section.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (window.scrollY - sectionStart) / scrollDistance));
        const index = Math.round(progress * (itemCountRef.current - 1));
        onSelectRef.current(index);
      });
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    updateFromScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const goToIndex = useCallback((index: number) => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>(".showcase-sticky-stage");
    const isPinnedDesktop = window.matchMedia("(min-width: 901px)").matches;
    if (!section || !stage || !isPinnedDesktop || itemCountRef.current < 2) {
      onSelectRef.current(index);
      return;
    }

    const scrollDistance = section.offsetHeight - stage.offsetHeight;
    const sectionStart = window.scrollY + section.getBoundingClientRect().top;
    const progress = index / (itemCountRef.current - 1);
    window.scrollTo({
      top: sectionStart + scrollDistance * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  return { sectionRef, goToIndex };
}
