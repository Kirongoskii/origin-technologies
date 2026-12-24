"use client";

import { FLAGSHIP_DEMOS, PACKAGE_SELECT_OPTIONS } from "@/data/site";

interface IndustryFastTrackProps {
  onSelectScope: (packageLabel: string, goalsText: string) => void;
}

const SHORT_SECTORS: Record<string, { label: string; hook: string }> = {
  "sora-sanctuary": {
    label: "Salon & Spa",
    hook: "Ritual menu + online bookings",
  },
  "lavington-clinic": {
    label: "Private Clinic",
    hook: "KSh pricing + patient slots",
  },
  "karura-table": {
    label: "Restaurant & Cafe",
    hook: "Tables + M-Pesa takeaway",
  },
  "kibo-residences": {
    label: "Real Estate",
    hook: "Listings + viewing scheduler",
  },
  "mara-rift": {
    label: "Safari & Travel",
    hook: "3D map + itinerary quotes",
  },
  "kora-studio": {
    label: "E-Commerce",
    hook: "Bag + courier + order tracker",
  },
  "meadowlay-farm": {
    label: "Farm & Agribusiness",
    hook: "Direct orders + delivery zones",
  },
  "meridian-east-africa": {
    label: "Corporate SME",
    hook: "Scope estimator + client portal",
  },
};

const DISPLAY_ORDER = [
  "sora-sanctuary",
  "lavington-clinic",
  "karura-table",
  "kibo-residences",
  "mara-rift",
  "kora-studio",
  "meadowlay-farm",
  "meridian-east-africa",
];

export function IndustryFastTrack({ onSelectScope }: IndustryFastTrackProps) {
  const orderedDemos = DISPLAY_ORDER.map((id) =>
    FLAGSHIP_DEMOS.find((d) => d.id === id)
  ).filter((d): d is (typeof FLAGSHIP_DEMOS)[number] => Boolean(d));

  const jumpToDemo = (demoId: string) => {
    window.dispatchEvent(
      new CustomEvent("origin:select-demo", { detail: { demoId } })
    );
    window.setTimeout(() => {
      const target = document.getElementById(`demo-${demoId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        document
          .getElementById("live-demos")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-b border-[#DDD9CE] bg-[#F7F6F2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DDD9CE] pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-6 bg-[#8A6A2F]"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D5E26]">
                Pick Your Industry · 8 Live Reference Builds
              </p>
            </div>
            <h2
              id="industries-heading"
              className="mt-2.5 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#111315] sm:text-[34px]"
            >
              See what your sector looks like{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                before you spend a shilling.
              </span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[13.5px] leading-[1.6] text-[#535862]">
            Tap your industry to jump straight to its live Vercel demo—or
            request a tailored 5-minute audit for your business.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {orderedDemos.map((demo, idx) => {
            const meta = SHORT_SECTORS[demo.id] ?? {
              label: demo.sector,
              hook: demo.tagline,
            };

            return (
              <div
                key={demo.id}
                className="group relative flex min-w-0 flex-col border border-[#DDD9CE] bg-white transition-all duration-300 hover:border-[#0F3D3E] hover:shadow-[0_12px_28px_-18px_rgba(15,61,62,0.35)]"
              >
                {/* Brass hairline accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-[2px] origin-left scale-x-0 bg-[#B08D57] transition-transform duration-300 group-hover:scale-x-100"
                />

                <button
                  type="button"
                  onClick={() => jumpToDemo(demo.id)}
                  className="flex flex-1 flex-col text-left focus-visible:z-10"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#ECE9E0] bg-[#111315]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={demo.image}
                      alt={demo.imageAlt}
                      width={640}
                      height={400}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2 left-2 bg-[#111315]/88 px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#F7F6F2]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                    <div>
                      <p className="text-[14.5px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#111315] sm:text-[15.5px]">
                        {meta.label}
                      </p>
                      <p className="mt-1 text-[12px] leading-[1.45] text-[#535862]">
                        {meta.hook}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-2 border-t border-[#ECE9E0] bg-[#FAF9F5] px-3.5 py-2 sm:px-4">
                  <button
                    type="button"
                    onClick={() => jumpToDemo(demo.id)}
                    className="inline-flex min-h-[32px] items-center gap-1 font-mono text-[11px] font-medium text-[#0F3D3E] transition-colors hover:text-[#111315]"
                  >
                    <span>See demo</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      ↓
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectScope(
                        PACKAGE_SELECT_OPTIONS[3],
                        `I run a ${meta.label} business and would like a free 5-minute audit based on the ${demo.name} reference build.`
                      )
                    }
                    className="inline-flex min-h-[32px] items-center font-mono text-[11px] text-[#535862] underline decoration-[#B08D57]/60 underline-offset-4 transition-colors hover:text-[#111315]"
                  >
                    Audit this
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
