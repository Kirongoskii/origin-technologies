import { FLAGSHIP_DEMOS } from "@/data/site";

export function FlagshipDemos() {
  return (
    <div id="live-demos" className="mt-16 border-t border-[#272B33] pt-12 sm:mt-24 sm:pt-16">
      {/* Sub-header */}
      <div className="reveal flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA3AE]">
            02 / Selected Work
            <span className="whitespace-nowrap"> — New Flagship Live Demos</span>
          </p>
          <h3 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[38px]">
            Karura Table
            <br />
            <span className="font-serif font-normal italic text-[#C5C9D0]">
              &amp; Meridian East Africa
            </span>
          </h3>
        </div>
        <p className="max-w-[440px] text-[14.5px] leading-[1.6] text-[#A6AEB9]">
          Two industry flagships ready to adapt for your business: a Nairobi
          restaurant &amp; cafe platform and a Kenyan corporate advisory firm,
          each with interactive 3D, a trained AI assistant, Supabase data, and
          a live operations dashboard.
        </p>
      </div>

      {/* Editorial two-up grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
        {FLAGSHIP_DEMOS.map((demo) => (
          <article
            key={demo.id}
            className="reveal flex min-w-0 flex-col border border-[#2B303A] bg-[#0E1013]"
          >
            {/* Framed live preview */}
            <a
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${demo.name} live demo`}
              className="group block"
            >
              <div className="flex items-center justify-between border-b border-[#23272F] px-4 py-2.5">
                <span className="truncate font-mono text-[11px] text-[#8E96A3]">
                  {demo.displayUrl}
                </span>
                <span className="shrink-0 pl-2 font-mono text-[11px] text-[#7D8592]">
                  LIVE · VERCEL
                </span>
              </div>
              <div className="relative aspect-video w-full overflow-hidden bg-[#090B0E]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={demo.image}
                  alt={demo.imageAlt}
                  width={1600}
                  height={844}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
            </a>

            {/* Card body */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E96A3]">
                <span className="truncate">{demo.sector}</span>
                <span className="shrink-0 text-[#6B7380]">{demo.index}</span>
              </div>

              <h4 className="mt-3 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F7F6F2] sm:text-[26px]">
                {demo.name}
              </h4>
              <p className="mt-1 font-serif text-[17px] italic text-[#C5C9D0] sm:text-[18px]">
                {demo.tagline}
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#A6AEB9]">
                {demo.description}
              </p>

              <ul className="mt-5 divide-y divide-[#23272F] border-y border-[#23272F]">
                {demo.highlights.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 py-2.5 text-[13.5px] leading-[1.5] text-[#D8DCE3]"
                  >
                    <span className="shrink-0 pt-[2px] font-mono text-[10.5px] text-[#6B7380]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                <a
                  href={demo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F7F6F2] px-5 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-white"
                >
                  Open Live Demo <span aria-hidden="true">↗</span>
                </a>
                {demo.opsLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#3A404B] px-4 text-[13.5px] font-medium text-[#D8DCE3] transition-colors hover:border-[#F7F6F2] hover:text-white"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
