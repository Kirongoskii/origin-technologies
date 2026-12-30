"use client";

import { useEffect, useState } from "react";

export function MobileStickyCta({
  hidden = false,
  label = "Book a free 5-minute audit →",
  targetId = "brief",
  onAction,
}: {
  hidden?: boolean;
  label?: string;
  targetId?: string;
  onAction?: () => void;
}) {
  const [targetVisible, setTargetVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targetEl = document.getElementById(targetId);
    const footerEl = document.querySelector("footer");
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === targetEl) setTargetVisible(entry.isIntersecting);
          if (entry.target === footerEl) setFooterVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08 }
    );
    if (targetEl) obs.observe(targetEl);
    if (footerEl) obs.observe(footerEl);

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, [targetId]);

  if (hidden || !scrolledPastHero || targetVisible || footerVisible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-end px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      role="region"
      aria-label="Quick action"
    >
      <button
        type="button"
        onClick={() => {
          if (onAction) {
            onAction();
            return;
          }
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }}
        className="pointer-events-auto flex min-h-[48px] items-center justify-center gap-2 px-5 text-[14px] font-semibold transition-transform active:scale-[0.98] cursor-pointer bg-white text-[#050506] hover:bg-white/90 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.55)]"
      >
        {label}
      </button>
    </div>
  );
}
