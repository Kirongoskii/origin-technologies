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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = Math.max(0, window.scrollY);
    let scrollingUp = false;

    const otherAuditButtons = Array.from(
      document.querySelectorAll<HTMLElement>("#main-content a, #main-content button")
    ).filter((el) => /book a free|free 5-minute audit/i.test(el.textContent || ""));

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      if (delta > 0) {
        scrollingUp = false;
        lastY = y;
      } else if (delta <= -12) {
        scrollingUp = true;
        lastY = y;
      }

      const hero = document.querySelector("#main-content > section");
      const target = document.getElementById(targetId);
      const footer = document.querySelector("footer");
      const inView = (el: Element | null) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      };
      const heroDone = hero ? hero.getBoundingClientRect().bottom <= 72 : y > 800;
      const focused = document.activeElement;
      const editing = focused instanceof HTMLElement &&
        (focused.matches("input, textarea, select") || focused.isContentEditable);
      const otherAuditVisible = otherAuditButtons.some(inView);

      setVisible(
        scrollingUp &&
          heroDone &&
          !inView(target) &&
          !(target && target.getBoundingClientRect().bottom <= 0) &&
          !inView(footer) &&
          !editing &&
          !otherAuditVisible
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resetForNavigation = () => {
      scrollingUp = false;
      lastY = Math.max(0, window.scrollY);
      setVisible(false);
    };
    const onNavigate = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href*='#']") : null;
      if (link) resetForNavigation();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", resetForNavigation);
    document.addEventListener("click", onNavigate);
    document.addEventListener("focusin", schedule);
    document.addEventListener("focusout", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", resetForNavigation);
      document.removeEventListener("click", onNavigate);
      document.removeEventListener("focusin", schedule);
      document.removeEventListener("focusout", schedule);
    };
  }, [targetId]);

  if (hidden || !visible) return null;

  return (
    <div
      className="mobile-audit fixed inset-x-0 bottom-0 z-30 flex justify-end px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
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
          document.getElementById(targetId)?.scrollIntoView({ behavior: "instant", block: "start" });
        }}
        className="flex min-h-[48px] items-center justify-center gap-2 px-5 text-[14px] font-semibold transition-transform active:scale-[0.98] cursor-pointer bg-white text-[#050506] hover:bg-white/90 rounded-full"
      >
        {label}
      </button>
    </div>
  );
}
