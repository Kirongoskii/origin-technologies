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
        className="border-b border-[#DDD9CE] bg-[#F7F6F2] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <h2
                id="before-after-heading"
                className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]"
              >
                The same 9 PM enquiry, two outcomes.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-[360px] text-[13.5px] leading-[1.55] text-[#535862] lg:text-right">
                Drag the divider to compare a missed evening message with one
                answered by your AI assistant.
              </p>
              {/* Quick 1-tap presets */}
              <div
                role="group"
                aria-label="Comparison slider presets"
                className="inline-flex border border-[#D5D0C3] bg-white p-0.5"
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
                        "min-h-[34px] px-3 font-mono text-[11px] transition-colors " +
                        (active
                          ? "bg-[#111315] text-[#F7F6F2]"
                          : "text-[#535862] hover:text-[#111315]")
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
              className="relative select-none overflow-hidden border border-[#272B33] bg-[#111315] touch-none cursor-ew-resize"
            >
              {/* BASE LAYER (RIGHT SIDE — WITH ORIGIN) */}
              <div className="bg-[#0F2425] p-5 text-[#F7F6F2] sm:p-8 lg:p-10">
                <div className="flex items-center justify-between gap-2 border-b border-[#1E4446] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="truncate font-mono text-[12px] text-[#D4B475] sm:text-[11px] font-medium">
                      With Origin · 24/7 AI Employee
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-[#9AC0BC] font-medium">
                    Example
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Realistic Phone Frame — With Origin */}
                  <div className="lg:col-span-6">
                    <div className="mx-auto max-w-[360px] border border-[#2A595B] bg-[#111315] shadow-2xl">
                      <div className="flex items-center justify-between border-b border-[#23272F] bg-[#16191E] px-4 py-2.5">
                        <div>
                          <p className="text-[12.5px] font-semibold text-[#F7F6F2]">
                            Sora Sanctuary · WhatsApp
                          </p>
                          <p className="font-mono text-[12px] text-[#8FB5B0]">
                            AI assistant · Online 24/7
                          </p>
                        </div>
                        <span className="font-mono text-[12px] text-[#9BA3AE]">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-[#2A595B] bg-[#18383A] px-3 py-2 text-[12.5px] leading-[1.45] text-[#F7F6F2]">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[12px] text-[#9AC0BC]">
                            9:02 PM · Read
                          </p>
                        </div>
                        <div className="mr-auto max-w-[90%] border border-[#2A3039] bg-[#1B1F26] px-3 py-2 text-[12.5px] leading-[1.45] text-[#F7F6F2]">
                          <p>
                            Karibu! Keratin Ritual is{" "}
                            <span className="font-semibold text-[#D4B475]">
                              KSh 8,500
                            </span>
                            . Saturday 10:30 AM &amp; 1:00 PM are open—should I
                            hold 10:30 AM for you?
                          </p>
                          <p className="mt-1 font-mono text-[12px] text-[#8FB5B0]">
                            9:02 PM · Replied in 4 sec
                          </p>
                        </div>
                        <div className="border border-[#2A595B] bg-[#0F3D3E]/45 px-3 py-2 font-mono text-[12px] text-[#E6F2F0]">
                          ✓ 9:04 PM · Slot booked &amp; saved to your database (#BK-904)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — With Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[12px] text-[#9AC0BC] font-medium">
                      Result by 9:05 PM EAT
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#F7F6F2] sm:text-[28px]">
                      Answered in 4 seconds.{" "}
                      Booked before they message a competitor.
                    </h3>
                    <ul className="space-y-2.5 border-t border-[#1E4446] pt-4 text-[13.5px] text-[#D7E6E4]">
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#D4B475]">01</span>
                        <span>
                          Your website shows clear KSh pricing and live
                          availability.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#D4B475]">02</span>
                        <span>
                          Bilingual English/Swahili AI replies at 9:02 PM and
                          locks the slot.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#D4B475]">03</span>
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
                className="pointer-events-none absolute inset-0 bg-[#EFECE4] p-5 text-[#111315] sm:p-8 lg:p-10"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#D5D0C3] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-2 w-2 rounded-full bg-[#8A3B32]" />
                    <span className="truncate font-mono text-[12px] text-[#7A3028] sm:text-[11px] font-medium">
                      Without Origin · Manual WhatsApp
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-[#535862] font-medium">
                    Example
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Realistic Phone Frame — Without Origin */}
                  <div className="lg:col-span-6">
                    <div className="mx-auto max-w-[360px] border border-[#CCC6B8] bg-white shadow-lg">
                      <div className="flex items-center justify-between border-b border-[#ECE9E0] bg-[#F7F6F2] px-4 py-2.5">
                        <div>
                          <p className="text-[12.5px] font-semibold text-[#111315]">
                            Business WhatsApp
                          </p>
                          <p className="font-mono text-[12px] text-[#6E7480]">
                            Last seen today at 6:05 PM
                          </p>
                        </div>
                        <span className="font-mono text-[12px] text-[#6E7480]">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-[#DDD9CE] bg-[#F7F6F2] px-3 py-2 text-[12.5px] leading-[1.45] text-[#111315]">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[12px] text-[#6E7480]">
                            9:02 PM · Seen ✓✓
                          </p>
                        </div>
                        <div className="border border-dashed border-[#C9A6A1] bg-[#FDF6F5] px-3 py-2.5 font-mono text-[12px] leading-[1.5] text-[#7A3028]">
                          No reply overnight — waiting for front desk at 8:30 AM.
                        </div>
                        <div className="border border-[#DDD9CE] bg-[#FAF9F5] px-3 py-2 font-mono text-[12px] text-[#535862]">
                          8:42 AM · Client already booked another salon.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — Without Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[12px] text-[#7A3028] font-medium">
                      Result by 8:30 AM Next Morning
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#111315] sm:text-[28px]">
                      Left on &ldquo;Seen&rdquo; overnight.{" "}
                      The client moves on in ten minutes.
                    </h3>
                    <ul className="space-y-2.5 border-t border-[#D5D0C3] pt-4 text-[13.5px] text-[#4A505A]">
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#7A3028]">01</span>
                        <span>
                          Outdated brochure site has no clear prices or live
                          booking form.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#7A3028]">02</span>
                        <span>
                          9:02 PM WhatsApp sits unanswered until staff open the
                          phone at 8:30 AM.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#7A3028]">03</span>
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
                className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2"
              >
                <div className="h-full w-[2px] bg-[#D4B475] shadow-[0_0_12px_rgba(17,19,21,0.5)]" />
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-[#D4B475] bg-[#111315] font-mono text-[13px] font-semibold text-[#F7F6F2] shadow-lg">
                  ⇄
                </div>
              </div>
            </div>

            {/* Accessible Keyboard & Screen-Reader Range Slider */}
            <div className="mt-4 flex flex-col items-center justify-between gap-3 border border-[#DDD9CE] bg-white px-4 py-3 sm:flex-row sm:px-5">
              <label
                htmlFor="before-after-range"
                className="font-mono text-[12px] text-[#535862] font-medium"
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
