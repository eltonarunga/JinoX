import { useEffect, useState } from "react";

interface ScrollState {
  scrollProgress: number;
  showStickyNav: boolean;
  activeSectionId: string;
}

const STICKY_NAV_THRESHOLD = 380;

export function useScrollState(sectionIds: readonly string[]): ScrollState {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollMetrics = () => {
      rafId = null;
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        totalScroll > 0
          ? Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100))
          : 0;

      setScrollProgress(nextProgress);
      setShowStickyNav(window.scrollY > STICKY_NAV_THRESHOLD);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return { scrollProgress, showStickyNav, activeSectionId };
}
