"use client";

import { useRef, useState } from "react";
export function BeforeAfterJourney() {
  const [split, setSplit] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <>
      {/* PART A: INTERACTIVE BEFORE / AFTER VISUAL SLIDER */}
      <section
        id="before-after"
        aria-labelledby="before-after-heading"
        className="border-b border-white/[0.12] bg-[#020203] py-14 sm:py-20 art-section art-waves"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <h2
                id="before-after-heading"
                className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]"
              >
                The same 9 PM enquiry, two outcomes.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="hidden max-w-[360px] text-[13.5px] leading-[1.55] text-white/55 lg:block lg:text-right">
                Drag the divider to compare a missed evening message with one
                answered by your AI assistant.
              </p>
              {/* Quick 1-tap presets */}
              <div
                role="group"
                aria-label="Comparison slider presets"
                className="hidden rounded-full border border-white/[0.14] bg-white/[0.04] p-1 lg:inline-flex"
              >
                {[
                  { label: "Without Origin", value: 88 },
                  { label: "Side by side", value: 50 },
                  { label: "With Origin", value: 12 },
                ].map((preset) => {
                  const active = Math.abs(split - preset.value) <= 6;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSplit(preset.value)}
                      className={
                        "min-h-[34px] rounded-full px-3.5 text-[12px] transition-colors " +
                        (active
                          ? "bg-[#0A0A0C] text-white"
                          : "text-white/55 hover:text-white")
                      }
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Split Stage */}
          <div className="mt-8">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative flex flex-col select-none overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#0A0A0C] touch-auto lg:touch-pan-y lg:cursor-ew-resize lg:block"
            >
              {/* BASE LAYER (RIGHT SIDE — WITH ORIGIN) */}
              <div className="bg-[#0A0A0C] p-5 text-white sm:p-8 lg:p-10">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.12] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="truncate font-mono text-[12px] text-white/80 sm:text-[11px] font-medium">
                      With Origin · 24/7 AI Employee
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-white/80 font-medium">
                    Example
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Realistic Phone Frame — With Origin */}
                  <div className="lg:col-span-6">
                    <div className="mx-auto max-w-[360px] border border-white/[0.12] bg-[#0A0A0C] shadow-2xl">
                      <div className="flex items-center justify-between border-b border-white/[0.12] bg-[#0A0A0C] px-4 py-2.5">
                        <div>
                          <p className="text-[12.5px] font-semibold text-white">
                            Sora Sanctuary · WhatsApp
                          </p>
                          <p className="font-mono text-[12px] text-white/80">
                            AI assistant · Online 24/7
                          </p>
                        </div>
                        <span className="font-mono text-[12px] text-white/85">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-white/[0.12] bg-white/[0.08] px-3 py-2 text-[12.5px] leading-[1.45] text-white">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[12px] text-white/80">
                            9:02 PM · Read
                          </p>
                        </div>
                        <div className="mr-auto max-w-[90%] border border-white/[0.12] bg-[#0A0A0C] px-3 py-2 text-[12.5px] leading-[1.45] text-white">
                          <p>
                            Karibu! Keratin Ritual is{" "}
                            <span className="font-semibold text-white/80">
                              KSh 8,500
                            </span>
                            . Saturday 10:30 AM &amp; 1:00 PM are open—should I
                            hold 10:30 AM for you?
                          </p>
                          <p className="mt-1 font-mono text-[12px] text-white/80">
                            9:02 PM · Replied in 4 sec
                          </p>
                        </div>
                        <div className="border border-white/[0.12] bg-white/[0.08] px-3 py-2 font-mono text-[12px] text-white/85">
                          ✓ 9:04 PM · Slot booked &amp; saved to your database (#BK-904)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — With Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[12px] text-white/80 font-medium">
                      Result by 9:05 PM EAT
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-white sm:text-[28px]">
                      Answered in 4 seconds.{" "}
                      Booked before they message a competitor.
                    </h3>
                    <ul className="space-y-2.5 border-t border-white/[0.12] pt-4 text-[13.5px] text-white/85">
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/80">01</span>
                        <span>
                          Your website shows clear KSh pricing and live
                          availability.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/80">02</span>
                        <span>
                          Bilingual English/Swahili AI replies at 9:02 PM and
                          locks the slot.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/80">03</span>
                        <span>
                          Booking appears in your database and your 7:00 PM EAT owner
                          summary.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* TOP CLIPPED LAYER (LEFT SIDE — WITHOUT ORIGIN) */}
              <div
                aria-hidden="true"
                style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
                className="ba-overlay order-first lg:order-none pointer-events-none border-t border-white/[0.12] bg-[#141416] p-5 text-white sm:p-8 lg:absolute lg:inset-0 lg:border-t-0 lg:p-10"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.12] pb-3.5">
                  <span className="truncate font-mono text-[12px] text-white/75 sm:text-[11px] font-medium">
                    Without Origin · Manual WhatsApp
                  </span>
                  <span className="shrink-0 font-mono text-[12px] text-white/55 font-medium">
                    Example
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Realistic Phone Frame — Without Origin */}
                  <div className="lg:col-span-6">
                    <div className="mx-auto max-w-[360px] border border-white/[0.12] bg-[#0A0A0C] shadow-lg">
                      <div className="flex items-center justify-between border-b border-white/[0.12] bg-white/[0.05] px-4 py-2.5">
                        <div>
                          <p className="text-[12.5px] font-semibold text-white">
                            Business WhatsApp
                          </p>
                          <p className="font-mono text-[12px] text-white/50">
                            Last seen today at 6:05 PM
                          </p>
                        </div>
                        <span className="font-mono text-[12px] text-white/50">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-white/[0.12] bg-white/[0.05] px-3 py-2 text-[12.5px] leading-[1.45] text-white">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[12px] text-white/50">
                            9:02 PM · Seen ✓✓
                          </p>
                        </div>
                        <div className="border border-dashed border-white/[0.12] bg-white/[0.05] px-3 py-2.5 font-mono text-[12px] leading-[1.5] text-white/75">
                          No reply overnight — waiting for front desk at 8:30 AM.
                        </div>
                        <div className="border border-white/[0.12] bg-white/[0.05] px-3 py-2 font-mono text-[12px] text-white/55">
                          8:42 AM · Client already booked another salon.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — Without Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[12px] text-white/75 font-medium">
                      Result by 8:30 AM Next Morning
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-white sm:text-[28px]">
                      Left on &ldquo;Seen&rdquo; overnight.{" "}
                      The client moves on in ten minutes.
                    </h3>
                    <ul className="space-y-2.5 border-t border-white/[0.12] pt-4 text-[13.5px] text-white">
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/75">01</span>
                        <span>
                          Outdated brochure site has no clear prices or live
                          booking form.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/75">02</span>
                        <span>
                          9:02 PM WhatsApp sits unanswered until staff open the
                          phone at 8:30 AM.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-white/75">03</span>
                        <span>
                          No lead record in a database—and the owner never knows
                          the sale existed.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* VERTICAL DIVIDER + HANDLE */}
              <div
                aria-hidden="true"
                style={{ left: split + "%" }}
                className="pointer-events-none absolute top-0 bottom-0 z-20 hidden -translate-x-1/2 lg:block"
              >
                <div className="h-full w-[2px] bg-white shadow-[0_0_12px_rgba(17,19,21,0.5)]" />
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0A0A0C] font-mono text-[13px] font-semibold text-white shadow-lg">
                  ⇄
                </div>
              </div>
            </div>

            {/* Accessible Keyboard & Screen-Reader Range Slider */}
            <div className="mt-4 hidden flex-col items-center justify-between gap-3 rounded-[22px] border border-white/[0.11] bg-white/[0.03] px-4 py-3 sm:flex-row sm:px-5 lg:flex">
              <label
                htmlFor="before-after-range"
                className="font-mono text-[12px] text-white/55 font-medium"
              >
                Slide or press ← / → keys · Split: {split}% Before /{" "}
                {100 - split}% After
              </label>
              <input
                id="before-after-range"
                type="range"
                min={8}
                max={92}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Compare without Origin versus with Origin"
                className="leak-range w-full sm:w-64"
              />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
