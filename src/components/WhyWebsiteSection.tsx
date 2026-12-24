"use client";

import { PACKAGE_SELECT_OPTIONS } from "@/data/site";

interface WhyWebsiteSectionProps {
  onSelectScope: (packageLabel: string, goalsText: string) => void;
}

const COMPARISON_ROWS = [
  {
    dimension: "Who owns the audience",
    social: "Rented space — algorithm drops or account locks can freeze enquiries overnight.",
    website: "100% yours — custom domain, live storefront, and your own Supabase customer ledger.",
  },
  {
    dimension: "When buyers search Google",
    social: "Buried inside feeds; rarely ranks when someone searches for a Nairobi clinic, lodge, or salon.",
    website: "Built to show up for high-intent local searches when a buyer is ready to book.",
  },
  {
    dimension: "First impression on price",
    social: "Looks like every other DM seller — invites price haggling and hesitation before deposits.",
    website: "Signals an established brand immediately, supporting higher rates and faster deposits.",
  },
  {
    dimension: "Repetitive DM questions",
    social: "Staff re-type prices, location pins, and availability by hand twenty times a day.",
    website: "One link in your bio or WhatsApp answers prices, FAQs, and captures bookings automatically.",
  },
];

export function WhyWebsiteSection({ onSelectScope }: WhyWebsiteSectionProps) {
  return (
    <section
      id="why-a-website"
      aria-labelledby="why-website-heading"
      className="border-b border-[#DDD9CE] bg-[#EFECE4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D5D0C3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D5E26]">
              Why a Website Still Matters
            </p>
            <h2
              id="why-website-heading"
              className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]"
            >
              Already on Instagram &amp; WhatsApp?{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                Here is what a website quietly does for you.
              </span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[14.5px] leading-[1.6] text-[#4A505A]">
            You do not need to quit social media. Think of Instagram and TikTok
            as the street sign—and your website as the permanent showroom that
            closes the sale and keeps every client record.
          </p>
        </div>

        {/* 4 Concrete Pillars with Tangible Mini-Objects */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Pillar 01: Own the Platform */}
          <article className="flex flex-col justify-between border border-[#D5D0C3] bg-white p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-3.5">
                <span className="font-mono text-[11.5px] text-[#0F3D3E]">
                  01 / Ownership
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7D5E26]">
                  Zero Platform Lock-In
                </span>
              </div>
              <h3 className="mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111315]">
                You own the platform—not an algorithm
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A505A]">
                An Instagram or TikTok page can be throttled, hacked, or locked
                without warning. Your domain, website code, and Supabase client
                database stay under your business name permanently.
              </p>
            </div>

            {/* Tangible Object: Ownership Deed Strip */}
            <div className="mt-6 border border-[#DDD9CE] bg-[#F7F6F2] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#111315]">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-[#0F3D3E]"
                  />
                  yourbusiness.co.ke
                </span>
                <span className="text-[#0F3D3E]">100% Client-Owned</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 border-t border-[#E5E1D6] pt-2 font-mono text-[10.5px] text-[#535862]">
                <span>Custom Domain</span>
                <span aria-hidden="true">·</span>
                <span>Postgres Lead Ledger</span>
                <span aria-hidden="true">·</span>
                <span>Direct Code Repo</span>
              </div>
            </div>
          </article>

          {/* Pillar 02: Google Search Intent */}
          <article className="flex flex-col justify-between border border-[#D5D0C3] bg-white p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-3.5">
                <span className="font-mono text-[11.5px] text-[#0F3D3E]">
                  02 / Search Intent
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7D5E26]">
                  High-Intent Buyers
                </span>
              </div>
              <h3 className="mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111315]">
                Show up when buyers actually search
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A505A]">
                People scrolling feeds are browsing. People typing{" "}
                <span className="font-medium text-[#111315]">
                  &ldquo;dental clinic Lavington&rdquo;
                </span>{" "}
                or{" "}
                <span className="font-medium text-[#111315]">
                  &ldquo;private safari Mara&rdquo;
                </span>{" "}
                into Google are ready to pay—and they find businesses with real
                websites, not buried DMs.
              </p>
            </div>

            {/* Tangible Object: Mini Google Search Bar */}
            <div className="mt-6 border border-[#DDD9CE] bg-[#F7F6F2] p-3.5">
              <div className="flex items-center justify-between gap-3 border border-[#D5D0C3] bg-white px-3 py-2">
                <span className="truncate font-mono text-[11.5px] text-[#111315]">
                  dental clinic Lavington prices
                </span>
                <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#0F3D3E]">
                  Search ↗
                </span>
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#535862]">
                Indexed pages + service KSh guides capture buyers outside your followers.
              </p>
            </div>
          </article>

          {/* Pillar 03: Instant Trust */}
          <article className="flex flex-col justify-between border border-[#D5D0C3] bg-white p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-3.5">
                <span className="font-mono text-[11.5px] text-[#0F3D3E]">
                  03 / Pricing Power
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7D5E26]">
                  Trust Before Deposit
                </span>
              </div>
              <h3 className="mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111315]">
                Instant trust before they ever message you
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A505A]">
                High-ticket clients check your website to judge if you are
                legitimate before sending a deposit. A calm, flagship site lets
                you hold premium rates instead of haggling in Instagram DMs.
              </p>
            </div>

            {/* Tangible Object: Credibility Checklist Card */}
            <div className="mt-6 border border-[#DDD9CE] bg-[#F7F6F2] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[#111315]">
                <span>Clear KSh packages</span>
                <span className="font-mono text-[10.5px] text-[#0F3D3E]">
                  Verified Location · Live Portfolio
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] text-[#535862]">
                Serious buyers arrive pre-sold on your standard—not asking &ldquo;last price?&rdquo;
              </p>
            </div>
          </article>

          {/* Pillar 04: Stop Repeating the Same 10 Answers */}
          <article className="flex flex-col justify-between border border-[#D5D0C3] bg-white p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#ECE9E0] pb-3.5">
                <span className="font-mono text-[11.5px] text-[#0F3D3E]">
                  04 / Time Saved
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7D5E26]">
                  One Link Does the Work
                </span>
              </div>
              <h3 className="mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111315]">
                Stop answering the same 10 questions by hand
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A505A]">
                Put your menu, KSh pricing, delivery zones, FAQs, and live
                booking slots in one link you drop once in your IG bio or
                WhatsApp greeting—filtering serious buyers in and sending you
                confirmed bookings.
              </p>
            </div>

            {/* Tangible Object: Bio Link Flow */}
            <div className="mt-6 border border-[#DDD9CE] bg-[#F7F6F2] p-3.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#111315]">
                <span className="bg-[#0F3D3E] px-2 py-0.5 text-[#F7F6F2]">
                  1 Bio Link
                </span>
                <span aria-hidden="true" className="text-[#8A6A2F]">
                  →
                </span>
                <span>Prices</span>
                <span aria-hidden="true">·</span>
                <span>Slots</span>
                <span aria-hidden="true">·</span>
                <span>M-Pesa Steps</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0F3D3E]">Booked Lead</span>
              </div>
            </div>
          </article>
        </div>

        {/* Tangible Side-by-Side Strip: Social vs. Flagship Website */}
        <div className="mt-8 border border-[#272B33] bg-[#111315] text-[#F7F6F2]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#272B33] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                Side-by-Side · How They Work Together
              </p>
              <h3 className="mt-1.5 text-[21px] font-semibold tracking-[-0.02em] text-[#F7F6F2] sm:text-[24px]">
                Social brings attention.{" "}
                <span className="font-serif font-normal italic text-[#C5C9D0]">
                  Your website closes and stores it.
                </span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onSelectScope(
                    PACKAGE_SELECT_OPTIONS[0],
                    "I currently rely mostly on Instagram/WhatsApp and want a flagship website that builds trust, ranks on Google, and captures bookings automatically."
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center bg-[#0F3D3E] px-5 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#165456]"
              >
                Plan My Website →
              </button>
              <a
                href="#live-demos"
                className="inline-flex min-h-[44px] items-center font-mono text-[12px] text-[#C5C9D0] underline decoration-[#C5C9D0]/40 underline-offset-4 hover:text-white"
              >
                Inspect 8 live builds
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#23272F]">
            <div className="hidden grid-cols-12 gap-4 bg-[#16191E] px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9BA3AE] sm:px-8 md:grid">
              <span className="col-span-3">What Happens</span>
              <span className="col-span-4">Instagram / TikTok Only</span>
              <span className="col-span-5 text-[#D4B475]">
                Flagship Website + WhatsApp
              </span>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 gap-3 px-6 py-4 sm:px-8 md:grid-cols-12 md:gap-4"
              >
                <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#D4B475] md:col-span-3 md:text-[#C5C9D0]">
                  {row.dimension}
                </div>
                <div className="text-[13.5px] leading-[1.55] text-[#A6AEB9] md:col-span-4">
                  <span className="mr-1.5 font-mono text-[10.5px] uppercase text-[#8A93A0] md:hidden">
                    Social only:
                  </span>
                  {row.social}
                </div>
                <div className="text-[13.5px] leading-[1.55] font-medium text-[#F7F6F2] md:col-span-5">
                  <span className="mr-1.5 font-mono text-[10.5px] uppercase text-[#8FB5B0] md:hidden">
                    With website:
                  </span>
                  {row.website}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
