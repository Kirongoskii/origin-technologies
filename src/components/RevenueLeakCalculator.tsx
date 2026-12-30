"use client";

import { useId, useState } from "react";

interface RevenueLeakCalculatorProps {
  onSelectScope: (packageLabel: string, prefillGoals: string) => void;
}

const RETAINER_LOW = 25000;
const RETAINER_HIGH = 45000;
const AI_ENGINE_OPTION = "24/7 AI Lead & Booking Engine (Setup KSh 45,000 – 90,000)";

const ksh = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });
const fmt = (n: number) => `KSh ${ksh.format(Math.round(n))}`;

interface LeakFieldProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (v: number) => void;
}

function LeakField({
  label,
  hint,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  onChange,
}: LeakFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const pct = ((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100;

  const parse = (raw: string) => {
    const n = Number(raw.replace(/[^\d.]/g, ""));
    if (raw.trim() === "" || Number.isNaN(n)) return null;
    return Math.min(Math.max(n, 0), max * 10);
  };

  return (
    <div className="border-t border-white/[0.12] py-5">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <label
            htmlFor={`${id}-num`}
            className="block text-[14.5px] font-medium leading-[1.35] text-white"
          >
            {label}
          </label>
          <p id={`${id}-hint`} className="mt-0.5 text-[12px] leading-[1.45] text-white/55">
            {hint}
          </p>
        </div>
        <div className="flex h-11 shrink-0 items-center rounded-full border border-white/[0.12] bg-white/[0.05] px-4 focus-within:border-white/[0.12]">
          {prefix && (
            <span aria-hidden="true" className="mr-1.5 font-mono text-[12px] text-white/55">
              {prefix}
            </span>
          )}
          <input
            id={`${id}-num`}
            type="text"
            inputMode="decimal"
            aria-describedby={`${id}-hint`}
            value={draft ?? ksh.format(value)}
            onFocus={(e) => {
              setDraft(String(value));
              requestAnimationFrame(() => e.target.select());
            }}
            onChange={(e) => {
              setDraft(e.target.value);
              const n = parse(e.target.value);
              if (n !== null) onChange(n);
            }}
            onBlur={() => setDraft(null)}
            className="w-[84px] bg-transparent text-right font-mono text-[16px] font-medium tracking-[-0.01em] text-white outline-none"
          />
          {suffix && (
            <span aria-hidden="true" className="ml-1 font-mono text-[13px] text-white/55">
              {suffix}
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} (slider)`}
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        style={{ ["--pct" as string]: `${pct}%` }}
        className="leak-range mt-4 w-full"
      />
      <div className="mt-1.5 flex justify-between font-mono text-[12px] text-white/55">
        <span>
          {prefix ? `${prefix} ` : ""}
          {ksh.format(min)}
          {suffix ?? ""}
        </span>
        <span>
          {prefix ? `${prefix} ` : ""}
          {ksh.format(max)}
          {suffix ?? ""}
        </span>
      </div>
    </div>
  );
}

export function RevenueLeakCalculator({ onSelectScope }: RevenueLeakCalculatorProps) {
  const [inquiries, setInquiries] = useState(120);
  const [value, setValue] = useState(4500);
  const [cold, setCold] = useState(15);

  const lost = (inquiries * cold) / 100;
  const monthly = lost * value;
  const annual = monthly * 12;
  const coverLow = value > 0 ? Math.ceil(RETAINER_LOW / value) : 0;
  const coverHigh = value > 0 ? Math.ceil(RETAINER_HIGH / value) : 0;
  const lostShare = lost > 0 ? Math.min(100, (coverHigh / lost) * 100) : 0;

  const lostLabel = lost < 10 && lost % 1 !== 0 ? lost.toFixed(1) : ksh.format(Math.round(lost));

  const goals = `I used the Revenue Leak Calculator: about ${ksh.format(inquiries)} enquiries/month, average client value ${fmt(value)}, roughly ${cold}% going cold. Estimated ${lostLabel} enquiries lost and ${fmt(monthly)} left on the table per month. I'd like a free 5-minute audit and to discuss the 24/7 AI Lead & Booking Engine.`;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="border-t border-white/[0.12] bg-[#020203] py-14 sm:py-20 art-section art-light"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 gap-6 border-b border-white/[0.12] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="calculator-title"
              className="text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px]"
            >
              What are missed enquiries{" "}
              costing you each month?
            </h2>
          </div>
          <p className="max-w-[400px] text-[14.5px] leading-[1.6] text-white/55 lg:col-span-4">
            Put in your own numbers. Nothing is sent or stored — the estimate
            updates live in your browser.
          </p>
        </div>

        <div className="reveal glass-panel mt-10 grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          {/* Inputs */}
          <div className="bg-white/[0.05] p-6 sm:p-9 lg:col-span-5 lg:border-r lg:border-white/[0.12]">
            <div className="flex items-baseline justify-between pb-1">
              <p className="font-mono text-[12px] text-white/80 font-medium">
                Your numbers
              </p>
              <p className="font-mono text-[12px] text-white/55 font-medium">
                Drag or type
              </p>
            </div>
            <LeakField
              label="Monthly enquiries"
              hint="WhatsApp, Instagram, calls and website combined"
              value={inquiries}
              min={10}
              max={1000}
              step={5}
              onChange={setInquiries}
            />
            <LeakField
              label="Average client or booking value"
              hint="What one new client is typically worth to you"
              value={value}
              min={500}
              max={100000}
              step={250}
              prefix="KSh"
              onChange={setValue}
            />
            <LeakField
              label="Share that go cold"
              hint="Slow replies, after-hours messages, missed follow-ups"
              value={cold}
              min={0}
              max={60}
              step={1}
              suffix="%"
              onChange={setCold}
            />
            <p className="border-t border-white/[0.12] pt-4 font-mono text-[12.5px] leading-[1.6] text-white/55">
              {ksh.format(inquiries)} enquiries × {cold}% cold × {fmt(value)}
            </p>
          </div>

          {/* Outputs */}
          <div
            aria-live="polite"
            className="relative flex flex-col bg-[#0A0A0C] p-6 text-white sm:p-9 lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/[0.12] pb-4">
              <p className="font-mono text-[12px] text-white/80 font-medium">
                Estimated leak
              </p>
              <p className="font-mono text-[12px] text-white/85 font-medium">
                Estimate based on your inputs — not a guaranteed result
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-7">
                <p className="text-[13px] text-white/85">
                  Revenue left on the table / month
                </p>
                <p
                  data-testid="leak-monthly"
                  className="mt-2 font-serif text-[52px] leading-[0.95] tracking-[-0.02em] text-white sm:text-[76px]"
                >
                  <span className="mr-2 align-top font-sans text-[16px] font-medium tracking-[0.02em] text-white/80 sm:text-[20px]">
                    KSh
                  </span>
                  {ksh.format(Math.round(monthly))}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-t border-white/[0.12] pt-5 sm:col-span-5 sm:grid-cols-1 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <div>
                  <dt className="text-[12px] leading-[1.4] text-white/85">
                    Enquiries lost / month
                  </dt>
                  <dd
                    data-testid="leak-lost"
                    className="mt-1 font-mono text-[24px] font-medium tracking-[-0.02em] text-white"
                  >
                    {lostLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] leading-[1.4] text-white/85">
                    Annualised leak
                  </dt>
                  <dd
                    data-testid="leak-annual"
                    className="mt-1 whitespace-nowrap font-mono text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[22px]"
                  >
                    {fmt(annual)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Perspective anchor */}
            <div className="mt-8 border-t border-white/[0.12] pt-6">
              <p className="font-mono text-[12px] text-white/80 font-medium">
                In perspective · 24/7 AI Lead &amp; Booking Engine
              </p>
              {value > 0 && coverHigh > 0 ? (
                <p className="mt-3 max-w-[620px] text-[15px] leading-[1.6] text-white/85 sm:text-[16px]">
                  The retainer is{" "}
                  <span className="font-mono text-white">
                    KSh 25,000 – 45,000 / mo
                  </span>
                  . At your average value, recovering about{" "}
                  <span data-testid="leak-cover" className="text-[22px] text-white/80">
                    {coverLow === coverHigh ? coverLow : `${coverLow}–${coverHigh}`}
                  </span>{" "}
                  {coverHigh === 1 ? "booking" : "bookings"} a month would cover it.
                  {lost > 0 && (
                    <>
                      {" "}
                      Your estimate puts about{" "}
                      <span className="font-mono text-white">{lostLabel}</span>{" "}
                      enquiries going cold each month.
                    </>
                  )}
                </p>
              ) : (
                <p className="mt-3 text-[15px] leading-[1.6] text-white/85">
                  Enter an average client value above to see how many recovered
                  bookings would cover the KSh 25,000 – 45,000 / mo retainer.
                </p>
              )}
              {lost > 0 && value > 0 && (
                <div className="mt-5" aria-hidden="true">
                  <div className="relative h-[6px] w-full bg-white/20">
                    <div
                      className="absolute inset-y-0 left-0 bg-white transition-[width] duration-500 ease-out"
                      style={{ width: `${lostShare}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[12px] text-white/85">
                    <span>Needed to cover retainer (upper end)</span>
                    <span>Estimated cold enquiries</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                data-testid="leak-cta"
                onClick={() => onSelectScope(AI_ENGINE_OPTION, goals)}
                className="group inline-flex min-h-[52px] w-full items-center justify-center bg-white px-6 text-center text-[14px] font-semibold text-[#050506] transition-colors hover:bg-white/90 sm:w-auto sm:self-start rounded-full"
              >
                Stop the leak — request a free 5-min audit
                <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <span className="text-[12.5px] text-white/85">
                Pre-selects the 24/7 AI Lead &amp; Booking Engine.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
