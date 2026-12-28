import { SERVICE_PACKAGES } from "@/data/site";

interface PackagesSectionProps {
  onSelectScope: (packageLabel: string, prefillGoals: string) => void;
}

export function PackagesSection({ onSelectScope }: PackagesSectionProps) {
  return (
    <>
    {/* Legacy anchor: old #pricing links land on the unified packages section */}
    <span id="pricing" aria-hidden="true" className="block" />
    <section
      id="packages"
      className="border-t border-[#DDD9CE] bg-[#F7F6F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
              Websites that win clients.{" "}
              AI that keeps them.
            </h2>
          </div>
          <p className="max-w-[440px] text-[14.5px] leading-[1.6] text-[#535862]">
            Choose a website, an AI assistant for WhatsApp, or both with your
            daily operations automated.
          </p>
        </div>

        <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-[#DDD9CE] lg:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex min-w-0 flex-col border-r border-b border-[#DDD9CE] ${
                pkg.recommended
                  ? "border-t-2 border-t-[#A8874F] bg-white"
                  : "bg-[#FBFBF9]"
              }`}
            >
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#111315]">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-[17px] text-[#0F3D3E]">
                  {pkg.recommended ? `${pkg.subtitle} · Most popular` : pkg.subtitle}
                </p>

                <dl className="mt-6 divide-y divide-[#E3DFD4] border-y border-[#E3DFD4]">
                  <div className="flex items-baseline justify-between gap-3 py-3">
                    <dt className="font-mono text-[12px] text-[#535862] font-medium">
                      {pkg.setupLabel}
                    </dt>
                    <dd className="font-mono text-[14px] font-medium tracking-[-0.02em] whitespace-nowrap text-[#111315] sm:text-[15.5px]">
                      {pkg.setupPrice}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-3">
                    <dt className="font-mono text-[12px] text-[#535862] font-medium">
                      Care retainer
                    </dt>
                    <dd className="font-mono text-[14px] font-medium tracking-[-0.02em] whitespace-nowrap text-[#111315] sm:text-[15.5px]">
                      {pkg.retainerPrice}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {pkg.includes.map((item, i) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[13.5px] leading-[1.5] text-[#22262B]"
                    >
                      <span className="shrink-0 pt-[3px] font-mono text-[12px] text-[#6E6A5C]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {pkg.recommended && (
                  <p className="mt-6 border-l-2 border-[#A8874F] bg-[#F7F6F2] py-2.5 pl-4 pr-3 text-[16px] leading-[1.45] text-[#0F3D3E]">
                    Often less than the cost of one full-time front-desk shift —
                    and it works at 11 PM, on Sundays and on holidays.
                  </p>
                )}

                <p className="mt-6 border-t border-[#E3DFD4] pt-4 text-[13px] leading-[1.55] text-[#535862]">
                  <span className="font-mono text-[12px] text-[#0F3D3E] font-medium">
                    Best for —{" "}
                  </span>
                  {pkg.bestFor}
                </p>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <button
                  type="button"
                  onClick={() => onSelectScope(pkg.selectOption, pkg.goals)}
                  className={`inline-flex min-h-[46px] w-full items-center justify-center px-4 text-center text-[13.5px] font-medium leading-[1.3] transition-colors ${
                    pkg.recommended
                      ? "bg-[#0F3D3E] text-[#F7F6F2] hover:bg-[#0A2B2C]"
                      : "border border-[#111315] bg-transparent text-[#111315] hover:bg-[#111315] hover:text-[#F7F6F2]"
                  }`}
                >
                  {pkg.cta} <span aria-hidden="true" className="ml-2">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 grid grid-cols-1 border border-[#CFC9BA] md:grid-cols-2">
          <div className="border-b border-[#CFC9BA] p-6 sm:p-7 md:border-r md:border-b-0">
            <p className="font-mono text-[12px] text-[#A8874F] font-medium">
              A small number of clients
            </p>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#22262B]">
              We take on a small number of builds each month so every client
              works directly with the founder — no junior handoffs.
            </p>
          </div>
          <div className="bg-white p-6 sm:p-7">
            <p className="font-mono text-[12px] text-[#0F3D3E] font-medium">
              Start with a free audit
            </p>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#22262B]">
              Start with a free 5-minute site &amp; WhatsApp audit. Zero
              pressure, zero obligation.
            </p>
          </div>
        </div>

        <div className="reveal mt-8 flex flex-col justify-between gap-4 border-b border-[#DDD9CE] pb-6 sm:flex-row sm:items-center">
          <p className="max-w-[640px] text-[13.5px] leading-[1.6] text-[#535862]">
            Not sure which tier fits? Start with a free 5-minute review of your
            website and WhatsApp response flow — we&apos;ll show you exactly
            where enquiries are slipping through.
          </p>
          <AuditButton onSelectScope={onSelectScope} />
        </div>
      </div>
    </section>
    </>
  );
}

function AuditButton({ onSelectScope }: PackagesSectionProps) {
  return (
    <button
      type="button"
      onClick={() =>
        onSelectScope(
          "Free 5-Minute Site & WhatsApp Audit",
          "I'd like a free 5-minute audit of my website and WhatsApp response flow."
        )
      }
      className="inline-flex min-h-[46px] shrink-0 items-center justify-center bg-[#111315] px-5 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
    >
      Book a Free 5-Minute Site &amp; WhatsApp Audit →
    </button>
  );
}
