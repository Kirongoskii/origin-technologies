"use client";

import Link from "next/link";

export function PayGuardTeaser() {
  return (
    <section
      id="payguard"
      aria-labelledby="payguard-heading"
      className="border-y border-white/[0.12] bg-[#0A0A0C] py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">

            <h2
              id="payguard-heading"
              className=" text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]"
            >
              Is that M-Pesa payment really in your Till?
            </h2>
          </div>
          <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-white/85">
            Origin PayGuard confirms payments directly with Safaricom for salons, restaurants, clinics and shops.
          </p>
        </div>

        {/* 3 Tangible Editorial Objects */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Object 1: Rogue-Number WhatsApp Flag Card */}
          <article className="glass-panel flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-end gap-2 font-mono text-[12px] font-medium">

                <span className="text-white/50">Example</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white">
                Wrong payment numbers
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-white/85">
                Get alerted when a staff reply on WhatsApp sends a customer an unapproved payment number.
              </p>
            </div>

            {/* Tangible Alert Card */}
            <div className="mt-6 border border-white/[0.12] bg-white/[0.05] p-4 font-mono text-[12px]">
              <div className="flex items-center justify-between border-b border-white/[0.12] pb-2 text-white/75">
                <span>⚠ Owner alert</span>
                <span>2:14 PM EAT</span>
              </div>
              <p className="mt-2.5 leading-[1.5] text-white/75">
                Outbound message flagged:{" "}
                <span className="bg-white/[0.05] px-1 text-white">
                  &ldquo;lipa kwa 07XX 412 890&rdquo;
                </span>
              </p>
              <p className="mt-2 text-[10.5px] text-white/75">
                Not on approved Till whitelist · Sent to Owner Gmail &amp;
                WhatsApp
              </p>
            </div>
          </article>

          {/* Object 2: Printed-Style Verified Till Receipt Card (Isolation Effect: Crisp Ivory Paper) */}
          <article className="flex flex-col justify-between border-2 border-white/[0.12] bg-white/[0.05] p-6 text-white">
            <div>
              <div className="flex items-center justify-end gap-2 font-mono text-[12px] font-medium">

                <span className="text-white/80">Example</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white">
                Confirmed M-Pesa payments
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-white">
                Orders turn <span className="font-mono font-semibold">PAID</span>{" "}
                only when Safaricom confirms funds have reached your business
                Till—never from an edited SMS screenshot.
              </p>
            </div>

            {/* Printed-Style Thermal Receipt Object */}
            <div className="mt-6 border border-white/[0.12] bg-white/[0.05] p-4 font-mono text-[12px] text-white shadow-sm">
              <div className="border-b border-dashed border-white/[0.12] pb-2 text-center">
                <p className="text-[11.5px] font-semibold tracking-[0.06em]">
                  PAID TO: [BUSINESS NAME]
                </p>
                <p className="text-[10px] text-white/55">
                  LIPA NA M-PESA TILL: XXXX
                </p>
              </div>
              <div className="my-2.5 space-y-1 text-[10.5px]">
                <div className="flex justify-between">
                  <span className="text-white/55">Order</span>
                  <span className="font-semibold">ORD-2026-418</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/55">Check</span>
                  <span className="font-semibold text-white/80">
                    Confirmed by Safaricom
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/55">Status</span>
                  <span className="bg-white/[0.1] px-1.5 py-0.5 text-[9.5px] text-white">
                    Paid
                  </span>
                </div>
              </div>
              <div className="border-t border-dashed border-white/[0.12] pt-2 text-center text-[9.5px] text-white/55">
                Screenshots are never accepted
              </div>
            </div>
          </article>

          {/* Object 3: Locked Void Approval Queue */}
          <article className="glass-panel flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-end gap-2 font-mono text-[12px] font-medium">

                <span className="text-white/50">Example</span>
              </div>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white">
                Approved cancellations only
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-white/85">
                Staff can&apos;t quietly delete a receipt. Every cancellation is recorded, needs your approval and is checked nightly against your Till.
              </p>
            </div>

            {/* Tangible Queue Card */}
            <div className="mt-6 border border-white/[0.12] bg-[#0A0A0C] p-4 font-mono text-[12px]">
              <div className="flex items-center justify-between border-b border-white/[0.12] pb-2">
                <span className="text-white/80">Cancellation request</span>
                <span className="bg-white/[0.05] px-2 py-0.5 text-[9.5px] text-white/80">
                  Owner approval needed
                </span>
              </div>
              <div className="mt-2.5 space-y-1 text-[10.5px] text-white/85">
                <p>Receipt: #RC-882 · KSh 6,400</p>
                <p className="text-white/50">
                  Reason: &ldquo;Customer changed order&rdquo;
                </p>
                <p className="pt-1 text-white/80">
                  Recorded and included in your 7:00 PM summary
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Honest Boundaries + CTA Footer */}
        <div className="glass-panel mt-8 grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="mt-2 text-[13.5px] leading-[1.65] text-white/85">
              For your own business Till or Paybill; excludes personal Pochi accounts and cash-only theft. You own your Safaricom and Meta accounts. Origin never holds funds or takes a transaction cut.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2.5 lg:col-span-4 lg:items-end">
            <Link
              href="/?package=payguard#brief"
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-white px-6 text-[14px] font-medium text-[#050506] transition-colors hover:bg-white sm:w-auto rounded-full"
            >
              Ask how to protect my payments →
            </Link>
            <p className="font-mono text-[12px] text-white/50">
              Add-on or custom setup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
