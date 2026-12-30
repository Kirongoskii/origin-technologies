"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { AgentSandbox } from "@/components/AgentSandbox";
import { PayGuardTeaser } from "@/components/PayGuardTeaser";
import { SERVICE_PACKAGES } from "@/data/site";
import {
  AGENT_PLAYBOOKS,
  AI_PILLARS,
  AUTOMATION_WORKFLOWS,
  ROLLOUT_STEPS,
  WORKFLOW_CATEGORIES,
  type PlaybookIndustryId,
  type WorkflowCategory,
} from "@/data/automations";

const ARCHITECTURE_FLOW = [
  {
    step: "01",
    layer: "A customer gets in touch",
    detail: "WhatsApp, Telegram, website or email",
  },
  {
    step: "02",
    layer: "Your assistant replies",
    detail: "English, Swahili or Sheng, with your prices",
  },
  {
    step: "03",
    layer: "Everything is saved",
    detail: "Bookings, orders and M-Pesa payments",
  },
  {
    step: "04",
    layer: "You stay in control",
    detail: "Urgent handovers and a 7:00 PM summary",
  },
];

export function AutomationsPage() {
  const [activeIndustry, setActiveIndustry] =
    useState<PlaybookIndustryId>("clinics");
  const [activeCategory, setActiveCategory] = useState<WorkflowCategory>("All");

  const currentPlaybook =
    AGENT_PLAYBOOKS.find((p) => p.id === activeIndustry) ?? AGENT_PLAYBOOKS[0];

  const visibleWorkflows =
    activeCategory === "All"
      ? AUTOMATION_WORKFLOWS
      : AUTOMATION_WORKFLOWS.filter((wf) => wf.category === activeCategory);

  const automationPackages = SERVICE_PACKAGES.filter(
    (pkg) => pkg.id === "ai-lead-engine" || pkg.id === "full-operations"
  );

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#020203] text-white">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <section className="mx-auto max-w-[1240px] px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20 art-section art-lily">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="anim-mask-1 text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-[46px] lg:text-[50px] xl:text-[58px]">
                Close for the day. Keep taking bookings.
              </h1>

              <p className="anim-mask-2 mt-5 max-w-[560px] text-[16px] leading-[1.6] text-white sm:text-[17px]">
                When customers message after hours, your AI assistant answers on WhatsApp and saves their enquiry before they try another business.
              </p>

              <div className="anim-mask-3 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/?package=audit#brief"
                  data-audit-cta
                  className="inline-flex min-h-[50px] items-center justify-center bg-white px-6 text-[15px] font-semibold text-[#050506] transition-all hover:bg-white/90 active:scale-[0.98] rounded-full"
                >
                  Get my free 5-minute audit
                </Link>
                <a
                  href="#ai-sandbox"
                  className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white/30"
                >
                  Try the assistant
                </a>
              </div>
            </div>

            <div className="anim-mask-3 lg:col-span-5">
              <div className="glass-panel p-6 sm:p-7">
                <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-white">How it works</h2>
                <ol className="mt-4 divide-y divide-white/[0.12]">
                  {ARCHITECTURE_FLOW.map((item) => (
                    <li key={item.step} className="flex items-start gap-4 py-3.5">
                      <span className="mt-0.5 text-[13px] font-semibold text-white/80">{Number(item.step)}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-semibold leading-[1.35] text-white">{item.layer}</p>
                        <p className="mt-1 text-[14px] leading-[1.5] text-white/55">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <a href="#workflows" className="mt-3 inline-block text-[14px] font-medium text-white/80 hover:underline">
                  See what you can stop doing by hand
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 01 — MANAGED AI AGENTS (MATTE OBSIDIAN) */}
        <section
          id="ai-agents"
          className="border-b border-white/[0.12] bg-[#0A0A0C] py-14 text-white sm:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
              <div>
                <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
                  Stop answering the same questions all day.
                </h2>
              </div>
            </div>

            {/* 4 Pillars Grid */}
            <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-white/[0.12] md:grid-cols-2">
              {AI_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-r border-b border-white/[0.12] bg-[#0A0A0C] p-6 sm:p-8"
                >
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-white/85">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Industry-Tuned Playbook Switcher */}
            <div className="reveal mt-14">
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-5 md:flex-row md:items-end">
                <div>
                  <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]">
                    By industry
                  </h3>
                </div>
                </div>

              {/* Tabs */}
              <div
                className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5"
                role="tablist"
                aria-label="Choose an industry"
              >
                {AGENT_PLAYBOOKS.map((pb) => {
                  const active = pb.id === currentPlaybook.id;
                  return (
                    <button
                      key={pb.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndustry(pb.id)}
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-3.5 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                        active
                          ? "border-white bg-white text-[#050506]"
                          : "border-white/[0.14] bg-transparent text-white/75 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {pb.industry}
                    </button>
                  );
                })}
              </div>

              {/* Active Playbook Editorial Panel */}
              <div
                role="tabpanel"
                className="glass-panel mt-6 grid grid-cols-1 overflow-hidden lg:grid-cols-12"
              >
                {/* Left: Real Conversation Transcript */}
                <div className="flex flex-col justify-between border-b border-white/[0.12] p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.12] pb-4">
                      <span className="font-mono text-[12px] text-white/80 font-medium">
                        Example conversation
                      </span>
                      <span className="font-mono text-[12px] text-white/50">
                        {currentPlaybook.channels}
                      </span>
                    </div>

                    <p className="mt-4 text-[17px] font-medium leading-[1.35] text-white">
                      {currentPlaybook.headline}
                    </p>

                    <div className="mt-6 space-y-4">
                      {/* Customer Message */}
                      <div className="border border-white/[0.12] bg-[#0A0A0C] p-4">
                        <p className="font-mono text-[12px] text-white/50 font-medium">
                          Customer
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.6] text-white">
                          &ldquo;{currentPlaybook.customerMessage}&rdquo;
                        </p>
                      </div>

                      {/* AI Employee Reply */}
                      <div className="border border-white/[0.12] bg-white/[0.05] p-4">
                        <p className="font-mono text-[12px] text-white/80 font-medium">
                          Your assistant
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-white">
                          &ldquo;{currentPlaybook.agentReply}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 7:00 PM EAT Owner Digest Preview */}
                  <div className="mt-6 border border-white/[0.12] bg-[#0A0A0C] px-4 py-3">
                    <p className="font-mono text-[12px] text-white/80 font-medium">
                      In your 7:00 PM summary
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-white/85">
                      {currentPlaybook.digestEntry}
                    </p>
                  </div>
                </div>

                {/* Right: Automated System Actions & Governance */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[12px] text-white/85 font-medium">
                      What happens next
                    </p>
                    <ul className="mt-4 space-y-3 border-b border-white/[0.12] pb-6">
                      {currentPlaybook.systemActions.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-3 text-[13.5px] leading-[1.55] text-white/85"
                        >

                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <p className="font-mono text-[12px] text-white/85 font-medium">
                        When your team steps in
                      </p>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-white/85">
                        {currentPlaybook.handoffRule}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/[0.12] pt-5">
                    <p className="font-mono text-[12px] text-white/50 font-medium">
                      Live demo
                    </p>
                    <a
                      href={currentPlaybook.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[44px] w-full items-center justify-between border border-white/[0.12] bg-[#0A0A0C] px-4 text-[13px] font-medium text-white transition-colors hover:border-white/[0.12] hover:text-white/80 rounded-full"
                    >
                      <span>Open {currentPlaybook.demoName}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LIVE DEMO — INTERACTIVE AI EMPLOYEE SANDBOX */}
        <AgentSandbox />

        {/* CHAPTER 02 — BUSINESS WORKFLOWS (WARM PAPER) */}
        <section
          id="workflows"
          className="border-b border-white/[0.12] bg-[#020203] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
              <div>
                <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
                  Stop copying orders by hand.
                </h2>
              </div>
              <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-white/55">
                Move enquiries, orders and payments between your website, WhatsApp, Google Sheets and Gmail automatically.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              className="reveal mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter business workflows by category"
            >
              {WORKFLOW_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 text-[13px] font-medium transition-colors ${
                      active
                        ? "border-white bg-white text-[#050506]"
                        : "border-white/[0.14] bg-transparent text-white/70 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Workflow Cards with Visual 4-Stage Pipeline Diagrams */}
            <div className="reveal mt-8 space-y-6">
              {visibleWorkflows.map((wf) => (
                <article
                  key={wf.id}
                  className="glass-panel overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left description */}
                    <div className="flex flex-col justify-center border-b border-white/[0.12] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">

                      <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                        {wf.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.65] text-white/70">
                        {wf.description}
                      </p>
                    </div>

                    {/* Right: Visual Pipeline Diagram + Outcomes */}
                    <div className="flex flex-col justify-between bg-white/[0.05] p-6 sm:p-8 lg:col-span-7">
                      <div>
                        {/* 4-Stage Diagram */}
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                          {wf.stages.map((stage, sIdx) => (
                            <div
                              key={stage.step}
                              className="relative flex flex-col justify-between border border-white/[0.12] bg-white/[0.05] p-3.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[12px] text-white/80 font-medium">
                                  {stage.role}
                                </span>
                                {sIdx < wf.stages.length - 1 && (
                                  <span
                                    aria-hidden="true"
                                    className="flow-arrow font-mono text-[12px] text-white/80"
                                  >
                                    →
                                  </span>
                                )}
                              </div>
                              <p className="mt-2 text-[13px] font-semibold leading-[1.35] text-white">
                                {stage.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.12] pt-5 sm:grid-cols-12 sm:items-end">
                        <ul className="space-y-2 sm:col-span-12">
                          {wf.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-white"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-white"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>

                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 03 — ROLLOUT TIMELINE & KSH PACKAGES */}
        {/* ORIGIN PAYGUARD TEASER */}
        <PayGuardTeaser />

        <section
          id="rollout"
          className="border-b border-white/[0.12] bg-[#020203] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
                  Running in 48 hours to 14 days.
                </h2>
              </div>
              <p className="max-w-[400px] text-[14px] leading-[1.6] text-white/55">
                Your team keeps the tools it knows. We connect them and launch within 48 hours to 14 days.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {ROLLOUT_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="border-t border-white/[0.12] pt-5"
                >
                  <div className="flex items-center justify-between font-mono text-[12.5px] text-white/55">
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-white">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AUTOMATION KSH PACKAGES TIE-IN */}
        <section className="bg-[#020203] py-14 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
              <div>
                <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
                  What would fewer missed enquiries be worth?
                </h2>
              </div>
              <p className="max-w-[420px] text-[14px] leading-[1.6] text-white/55">
                Websites from{" "}
                <Link
                  href="/#packages"
                  className="font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
                >
                  Starter Website
                </Link>
                : KSh 20,000 setup + KSh 3,000/month.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-white/[0.12] lg:grid-cols-2">
              {automationPackages.map((pkg) => {
                const queryKey =
                  pkg.id === "ai-lead-engine"
                    ? "ai-engine"
                    : "full-operations";
                return (
                  <article
                    key={pkg.id}
                    className={`flex min-w-0 flex-col border-r border-b border-white/[0.12] ${
                      pkg.recommended
                        ? "border-t-2 border-t-white/60 bg-white/[0.08]"
                        : "bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex flex-1 flex-col p-6 sm:p-8">


                      <h3 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
                        {pkg.name}
                      </h3>
                      <p className="mt-1 text-[17px] text-white/80">
                        {pkg.recommended
                          ? `${pkg.subtitle} · Most popular`
                          : pkg.subtitle}
                      </p>

                      <p className="mt-3 text-[13.5px] leading-[1.5] text-white/85">
                        {pkg.id === "ai-lead-engine"
                          ? "For businesses losing customers to slow replies: answer, take bookings and follow up automatically."
                          : "For busy businesses with several moving parts: connect your website, customer enquiries and payments."}
                      </p>
                      <dl className="mt-4 divide-y divide-white/[0.12] border-y border-white/[0.12]">
                        <div className="flex items-baseline justify-between gap-3 py-3">
                          <dt className="font-mono text-[12px] text-white/55 font-medium">
                            {pkg.setupLabel}
                          </dt>
                          <dd className="whitespace-nowrap font-mono text-[14.5px] font-medium tracking-[-0.02em] text-white sm:text-[15.5px]">
                            {pkg.setupPrice}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3 py-3">
                          <dt className="font-mono text-[12px] text-white/55 font-medium">
                            Monthly
                          </dt>
                          <dd className="whitespace-nowrap font-mono text-[14.5px] font-medium tracking-[-0.02em] text-white sm:text-[15.5px]">
                            {pkg.retainerPrice}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-6 space-y-2.5">
                        {pkg.includes.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-[13.5px] leading-[1.55] text-white"
                          >
                            <span aria-hidden="true" className="shrink-0 text-white/55">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 border-t border-white/[0.12] pt-4 text-[13px] leading-[1.55] text-white/55">
                        <span className="font-mono text-[12px] text-white/80 font-medium">
                          For: {" "}
                        </span>
                        {pkg.bestFor}
                      </p>
                      <p className="mt-2 text-[12px] leading-[1.5] text-white/60">
                        50% deposit · 50% on launch after testing · M-Pesa or bank transfer<br />
                        Monthly fee includes AI usage
                      </p>
                    </div>

                    <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                      <Link
                        href={`/?package=${queryKey}#brief`}
                        className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-4 text-center text-[13.5px] font-medium leading-[1.3] transition-colors ${
                          pkg.recommended
                            ? "bg-white text-[#050506] hover:bg-white"
                            : "border border-white/[0.12] bg-transparent text-white hover:bg-[#0A0A0C] hover:text-white"
                        }`}
                      >
                        {pkg.cta} <span aria-hidden="true" className="ml-2">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-3 text-[12px] leading-[1.5] text-white/55">
              Third-party costs, including domains, hosting, messaging or AI usage, are charged separately only where stated in your proposal.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
