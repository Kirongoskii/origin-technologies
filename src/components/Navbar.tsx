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
  const [scrolled, setScrolled] = useState(false);
  const [hideAudit, setHideAudit] = useState(isHome || isAutomations);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      "#main-content [data-audit-cta], #brief"
    ));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setHideAudit(visible.size > 0);
    });
    const frame = requestAnimationFrame(() => {
      setHideAudit(targets.some((target) => {
        const r = target.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      }));
    });
    targets.forEach((target) => observer.observe(target));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape and return focus to the menu button.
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
    { href: isHome ? "#services" : "/#services", label: "Services" },
    { href: isHome ? "#packages" : "/#packages", label: "Pricing" },
    { href: isHome ? "#faq" : "/#faq", label: "Questions" },
  ];

  const auditHref = isHome ? "#brief" : "/?package=audit#brief";

  return (
    <header
      className="site-nav pointer-events-none sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      data-scrolled={scrolled || open ? "true" : "false"}
      data-open={open ? "true" : "false"}
    >
      <div className="pointer-events-auto relative mx-auto flex max-w-[1160px] items-center justify-between gap-3">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0A0A0C]/75 py-1.5 pl-1.5 pr-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl transition-colors hover:border-white/25"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[12px] font-semibold tracking-tight text-white"
          >
            O
          </span>
          <span className="text-[13.5px] font-semibold tracking-[-0.015em]">
            Origin<span className="hidden sm:inline"> Technologies</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/[0.14] bg-[#0A0A0C]/75 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl md:flex"
        >
          {navLinks.map((link) => {
            const active = link.isRoute && isAutomations;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                  active
                    ? "bg-white/[0.10] font-medium text-white"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={auditHref}
            aria-hidden={hideAudit || undefined}
            tabIndex={hideAudit ? -1 : undefined}
            style={{ visibility: hideAudit ? "hidden" : undefined }}
            className="hidden min-h-[44px] items-center rounded-full bg-white px-5 text-[13px] font-semibold text-[#050506] shadow-[0_0_20px_rgba(255,255,255,0.18)] transition-opacity hover:opacity-90 md:inline-flex"
          >
            Free audit
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[72px] items-center justify-center rounded-full border border-white/[0.14] bg-[#0A0A0C]/75 px-4 text-[13px] font-medium text-white backdrop-blur-xl md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="site-nav-drawer pointer-events-auto absolute inset-x-3 top-full mx-auto mt-3 max-w-[1160px] sm:inset-x-6 rounded-[24px] border border-white/[0.14] bg-[#0A0A0C]/95 px-5 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-white/[0.08]">
            {navLinks.map((link) => {
              const active = link.isRoute && isAutomations;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[46px] items-center text-[15px] font-medium ${
                    active ? "text-white" : "text-white/70"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex flex-col gap-2.5 pb-2">
            <Link
              href={auditHref}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-white px-4 text-[14px] font-semibold text-[#050506]"
            >
              Free 5-minute audit
            </Link>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/[0.16] px-4 text-[13.5px] text-white"
            >
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
