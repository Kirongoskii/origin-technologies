"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/data/site";

interface NavLinkItem {
  href: string;
  label: string;
  isRoute?: boolean;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAutomations = pathname === "/automations";
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile drawer with Escape and return focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinks: NavLinkItem[] = [
    { href: isHome ? "#work" : "/#work", label: "Work" },
    { href: "/automations", label: "Automations", isRoute: true },
    { href: isHome ? "#services" : "/#services", label: "Capabilities" },
    { href: isHome ? "#packages" : "/#packages", label: "Packages" },
    { href: isHome ? "#process" : "/#process", label: "Process" },
    { href: isHome ? "#faq" : "/#faq", label: "FAQ" },
  ];

  const auditHref = isHome ? "#brief" : "/?package=audit#brief";

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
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
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDD9CE] bg-[#F7F6F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-3 text-[#111315] transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center border border-[#111315] bg-[#111315] text-[11px] font-semibold tracking-tight text-[#F7F6F2] transition-colors group-hover:border-[#0F3D3E] group-hover:bg-[#0F3D3E]"
          >
            O
          </span>
          <span className="text-[14px] font-semibold tracking-[-0.015em]">
            Origin Technologies
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-7 md:flex">
          {navLinks.map((link) => {
            const active = link.isRoute && isAutomations;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-[#0F3D3E]"
                    : link.isRoute
                      ? "text-[#111315] hover:text-[#0F3D3E]"
                      : "text-[#535862] hover:text-[#111315]"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[2px] left-0 h-[1.5px] bg-[#0F3D3E]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-mono text-[12px] text-[#535862] transition-colors hover:text-[#111315] lg:inline-block"
          >
            {CONTACT.whatsappDisplay}
          </a>
          <Link
            href={auditHref}
            className="inline-flex h-10 items-center justify-center bg-[#111315] px-4 text-[13px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
          >
            Free audit
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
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
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DDD9CE] bg-[#F7F6F2] px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#DDD9CE]">
            {navLinks.map((link) => {
              const active = link.isRoute && isAutomations;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[46px] items-center justify-between text-[15px] font-medium ${
                    active ? "text-[#0F3D3E]" : "text-[#111315]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.isRoute && (
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0F3D3E]">
                      {active ? "Active" : "AI & Workflows →"}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-3 pt-2">
            <Link
              href={auditHref}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center bg-[#111315] px-4 text-[14px] font-medium text-[#F7F6F2]"
            >
              Book a free 5-minute audit
            </Link>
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
