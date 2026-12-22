"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/data/site";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Capabilities" },
  { href: "#packages", label: "Packages" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDD9CE] bg-[#F7F6F2]">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 text-[#111315] transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center border border-[#111315] bg-[#111315] text-[11px] font-semibold tracking-tight text-[#F7F6F2]"
          >
            O
          </span>
          <span className="text-[14px] font-semibold tracking-[-0.015em]">
            Origin Technologies
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#535862] transition-colors hover:text-[#111315]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[#535862] transition-colors hover:text-[#111315]"
          >
            {CONTACT.whatsappDisplay}
          </a>
          <a
            href="#brief"
            className="inline-flex h-10 items-center justify-center bg-[#111315] px-4 text-[13px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
          >
            Free audit
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="inline-flex min-h-[44px] min-w-[68px] items-center justify-center border border-[#DDD9CE] bg-white px-3.5 text-[13px] font-medium text-[#111315] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* 2px forest-teal scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-[#0F3D3E]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {open && (
        <div className="border-t border-[#DDD9CE] bg-[#F7F6F2] px-5 py-4 md:hidden">
          <nav className="flex flex-col divide-y divide-[#DDD9CE]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[46px] items-center text-[15px] font-medium text-[#111315]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 pt-2">
            <a
              href="#brief"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center bg-[#111315] px-4 text-[14px] font-medium text-[#F7F6F2]"
            >
              Start a project
            </a>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center border border-[#111315] px-4 font-mono text-[12.5px] text-[#111315]"
            >
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
