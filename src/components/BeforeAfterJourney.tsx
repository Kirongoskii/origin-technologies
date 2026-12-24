"use client";

import { useRef, useState } from "react";
import { PACKAGE_SELECT_OPTIONS } from "@/data/site";

interface BeforeAfterJourneyProps {
  onSelectScope: (packageLabel: string, goalsText: string) => void;
}

export function BeforeAfterJourney({ onSelectScope }: BeforeAfterJourneyProps) {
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
        className="border-b border-[#DDD9CE] bg-[#F7F6F2] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-6 bg-[#8A6A2F]"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D5E26]">
                  Visual Contrast · Same 9:02 PM Enquiry, Two Outcomes
                </p>
              </div>
              <h2
                id="before-after-heading"
                className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]"
              >
                Drag to compare{" "}
                <span className="font-serif font-normal italic text-[#0F3D3E]">
                  lost night leads vs. booked revenue.
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-[360px] text-[13.5px] leading-[1.55] text-[#535862] lg:text-right">
                Drag the divider—or use arrow keys—to see how an Origin flagship
                site + 24/7 AI Employee handles a real evening WhatsApp message.
              </p>
              {/* Quick 1-tap presets */}
              <div
                role="group"
                aria-label="Comparison slider presets"
                className="inline-flex border border-[#D5D0C3] bg-white p-0.5"
              >
                {[
                  { label: "Without Origin", value: 88 },
                  { label: "50 / 50", value: 50 },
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
                    <span
                      aria-hidden="true"
                      className="signal-dot inline-block h-2 w-2 rounded-full bg-[#D4B475]"
                    />
                    <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.11em] text-[#D4B475] sm:text-[11px]">
                      With Origin · 24/7 AI Employee
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9AC0BC]">
                    Illustrative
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
                          <p className="font-mono text-[10px] text-[#8FB5B0]">
                            AI Concierge · Online 24/7
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#9BA3AE]">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-[#2A595B] bg-[#18383A] px-3 py-2 text-[12.5px] leading-[1.45] text-[#F7F6F2]">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[9.5px] text-[#9AC0BC]">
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
                          <p className="mt-1 font-mono text-[9.5px] text-[#8FB5B0]">
                            9:02 PM · Replied in 4 sec
                          </p>
                        </div>
                        <div className="border border-[#2A595B] bg-[#0F3D3E]/45 px-3 py-2 font-mono text-[10.5px] text-[#E6F2F0]">
                          ✓ 9:04 PM · Slot booked &amp; saved to your database (#BK-904)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — With Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9AC0BC]">
                      Result by 9:05 PM EAT
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#F7F6F2] sm:text-[28px]">
                      Answered in 4 seconds.{" "}
                      <span className="font-serif font-normal italic text-[#D4B475]">
                        Booked before they message a competitor.
                      </span>
                    </h3>
                    <ul className="space-y-2.5 border-t border-[#1E4446] pt-4 text-[13.5px] text-[#D7E6E4]">
                      <li className="flex items-start gap-2.5">
                        <span className="font-mono text-[#D4B475]">01</span>
                        <span>
                          Flagship site displays clear KSh pricing and live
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
                          digest.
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
                    <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.11em] text-[#7A3028] sm:text-[11px]">
                      Without Origin · Manual WhatsApp
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[#535862]">
                    Illustrative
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
                          <p className="font-mono text-[10px] text-[#6E7480]">
                            Last seen today at 6:05 PM
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#6E7480]">
                          9:02 PM
                        </span>
                      </div>
                      <div className="flex min-h-[258px] flex-col justify-between space-y-3 p-4">
                        <div className="ml-auto max-w-[85%] border border-[#DDD9CE] bg-[#F7F6F2] px-3 py-2 text-[12.5px] leading-[1.45] text-[#111315]">
                          <p>
                            Hi, do you have a Saturday morning slot for a
                            keratin treatment? How much is it?
                          </p>
                          <p className="mt-1 text-right font-mono text-[9.5px] text-[#6E7480]">
                            9:02 PM · Seen ✓✓
                          </p>
                        </div>
                        <div className="border border-dashed border-[#C9A6A1] bg-[#FDF6F5] px-3 py-2.5 font-mono text-[11px] leading-[1.5] text-[#7A3028]">
                          No reply overnight — waiting for front desk at 8:30 AM.
                        </div>
                        <div className="border border-[#DDD9CE] bg-[#FAF9F5] px-3 py-2 font-mono text-[10.5px] text-[#535862]">
                          8:42 AM · Client already booked another salon.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Outcome Summary — Without Origin */}
                  <div className="space-y-4 lg:col-span-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7A3028]">
                      Result by 8:30 AM Next Morning
                    </p>
                    <h3 className="text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#111315] sm:text-[28px]">
                      Left on &ldquo;Seen&rdquo; overnight.{" "}
                      <span className="font-serif font-normal italic text-[#535862]">
                        The client moves on in ten minutes.
                      </span>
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
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535862]"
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

      {/* PART B: 9 PM CUSTOMER JOURNEY TIMELINE (MATTE OBSIDIAN) */}
      <section
        id="night-journey"
        aria-labelledby="night-journey-heading"
        className="border-b border-[#272B33] bg-[#111315] py-16 text-[#F7F6F2] sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-6 bg-[#D4B475]"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                  Narrative Walkthrough · Your Business While You Sleep
                </p>
              </div>
              <h2
                id="night-journey-heading"
                className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[42px]"
              >
                One evening,{" "}
                <span className="font-serif font-normal italic text-[#C5C9D0]">
                  four automated beats.
                </span>
              </h2>
            </div>
            <p className="max-w-[400px] text-[14px] leading-[1.6] text-[#A6AEB9]">
              Picture a normal Tuesday night in Nairobi: your team is home, yet
              every enquiry is answered, qualified, logged, and summarized for
              you by 7:00 PM.
            </p>
          </div>

          {/* 4-Beat Timeline with Hairline Connector */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[22px] right-0 left-0 hidden h-[1px] bg-gradient-to-r from-[#D4B475]/60 via-[#8FB5B0]/50 to-[#D4B475] lg:block"
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
              {/* Beat 01 */}
              <article className="relative flex flex-col justify-between border border-[#272B33] bg-[#16191E] p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 items-center bg-[#0F3D3E] px-2.5 font-mono text-[11px] font-medium text-[#F7F6F2]">
                      01 · 9:02 PM
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[12px] text-[#D4B475]"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#F7F6F2]">
                    WhatsApp enquiry arrives
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A6AEB9]">
                    A prospect finds your site after dinner and taps your
                    WhatsApp button.
                  </p>
                </div>
                <div className="mt-5 border border-[#2A3039] bg-[#111315] p-3 text-[12px] leading-[1.45] text-[#E6E8EC]">
                  &ldquo;Mambo, mnapatikana Friday afternoon for teeth
                  whitening? Bei ni ngapi?&rdquo;
                  <span className="mt-1.5 block font-mono text-[10px] text-[#8E96A3]">
                    Incoming · WhatsApp Business
                  </span>
                </div>
              </article>

              {/* Beat 02 */}
              <article className="relative flex flex-col justify-between border border-[#272B33] bg-[#16191E] p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 items-center bg-[#0F3D3E] px-2.5 font-mono text-[11px] font-medium text-[#F7F6F2]">
                      02 · 9:02 PM
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[12px] text-[#D4B475]"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#F7F6F2]">
                    Bilingual AI qualifies
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A6AEB9]">
                    Your private AI employee replies in English or
                    Swahili using your real price list.
                  </p>
                </div>
                <div className="mt-5 border border-[#244D4F] bg-[#0F2728] p-3 text-[12px] leading-[1.45] text-[#E8F3F1]">
                  &ldquo;Karibu! Whitening ni KSh 18,000. Friday 2:30 PM &amp;
                  4:00 PM ziko open—nikuwekee gani?&rdquo;
                  <span className="mt-1.5 block font-mono text-[10px] text-[#8FB5B0]">
                    AI Employee · Private Server
                  </span>
                </div>
              </article>

              {/* Beat 03 */}
              <article className="relative flex flex-col justify-between border border-[#272B33] bg-[#16191E] p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 items-center bg-[#0F3D3E] px-2.5 font-mono text-[11px] font-medium text-[#F7F6F2]">
                      03 · 9:04 PM
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[12px] text-[#D4B475]"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#F7F6F2]">
                    Booking saved to your database
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A6AEB9]">
                    An automated workflow saves the confirmed slot to your database and schedules a
                    morning reminder.
                  </p>
                </div>
                <div className="mt-5 border border-[#2A3039] bg-[#111315] p-3 font-mono text-[11px] leading-[1.55] text-[#D8DCE3]">
                  <div className="flex justify-between text-[#D4B475]">
                    <span>BOOKING SLIP</span>
                    <span>#BK-904</span>
                  </div>
                  <div className="mt-1.5 border-t border-dashed border-[#2F3540] pt-1.5">
                    Service: Whitening (KSh 18,000)
                    <br />
                    Slot: Fri · 2:30 PM EAT
                    <br />
                    Status: <span className="text-[#8FB5B0]">CONFIRMED</span>
                  </div>
                </div>
              </article>

              {/* Beat 04 — Isolation Effect: Crisp Warm Ivory Executive Digest Card */}
              <article className="relative flex flex-col justify-between border-2 border-[#D4B475] bg-[#F7F6F2] p-5 text-[#111315]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex shrink-0 items-center whitespace-nowrap bg-[#111315] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#D4B475]">
                      04 · 7:00 PM
                    </span>
                    <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#7D5E26]">
                      Illustrative
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#111315]">
                    Daily Owner Digest
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-[#535862]">
                    One calm Gmail or WhatsApp briefing every evening—no chasing
                    staff for numbers.
                  </p>
                </div>
                <div className="mt-4 border border-[#DDD9CE] bg-white p-3 font-mono text-[11px] text-[#111315]">
                  <div className="flex justify-between border-b border-[#ECE9E0] pb-1.5 text-[10px] uppercase tracking-[0.08em] text-[#7D5E26]">
                    <span>Owner Briefing</span>
                    <span>7:00 PM EAT</span>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#535862]">New enquiries</span>
                      <span className="font-semibold">14</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#535862]">Confirmed bookings</span>
                      <span className="font-semibold text-[#0F3D3E]">6</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#535862]">Needs owner call</span>
                      <span className="font-semibold">1</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Subtle Directional Cue to Calculator / Audit */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#272B33] pt-6 sm:flex-row sm:items-center">
            <a
              href="#calculator"
              className="group inline-flex items-center gap-3 font-mono text-[12px] text-[#C5C9D0] transition-colors hover:text-[#F7F6F2]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#D4B475]/60 text-[#D4B475] transition-transform group-hover:translate-y-0.5"
              >
                ↓
              </span>
              <span>
                Estimate what unanswered evening messages cost your business in
                KSh
              </span>
            </a>
            <button
              type="button"
              onClick={() =>
                onSelectScope(
                  PACKAGE_SELECT_OPTIONS[1],
                  "I'd like to set up a 24/7 bilingual WhatsApp AI Employee, database booking capture, and the 7:00 PM EAT daily owner digest."
                )
              }
              className="inline-flex min-h-[46px] items-center justify-center bg-[#0F3D3E] px-6 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#165456]"
            >
              Build This For My Business →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
