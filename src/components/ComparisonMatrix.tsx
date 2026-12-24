const ROWS = [
  {
    criterion: "Proof before payment",
    freelancer: "Links or mockups, if any",
    agency: "Pitch decks and slide mockups",
    origin: "8 live working industry systems you can click today",
  },
  {
    criterion: "Replies & after-hours leads",
    freelancer: "Usually the website only",
    agency: "Often billed as an extra",
    origin: "24/7 AI employee + automated follow-ups built in",
  },
  {
    criterion: "Pricing transparency",
    freelancer: "\u201CDM for price\u201D",
    agency: "Opaque retainers",
    origin: "Published KSh setup and retainer ranges",
  },
  {
    criterion: "Timeline to go live",
    freelancer: "Unpredictable",
    agency: "Often 6\u201312 weeks",
    origin: "Typically 7\u201314 days",
  },
  {
    criterion: "Who you work with",
    freelancer: "Depends on their availability",
    agency: "Account managers between you and the builders",
    origin: "Directly with the founder who builds it",
  },
];

export function ComparisonMatrix() {
  return (
    <section
      id="compare"
      aria-labelledby="compare-title"
      className="border-t border-[#DDD9CE] bg-[#F7F6F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 gap-6 border-b border-[#DDD9CE] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
              04 / Compare Your Options
            </p>
            <h2
              id="compare-title"
              className="mt-3 text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#111315] sm:text-[46px]"
            >
              Why Nairobi owners{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                choose Origin.
              </span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[14.5px] leading-[1.6] text-[#535862] lg:col-span-4">
            Five questions owners usually ask before hiring anyone to build
            their website or automations — answered side by side.
          </p>
        </div>

        {/* Desktop editorial table */}
        <div className="reveal mt-10 hidden md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">
              Comparison of a typical freelancer, a large agency, and Origin Technologies
            </caption>
            <colgroup>
              <col className="w-[24%]" />
              <col className="w-[23%]" />
              <col className="w-[23%]" />
              <col className="w-[30%]" />
            </colgroup>
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="border-b border-[#111315] pb-4 pr-4 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-[#535862]">
                  What you&apos;re weighing
                </th>
                <th scope="col" className="border-b border-[#111315] px-5 pb-4 text-[17px] font-medium tracking-[-0.01em] text-[#4A505A]">
                  Typical freelancer
                </th>
                <th scope="col" className="border-b border-[#111315] px-5 pb-4 text-[17px] font-medium tracking-[-0.01em] text-[#4A505A]">
                  Large agency
                </th>
                <th scope="col" className="border-t-2 border-t-[#C9A96E] bg-[#0F3D3E] px-6 pt-5 pb-4 text-[#F7F6F2]">
                  <span className="block font-mono text-[10.5px] font-normal uppercase tracking-[0.14em] text-[#C9A96E]">
                    Nairobi studio
                  </span>
                  <span className="mt-1 block font-serif text-[26px] font-normal italic leading-none">
                    Origin Technologies
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.criterion} className="group align-top">
                  <th scope="row" className="border-b border-[#DDD9CE] py-5 pr-4">
                    <span className="mr-3 font-mono text-[11px] text-[#6E6A5C]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#111315]">
                      {row.criterion}
                    </span>
                  </th>
                  <td className="border-b border-[#DDD9CE] px-5 py-5 text-[14px] leading-[1.55] text-[#535862]">
                    {row.freelancer}
                  </td>
                  <td className="border-b border-[#DDD9CE] px-5 py-5 text-[14px] leading-[1.55] text-[#535862]">
                    {row.agency}
                  </td>
                  <td className={`bg-[#0F3D3E] px-6 py-5 text-[14.5px] font-medium leading-[1.55] text-[#F7F6F2] ${i === ROWS.length - 1 ? "" : "border-b border-[#1E5354]"}`}>
                    <span className="flex gap-3">
                      <span aria-hidden="true" className="mt-[9px] h-[1px] w-4 shrink-0 bg-[#C9A96E]" />
                      <span>{row.origin}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="reveal mt-8 space-y-4 md:hidden">
          {ROWS.map((row, i) => (
            <article key={row.criterion} className="border border-[#DDD9CE] bg-white">
              <h3 className="flex items-baseline gap-3 border-b border-[#DDD9CE] px-4 py-3.5 text-[15.5px] font-semibold tracking-[-0.01em] text-[#111315]">
                <span className="font-mono text-[11px] font-normal text-[#6E6A5C]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {row.criterion}
              </h3>
              <dl>
                <div className="flex gap-3 px-4 py-2.5">
                  <dt className="w-[92px] shrink-0 pt-[2px] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#6E6A5C]">
                    Freelancer
                  </dt>
                  <dd className="text-[13.5px] leading-[1.5] text-[#535862]">{row.freelancer}</dd>
                </div>
                <div className="flex gap-3 border-t border-[#ECE9E0] px-4 py-2.5">
                  <dt className="w-[92px] shrink-0 pt-[2px] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#6E6A5C]">
                    Large agency
                  </dt>
                  <dd className="text-[13.5px] leading-[1.5] text-[#535862]">{row.agency}</dd>
                </div>
                <div className="flex gap-3 border-t-2 border-t-[#C9A96E] bg-[#0F3D3E] px-4 py-3">
                  <dt className="w-[92px] shrink-0 pt-[2px] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C9A96E]">
                    Origin
                  </dt>
                  <dd className="text-[13.5px] font-medium leading-[1.5] text-[#F7F6F2]">{row.origin}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-5 text-[12px] leading-[1.6] text-[#6E6A5C]">
          Freelancer and agency columns describe common market patterns, not any specific provider.
        </p>
      </div>
    </section>
  );
}
