"use client";

import Link from "next/link";

export function PayGuardTeaser() {
  return (
    <section
      id="payguard"
      aria-labelledby="payguard-heading"
      className="border-y border-[#272B33] bg-[#111315] py-16 text-[#F7F6F2] sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-6 bg-[#D4B475]"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                Origin PayGuard · Add-On / Custom Engagement
              </p>
            </div>
            <h2
              id="payguard-heading"
              className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[42px]"
            >
              Stop losing cash to{" "}
              <span className="font-serif font-normal italic text-[#D4B475]">
                personal Paybills, fake SMS &amp; unlogged voids.
              </span>
            </h2>
          </div>
          <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-[#A6AEB9]">
            Built for Nairobi salons, restaurants, clinics, and multi-branch
            retailers: verify every M-Pesa payment with direct Safaricom confirmation, lock
            voids behind owner approval, and flag stray payment numbers on
            WhatsApp.
          </p>
        </div>

        {/* 3 Tangible Editorial Objects */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Object 1: Rogue-Number WhatsApp Flag Card */}
          <article className="flex flex-col justify-between border border-[#2C313B] bg-[#16191E] p-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                <span className="text-[#D4B475]">01 / WhatsApp Guardrail</span>
                <span className="text-[#8E96A3]">Illustrative Alert</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#F7F6F2]">
                Rogue-Number Outbound Scanner
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#A6AEB9]">
                Routes client chats through one official business WhatsApp
                number and flags any staff reply containing an unauthorized
                phone, Till, Paybill, or &ldquo;lipa kwa&rdquo; prompt.
              </p>
            </div>

            {/* Tangible Alert Card */}
            <div className="mt-6 border border-[#7A3028] bg-[#1F1415] p-4 font-mono text-[11px]">
              <div className="flex items-center justify-between border-b border-[#4A201C] pb-2 text-[#F2B8B2]">
                <span>⚠ OWNER ALERT FIRED</span>
                <span>2:14 PM EAT</span>
              </div>
              <p className="mt-2.5 leading-[1.5] text-[#E6D6D4]">
                Outbound message flagged:{" "}
                <span className="bg-[#4A201C] px-1 text-white">
                  &ldquo;lipa kwa 07XX 412 890&rdquo;
                </span>
              </p>
              <p className="mt-2 text-[10.5px] text-[#C9A6A1]">
                Not on approved Till whitelist · Sent to Owner Gmail &amp;
                WhatsApp
              </p>
            </div>
          </article>

          {/* Object 2: Printed-Style Verified Till Receipt Card (Isolation Effect: Crisp Ivory Paper) */}
          <article className="flex flex-col justify-between border-2 border-[#D4B475] bg-[#F7F6F2] p-6 text-[#111315]">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                <span className="text-[#0F3D3E]">02 / Confirmed-Only PAID</span>
                <span className="text-[#7D5E26]">Illustrative Example</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#111315]">
                Verified Business Till Receipt
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4A505A]">
                Orders turn <span className="font-mono font-semibold">PAID</span>{" "}
                only when Safaricom confirms funds have reached your business
                Till—never from an edited SMS screenshot.
              </p>
            </div>

            {/* Printed-Style Thermal Receipt Object */}
            <div className="mt-6 border border-[#CFC9BA] bg-white p-4 font-mono text-[11px] text-[#111315] shadow-sm">
              <div className="border-b border-dashed border-[#B8B2A3] pb-2 text-center">
                <p className="text-[11.5px] font-semibold tracking-[0.06em]">
                  PAID TO: [BUSINESS NAME]
                </p>
                <p className="text-[10px] text-[#535862]">
                  LIPA NA M-PESA TILL: XXXX
                </p>
              </div>
              <div className="my-2.5 space-y-1 text-[10.5px]">
                <div className="flex justify-between">
                  <span className="text-[#535862]">ORDER REF</span>
                  <span className="font-semibold">ORD-2026-418</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#535862]">VERIFICATION</span>
                  <span className="font-semibold text-[#0F3D3E]">
                    SAFARICOM CONFIRMED
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#535862]">STATUS</span>
                  <span className="bg-[#0F3D3E] px-1.5 py-0.5 text-[9.5px] text-[#F7F6F2]">
                    VERIFIED PAID
                  </span>
                </div>
              </div>
              <div className="border-t border-dashed border-[#B8B2A3] pt-2 text-center text-[9.5px] text-[#535862]">
                SCREENSHOTS NEVER ACCEPTED · LOGGED TO YOUR RECORDS
              </div>
            </div>
          </article>

          {/* Object 3: Locked Void Approval Queue */}
          <article className="flex flex-col justify-between border border-[#2C313B] bg-[#16191E] p-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                <span className="text-[#D4B475]">03 / Append-Only Audit</span>
                <span className="text-[#8E96A3]">Illustrative Queue</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#F7F6F2]">
                Locked Void &amp; Mismatch Approval
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#A6AEB9]">
                Cashiers cannot silently delete receipts after payment. Every
                void enters an append-only log requiring owner sign-off, paired
                with nightly Till reconciliation.
              </p>
            </div>

            {/* Tangible Queue Card */}
            <div className="mt-6 border border-[#2F3540] bg-[#111315] p-4 font-mono text-[11px]">
              <div className="flex items-center justify-between border-b border-[#23272F] pb-2">
                <span className="text-[#D4B475]">VOID REQ #V-109</span>
                <span className="bg-[#2B2415] px-2 py-0.5 text-[9.5px] text-[#E6C98B]">
                  OWNER APPROVAL REQUIRED
                </span>
              </div>
              <div className="mt-2.5 space-y-1 text-[10.5px] text-[#C5C9D0]">
                <p>Receipt: #RC-882 · KSh 6,400</p>
                <p className="text-[#8E96A3]">
                  Reason: &ldquo;Customer changed order&rdquo;
                </p>
                <p className="pt-1 text-[#8FB5B0]">
                  Audit trail locked · Included in 7:00 PM digest
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Honest Boundaries + CTA Footer */}
        <div className="mt-8 grid grid-cols-1 gap-6 border border-[#272B33] bg-[#16191E] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8FB5B0]">
              Honest Scope &amp; Technical Boundaries
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[#C5C9D0]">
              Safaricom directly confirms payments reaching your business&apos;s own
              Till or Paybill (not personal Pochi accounts). Cash-only theft
              still needs physical receipts, stock counts, or CCTV. Your
              business owns its Safaricom and Meta accounts directly—Origin
              never holds client funds or takes a transaction cut.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2.5 lg:col-span-4 lg:items-end">
            <Link
              href="/?package=payguard#brief"
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#0F3D3E] px-6 text-[14px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#165456] sm:w-auto"
            >
              Ask about PayGuard →
            </Link>
            <p className="font-mono text-[10.5px] text-[#8E96A3]">
              Add-on to Full Operations or custom branch setup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
