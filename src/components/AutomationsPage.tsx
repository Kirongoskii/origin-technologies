"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { AgentSandbox } from "@/components/AgentSandbox";
import { PayGuardTeaser } from "@/components/PayGuardTeaser";
import { CONTACT, SERVICE_PACKAGES } from "@/data/site";
import {
  AGENT_PLAYBOOKS,
  AI_PILLARS,
  AUTOMATION_MARQUEE_ITEMS,
  AUTOMATION_WORKFLOWS,
  ROLLOUT_STEPS,
  WORKFLOW_CATEGORIES,
  type PlaybookIndustryId,
  type WorkflowCategory,
} from "@/data/automations";

const ARCHITECTURE_FLOW = [
  {
    step: "01",
    layer: "INBOUND CHANNELS",
    detail: "WhatsApp Business · Telegram · Website Form · Email",
  },
  {
    step: "02",
    layer: "HERMES AI EMPLOYEE",
    detail: "Isolated Docker · EN / SW / Sheng · Live Price & Slot Rules",
  },
  {
    step: "03",
    layer: "N8N + SUPABASE",
    detail: "Lead Deduplication · Booking Sync · M-Pesa & Order Ledgers",
  },
  {
    step: "04",
    layer: "OWNER CONTROL",
    detail: "7:00 PM EAT Daily Digest · Instant Human Escalation",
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
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111315]">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* HERO — Editorial Capability Statement */}
        <section className="mx-auto max-w-[1240px] px-5 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
            <span>Nairobi, Kenya · Business Automations</span>
            <span>Workflows · Managed AI Employees · n8n</span>
          </div>
          <div className="anim-rule h-[1px] w-full bg-[#DDD9CE]" />

          <div className="mt-7 grid grid-cols-1 gap-8 lg:mt-9 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Editorial Headline */}
            <div className="lg:col-span-7">
              <p className="anim-mask-1 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F3D3E]">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#A8874F]" />
                For teams buried in WhatsApp follow-ups
              </p>
              <h1 className="anim-mask-1 mt-4 text-[38px] font-semibold leading-[1.0] tracking-[-0.04em] text-[#111315] sm:text-[50px] lg:text-[58px]">
                Every unanswered message is a client{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[#0F3D3E]">
                  booking somewhere else.
                </span>
              </h1>

              <p className="anim-mask-2 mt-5 max-w-[560px] text-[15px] leading-[1.65] text-[#4A505A] sm:text-[16px]">
                Slow replies, forgotten follow-ups and after-hours enquiries
                quietly cost Kenyan SMEs bookings. Our workflows and isolated
                24/7 Managed AI Employees answer in English and Swahili around the clock,
                capture bookings, sync Supabase and Google Sheets, and
                send you a crisp owner digest every evening at 7:00 PM EAT.
              </p>

              <div className="anim-mask-3 mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/?package=audit#brief"
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#111315] px-6 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
                >
                  Book a 5-Minute Audit
                </Link>
                <a
                  href="#ai-sandbox"
                  className="inline-flex min-h-[46px] items-center justify-center border border-[#111315] px-5 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F7F6F2]"
                >
                  Test the AI Agent Live →
                </a>
                <Link
                  href="/#calculator"
                  className="font-mono text-[12.5px] text-[#0F3D3E] underline decoration-[#0F3D3E]/40 underline-offset-4 hover:decoration-[#0F3D3E]"
                >
                  Calculate your missed-enquiry cost
                </Link>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12.5px] text-[#0F3D3E] underline decoration-[#0F3D3E]/40 underline-offset-4 hover:decoration-[#0F3D3E]"
                >
                  WhatsApp {CONTACT.whatsappDisplay} ↗
                </a>
              </div>

              {/* Architectural Capabilities Strip */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#DDD9CE] pt-5">
                <div>
                  <p className="font-mono text-[15px] font-medium text-[#111315] sm:text-[17px]">
                    24/7 EN · SW
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    WhatsApp &amp; Telegram AI
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[15px] font-medium text-[#111315] sm:text-[17px]">
                    7:00 PM EAT
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    Daily owner digest
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[15px] font-medium text-[#111315] sm:text-[17px]">
                    Isolated Docker
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    100% client data ownership
                  </p>
                </div>
              </div>
            </div>

            {/* Right Architectural Spec Card — Live Operations Blueprint */}
            <div className="lg:col-span-5">
              <div className="anim-mask-3 border border-[#D4CFC3] bg-white">
                <div className="flex items-center justify-between border-b border-[#272B33] bg-[#111315] px-4 py-3 text-[#F7F6F2]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#C5C9D0]">
                    System Architecture · Hermes + n8n
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8FB5B0]">
                    <span
                      aria-hidden="true"
                      className="signal-dot h-1.5 w-1.5 rounded-full bg-[#8FB5B0]"
                    />
                    Production Ready
                  </span>
                </div>

                <ol className="divide-y divide-[#ECE9E0]">
                  {ARCHITECTURE_FLOW.map((item) => (
                    <li
                      key={item.step}
                      className="flex items-start gap-4 px-4 py-3.5 transition-colors hover:bg-[#FAF9F6]"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-medium text-[#0F3D3E]">
                        {item.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#535862]">
                          {item.layer}
                        </p>
                        <p className="mt-1 text-[13.5px] font-medium leading-[1.45] text-[#111315]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="flex items-center justify-between border-t border-[#E5E1D6] bg-[#FAF9F6] px-4 py-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#535862]">
                    Rollout · 48 Hours to 14 Days
                  </span>
                  <a
                    href="#workflows"
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F3D3E] hover:underline"
                  >
                    See Pipelines ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL MARQUEE */}
        <div
          aria-label="Automation stack capabilities"
          className="overflow-hidden border-y border-[#DDD9CE] bg-[#EFECE4] py-3.5"
        >
          <div className="ticker-track">
            {[...AUTOMATION_MARQUEE_ITEMS, ...AUTOMATION_MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="flex items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.1em] text-[#22262B]"
                >
                  <span className="px-6">{item}</span>
                  <span aria-hidden="true" className="text-[#9E9889]">
                    —
                  </span>
                </span>
              )
            )}
          </div>
        </div>

        {/* CHAPTER 01 — MANAGED AI AGENTS (MATTE OBSIDIAN) */}
        <section
          id="ai-agents"
          className="border-b border-[#23272F] bg-[#111315] py-16 text-[#F7F6F2] sm:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FB5B0]">
                  01 / Managed AI Agents — 24/7 AI Employees
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[42px]">
                  Isolated AI employees trained on{" "}
                  <span className="font-serif font-normal italic text-[#C5C9D0]">
                    your exact business.
                  </span>
                </h2>
              </div>
              <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-[#A6AEB9]">
                Powered by Hermes Agent in dedicated per-client Docker
                containers. Your AI employee connects directly to WhatsApp
                Business and Telegram, replies in fluent English &amp; Swahili,
                and hands off cleanly to your human team when needed.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-[#272B33] md:grid-cols-2">
              {AI_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-r border-b border-[#272B33] bg-[#16191E] p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[#8FB5B0]">{pillar.index}</span>
                    <span className="text-[#7F8794]">{pillar.tag}</span>
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#F7F6F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#A6AEB9]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Industry-Tuned Playbook Switcher */}
            <div className="reveal mt-14">
              <div className="flex flex-col justify-between gap-4 border-b border-[#272B33] pb-5 md:flex-row md:items-end">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA3AE]">
                    Industry-Tuned Agent Playbooks
                  </p>
                  <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#F7F6F2] sm:text-[26px]">
                    See the exact triage flow for your sector
                  </h3>
                </div>
                <p className="font-mono text-[11.5px] text-[#8E96A3]">
                  Select an industry below
                </p>
              </div>

              {/* Tabs */}
              <div
                className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5"
                role="tablist"
                aria-label="Industry AI agent playbooks"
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
                      className={`inline-flex min-h-[44px] items-center justify-center border px-3.5 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                        active
                          ? "border-[#F7F6F2] bg-[#F7F6F2] text-[#111315]"
                          : "border-[#2D323B] bg-[#16191E] text-[#A6AEB9] hover:border-[#6B7380] hover:text-[#F7F6F2]"
                      }`}
                    >
                      <span className="mr-2 font-mono text-[10.5px] opacity-70">
                        {pb.index}
                      </span>
                      {pb.industry}
                    </button>
                  );
                })}
              </div>

              {/* Active Playbook Editorial Panel */}
              <div
                role="tabpanel"
                className="mt-6 grid grid-cols-1 border border-[#272B33] bg-[#16191E] lg:grid-cols-12"
              >
                {/* Left: Real Conversation Transcript */}
                <div className="flex flex-col justify-between border-b border-[#272B33] p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272B33] pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8FB5B0]">
                        {currentPlaybook.industry} · Sample Triage
                      </span>
                      <span className="font-mono text-[11px] text-[#7F8794]">
                        {currentPlaybook.channels}
                      </span>
                    </div>

                    <p className="mt-4 text-[17px] font-medium leading-[1.35] text-[#F7F6F2]">
                      {currentPlaybook.headline}
                    </p>

                    <div className="mt-6 space-y-4">
                      {/* Customer Message */}
                      <div className="border-l-2 border-[#535862] bg-[#111315] p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E96A3]">
                          Incoming Customer · WhatsApp
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.6] text-[#E6E8EC]">
                          &ldquo;{currentPlaybook.customerMessage}&rdquo;
                        </p>
                      </div>

                      {/* Hermes Agent Reply */}
                      <div className="border-l-2 border-[#8FB5B0] bg-[#0F3D3E]/25 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8FB5B0]">
                          Hermes AI Employee · Instant Reply (&lt;5s)
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-[#F7F6F2]">
                          &ldquo;{currentPlaybook.agentReply}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 7:00 PM EAT Owner Digest Preview */}
                  <div className="mt-6 border border-[#272B33] bg-[#111315] px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8FB5B0]">
                      7:00 PM EAT Daily Owner Digest Line
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-[#D8DCE3]">
                      {currentPlaybook.digestEntry}
                    </p>
                  </div>
                </div>

                {/* Right: Automated System Actions & Governance */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9BA3AE]">
                      Automated Backend Actions
                    </p>
                    <ul className="mt-4 space-y-3 border-b border-[#272B33] pb-6">
                      {currentPlaybook.systemActions.map((action, idx) => (
                        <li
                          key={action}
                          className="flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#D8DCE3]"
                        >
                          <span className="mt-0.5 font-mono text-[10.5px] text-[#8FB5B0]">
                            0{idx + 1}
                          </span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9BA3AE]">
                        Human-in-the-Loop Escalation
                      </p>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#A6AEB9]">
                        {currentPlaybook.handoffRule}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#272B33] pt-5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#7F8794]">
                      Paired Flagship Demo
                    </p>
                    <a
                      href={currentPlaybook.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[44px] w-full items-center justify-between border border-[#2D323B] bg-[#111315] px-4 text-[13px] font-medium text-[#F7F6F2] transition-colors hover:border-[#8FB5B0] hover:text-[#8FB5B0]"
                    >
                      <span>Inspect {currentPlaybook.demoName}</span>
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
          className="border-b border-[#DDD9CE] bg-[#F7F6F2] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  02 / Business Workflows — n8n Automation Pipelines
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
                  Production n8n pipelines that{" "}
                  <span className="font-serif font-normal italic text-[#0F3D3E]">
                    eliminate manual busywork.
                  </span>
                </h2>
              </div>
              <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-[#535862]">
                We wire your website, WhatsApp, Supabase Postgres database,
                Google Sheets, and Gmail into reliable automated pipelines so
                your team stops copying rows by hand.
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
                    className={`inline-flex min-h-[44px] items-center justify-center border px-4 text-[13px] font-medium transition-colors ${
                      active
                        ? "border-[#111315] bg-[#111315] text-[#F7F6F2]"
                        : "border-[#D4CFC3] bg-white text-[#4A505A] hover:border-[#111315] hover:text-[#111315]"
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
                  className="border border-[#DDD9CE] bg-white"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left description */}
                    <div className="border-b border-[#ECE9E0] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                        <span className="text-[#0F3D3E]">
                          {wf.index} / {wf.category}
                        </span>
                        <span className="text-[#7F8794]">n8n Pipeline</span>
                      </div>
                      <h3 className="mt-3 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111315]">
                        {wf.title}
                      </h3>
                      <p className="mt-1 font-serif text-[16px] italic text-[#0F3D3E]">
                        {wf.subtitle}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.65] text-[#535862]">
                        {wf.description}
                      </p>
                    </div>

                    {/* Right: Visual Pipeline Diagram + Outcomes */}
                    <div className="flex flex-col justify-between bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#535862]">
                          Pipeline Flow · Trigger → Process → Store → Alert
                        </p>

                        {/* 4-Stage Diagram */}
                        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                          {wf.stages.map((stage, sIdx) => (
                            <div
                              key={stage.step}
                              className="relative flex flex-col justify-between border border-[#DDD9CE] bg-white p-3.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0F3D3E]">
                                  {stage.step} · {stage.role}
                                </span>
                                {sIdx < wf.stages.length - 1 && (
                                  <span
                                    aria-hidden="true"
                                    className="flow-arrow font-mono text-[11px] text-[#0F3D3E]"
                                  >
                                    →
                                  </span>
                                )}
                              </div>
                              <p className="mt-2 text-[13px] font-semibold leading-[1.35] text-[#111315]">
                                {stage.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E1D6] pt-5 sm:grid-cols-12 sm:items-end">
                        <ul className="space-y-2 sm:col-span-8">
                          {wf.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#22262B]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0F3D3E]"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="sm:col-span-4 sm:text-right">
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7F8794]">
                            Stack
                          </p>
                          <p className="mt-1 font-mono text-[11.5px] text-[#22262B]">
                            {wf.stack.join(" · ")}
                          </p>
                        </div>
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
          className="border-b border-[#DDD9CE] bg-[#EFECE4] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-[#D5D0C3] pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  03 / How It Plugs Into Your Business
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
                  48-hour to 14-day rollout,{" "}
                  <span className="font-serif font-normal italic text-[#0F3D3E]">
                    zero disruption.
                  </span>
                </h2>
              </div>
              <p className="max-w-[400px] text-[14px] leading-[1.6] text-[#535862]">
                Your AI employee and n8n workflows plug straight into the tools
                your team already uses—WhatsApp, Gmail, Google Sheets, and your
                website.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {ROLLOUT_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="border-t border-[#111315] pt-5"
                >
                  <div className="flex items-center justify-between font-mono text-[11.5px] text-[#535862]">
                    <span>{step.index}</span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-[#111315]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A505A]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AUTOMATION KSH PACKAGES TIE-IN */}
        <section className="bg-[#F7F6F2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  Investment · AI &amp; Automation Packages (KSh)
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[40px]">
                  Clear KSh pricing for{" "}
                  <span className="font-serif font-normal italic text-[#0F3D3E]">
                    workflows &amp; AI agents.
                  </span>
                </h2>
              </div>
              <p className="max-w-[420px] text-[14px] leading-[1.6] text-[#535862]">
                Need a flagship website first? View all three studio tiers—including{" "}
                <Link
                  href="/#packages"
                  className="font-medium text-[#0F3D3E] underline decoration-[#0F3D3E]/40 underline-offset-4 hover:decoration-[#0F3D3E]"
                >
                  Flagship Digital Presence
                </Link>
                —on the main packages page.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-[#DDD9CE] lg:grid-cols-2">
              {automationPackages.map((pkg) => {
                const queryKey =
                  pkg.id === "ai-lead-engine"
                    ? "ai-engine"
                    : "full-operations";
                return (
                  <article
                    key={pkg.id}
                    className={`flex min-w-0 flex-col border-r border-b border-[#DDD9CE] ${
                      pkg.recommended
                        ? "border-t-2 border-t-[#0F3D3E] bg-white"
                        : "bg-[#FBFBF9]"
                    }`}
                  >
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                        <span className="text-[#535862]">
                          Tier {pkg.index} / 03
                        </span>
                        <span
                          className={
                            pkg.recommended
                              ? "text-[#0F3D3E]"
                              : "text-[#6E6A5C]"
                          }
                        >
                          {pkg.recommended ? "Recommended" : "Premium"}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#111315]">
                        {pkg.name}
                      </h3>
                      <p className="mt-1 font-serif text-[17px] italic text-[#0F3D3E]">
                        {pkg.recommended
                          ? `${pkg.subtitle} · Most popular`
                          : pkg.subtitle}
                      </p>

                      <dl className="mt-6 divide-y divide-[#E3DFD4] border-y border-[#E3DFD4]">
                        <div className="flex items-baseline justify-between gap-3 py-3">
                          <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#535862]">
                            {pkg.setupLabel}
                          </dt>
                          <dd className="whitespace-nowrap font-mono text-[14.5px] font-medium tracking-[-0.02em] text-[#111315] sm:text-[15.5px]">
                            {pkg.setupPrice}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3 py-3">
                          <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#535862]">
                            Care retainer
                          </dt>
                          <dd className="whitespace-nowrap font-mono text-[14.5px] font-medium tracking-[-0.02em] text-[#111315] sm:text-[15.5px]">
                            {pkg.retainerPrice}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-6 space-y-2.5">
                        {pkg.includes.map((item, idx) => (
                          <li
                            key={item}
                            className="flex gap-3 text-[13.5px] leading-[1.55] text-[#22262B]"
                          >
                            <span className="shrink-0 pt-[3px] font-mono text-[10.5px] text-[#6E6A5C]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 border-t border-[#E3DFD4] pt-4 text-[13px] leading-[1.55] text-[#535862]">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0F3D3E]">
                          Best for —{" "}
                        </span>
                        {pkg.bestFor}
                      </p>
                    </div>

                    <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                      <Link
                        href={`/?package=${queryKey}#brief`}
                        className={`inline-flex min-h-[46px] w-full items-center justify-center px-4 text-center text-[13.5px] font-medium leading-[1.3] transition-colors ${
                          pkg.recommended
                            ? "bg-[#0F3D3E] text-[#F7F6F2] hover:bg-[#0A2B2C]"
                            : "border border-[#111315] bg-transparent text-[#111315] hover:bg-[#111315] hover:text-[#F7F6F2]"
                        }`}
                      >
                        {pkg.cta} <span aria-hidden="true" className="ml-2">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Audit Callout */}
            <div className="reveal mt-8 flex flex-col justify-between gap-4 border border-[#DDD9CE] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F3D3E]">
                  Start Small · No Obligation
                </p>
                <p className="mt-1.5 max-w-[600px] text-[14.5px] leading-[1.6] text-[#4A505A]">
                  Send us your website and WhatsApp flow for a free 5-minute
                  automation audit—we&apos;ll show you the exact leads slipping
                  through and which single workflow pays for itself first.
                </p>
              </div>
              <Link
                href="/?package=audit#brief"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center bg-[#111315] px-6 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
              >
                Book Free 5-Minute Audit →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
