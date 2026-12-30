"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  SANDBOX_VERTICALS,
  analyzeMessage,
  buildReply,
  makeBookingRef,
  type SandboxAnalysis,
  type SandboxVerticalId,
} from "@/data/agentSandbox";

interface ChatMessage {
  id: number;
  from: "customer" | "agent" | "system";
  text: string;
  time: string;
}

type Stage = 0 | 1 | 2 | 3 | 4;

interface Turn {
  input: string;
  analysis: SandboxAnalysis;
  reply: string;
  booked: boolean;
  handoff: boolean;
  bookingRef: string;
  rowId: string;
  receivedAt: string;
}

function clockNow() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function isoNow() {
  return new Date().toISOString();
}

function uuidLike(seed: number) {
  // Deterministic pseudo-id for the simulated row (display only).
  const hex = (n: number, len: number) =>
    (n >>> 0).toString(16).padStart(len, "0").slice(-len);
  const a = seed * 2654435761;
  const b = seed * 40503 + 7919;
  return `${hex(a, 8)}-${hex(b, 4)}-4${hex(b >> 3, 3)}-a${hex(a >> 5, 3)}-${hex(a ^ b, 8)}${hex(b * 31, 4)}`;
}

function welcomeMessages(business: string): ChatMessage[] {
  return [
    {
      id: 0,
      from: "system",
      text: "Example WhatsApp chat",
      time: "",
    },
    {
      id: 1,
      from: "agent",
      text: `Hello, and welcome to ${business}! Habari, karibu. How can I help you today?`,
      time: "",
    },
  ];
}

export function AgentSandbox() {
  const [verticalId, setVerticalId] = useState<SandboxVerticalId>("clinic");
  const vertical =
    SANDBOX_VERTICALS.find((v) => v.id === verticalId) ?? SANDBOX_VERTICALS[0];

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    welcomeMessages(SANDBOX_VERTICALS[0].business)
  );
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [stage, setStage] = useState<Stage>(0);
  const [history, setHistory] = useState<Turn[]>([]);

  const lastAnalysis = useRef<SandboxAnalysis | null>(null);
  const counter = useRef(2);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const reset = useCallback((id: SandboxVerticalId) => {
    clearTimers();
    const v = SANDBOX_VERTICALS.find((x) => x.id === id) ?? SANDBOX_VERTICALS[0];
    lastAnalysis.current = null;
    counter.current = 2;
    setMessages(welcomeMessages(v.business));
    setInput("");
    setBusy(false);
    setTyping(false);
    setTurn(null);
    setStage(0);
    setHistory([]);
  }, []);

  const switchVertical = (id: SandboxVerticalId) => {
    setVerticalId(id);
    reset(id);
  };

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, 280);
    if (!text || busy) return;
    setBusy(true);
    setInput("");

    const analysis = analyzeMessage(text, vertical, lastAnalysis.current);
    lastAnalysis.current = analysis;
    const seed = history.length + 1 + vertical.id.length;
    const bookingRef = makeBookingRef(vertical, seed);
    const { text: scriptedReply, booked, handoff } = buildReply(
      vertical,
      analysis,
      bookingRef
    );

    const conversationHistory = messages
      .filter((m) => m.from === "customer" || m.from === "agent")
      .slice(-8)
      .map((m) => ({
        role: m.from === "customer" ? ("user" as const) : ("assistant" as const),
        content: m.text,
      }));

    const baseTurn: Turn = {
      input: text,
      analysis,
      reply: scriptedReply,
      booked,
      handoff,
      bookingRef,
      rowId: uuidLike(seed * 13 + text.length),
      receivedAt: isoNow(),
    };

    const customerId = counter.current++;
    setMessages((m) => [
      ...m,
      { id: customerId, from: "customer", text, time: clockNow() },
    ]);
    setStage(1);
    setTyping(true);
    setTurn(baseTurn);

    let finalReply = scriptedReply;
    const startedAt = Date.now();
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          verticalId: vertical.id,
          history: conversationHistory,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        rateLimited?: boolean;
      };
      if (res.ok && typeof data.reply === "string" && data.reply.trim()) {
        finalReply = data.reply.trim();
      } else if (res.status === 429 && typeof data.error === "string") {
        finalReply = data.error;
      }
    } catch {
      // Graceful fallback to scriptedReply
    }

    const nextTurn: Turn = { ...baseTurn, reply: finalReply };
    setTurn(nextTurn);

    const elapsed = Date.now() - startedAt;
    const minWait = Math.max(0, 650 - elapsed);

    const later = (fn: () => void, ms: number) => {
      timers.current.push(setTimeout(fn, ms));
    };

    later(() => {
      setTyping(false);
      const agentId = counter.current++;
      setMessages((m) => [
        ...m,
        { id: agentId, from: "agent", text: finalReply, time: clockNow() },
      ]);
    }, minWait);
    later(() => setStage(2), minWait + 350);
    later(() => setStage(3), minWait + 850);
    later(() => {
      setStage(4);
      setHistory((h) => [...h, nextTurn]);
      setBusy(false);
    }, minWait + 1350);
  };

  const bookedCount =
    vertical.digestBase.bookings + history.filter((t) => t.booked).length;
  const leadCount =
    vertical.digestBase.leads +
    new Set(history.map((t, i) => t.analysis.name ?? `anon-${i}`)).size;
  const handoffs = history.filter((t) => t.handoff).length;

  const a = turn?.analysis;
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const leadRows: DetailRow[] | null = a
    ? [
        { label: "Customer", value: a.name ?? "Not given yet" },
        { label: "Reached you via", value: "WhatsApp" },
        { label: "Interested in", value: a.service },
        { label: "Preferred time", value: a.preferred_time ?? "Not chosen yet" },
        ...(vertical.id === "restaurant" && a.party_size
          ? [{ label: "Party size", value: `${a.party_size} guests` }]
          : []),
        { label: "Language", value: a.language },
        { label: "What they want", value: cap(a.intent.replace(/_/g, " ")) },
        {
          label: "How sure we are",
          value:
            a.confidence >= 0.85
              ? "Very sure"
              : a.confidence >= 0.6
                ? "Fairly sure"
                : "Needs checking",
        },
      ]
    : null;

  const recordRows: DetailRow[] | null =
    turn && a
      ? [
          { label: "Customer", value: a.name ?? "WhatsApp lead" },
          { label: "Service", value: a.service },
          {
            label: "Preferred time",
            value: a.preferred_time ?? "To be confirmed",
          },
          {
            label: "Status",
            value: turn.booked
              ? "Confirmed"
              : turn.handoff
                ? "Needs your team"
                : "Lead captured",
          },
          ...(turn.booked
            ? [{ label: "Booking reference", value: turn.bookingRef }]
            : []),
          { label: "Source", value: "WhatsApp AI employee" },
          { label: "Received", value: formatReceived(turn.receivedAt) },
        ]
      : null;

  const stageLabel = (n: Stage, done: string, pending: string) =>
    stage >= n ? done : turn ? pending : "Idle";

  return (
    <section
      id="ai-sandbox"
      className="border-b border-white/[0.12] bg-[#020203] py-14 sm:py-20"
      aria-labelledby="ai-sandbox-title"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
          <div>
            <h2
              id="ai-sandbox-title"
              className="max-w-[720px] text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]"
            >
              See how your customers would be answered.
            </h2>
          </div>
          <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-white">
            Message it like a customer, in English, Swahili or Sheng. See the booking details and alert you would receive.
          </p>
        </div>

        {/* Vertical switcher */}
        <div className="reveal mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Choose a business"
            className="grid grid-cols-2 border-t border-l border-white/[0.12] sm:grid-cols-4"
          >
            {SANDBOX_VERTICALS.map((v) => {
              const active = v.id === verticalId;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`sandbox-vertical-${v.id}`}
                  onClick={() => switchVertical(v.id)}
                  className={`border-r border-b border-white/[0.12] px-4 py-3 text-left transition-colors ${
                    active
                      ? "bg-[#0A0A0C] text-white"
                      : "bg-[#020203] text-white/60 hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="block text-[13.5px] font-medium">{v.tab}</span>
                  <span
                    className={`mt-0.5 block font-mono text-[10.5px] ${
                      active ? "text-white/80" : "text-white/50"
                    }`}
                  >
                    {v.business}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => reset(verticalId)}
            className="self-start font-mono text-[12px] text-white/55 underline underline-offset-4 hover:text-white md:self-auto"
          >
            Reset
          </button>
        </div>

        {/* Sandbox body */}
        <div className="reveal glass-panel mt-6 grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          {/* WhatsApp-style chat */}
          <div className="flex min-w-0 flex-col border-b border-white/[0.12] lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] bg-white/[0.04] px-4 py-3 text-white sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.12] bg-white/[0.06] text-[17px]">
                  {vertical.business.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14.5px] font-semibold">
                    {vertical.business}
                  </p>
                  <p className="font-mono text-[12px] text-white/80">
                    Active · {vertical.location}
                  </p>
                </div>
              </div>
              <span className="hidden font-mono text-[12px] text-white/80 sm:block font-medium">
                WhatsApp
              </span>
            </div>

            <div
              ref={scrollRef}
              data-testid="sandbox-chat"
              aria-live="polite"
              className="sandbox-chat-bg flex h-[380px] flex-col gap-2.5 overflow-y-auto overscroll-y-auto px-4 py-4 sm:h-[420px] sm:px-5"
            >
              {messages.map((m) =>
                m.from === "system" ? (
                  <p
                    key={m.id}
                    className="mx-auto max-w-[90%] border border-white/[0.12] bg-white/[0.05] px-3 py-1 text-center font-mono text-[12px] text-white/50"
                  >
                    {m.text}
                  </p>
                ) : (
                  <div
                    key={m.id}
                    className={`sandbox-bubble flex ${
                      m.from === "customer" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[84%] px-3.5 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line sm:max-w-[78%] ${
                        m.from === "customer"
                          ? "border border-white/[0.12] bg-white text-[#050506]"
                          : "bg-white/[0.05] text-white"
                      }`}
                    >
                      {m.text}
                      {m.time && (
                        <span className={`mt-1 block text-right font-mono text-[12px] ${m.from === "customer" ? "text-[#050506]/55" : "text-white/55"}`}>
                          {m.time}
                          {m.from === "customer" ? " ✓✓" : ""}
                        </span>
                      )}
                    </div>
                  </div>
                )
              )}
              {typing && (
                <div className="sandbox-bubble flex justify-start">
                  <div
                    className="flex items-center gap-1 bg-white/[0.05] px-3.5 py-3"
                    aria-label="AI employee is typing"
                  >
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white [animation-delay:160ms]" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white [animation-delay:320ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div className="border-t border-white/[0.12] bg-white/[0.05] px-4 pt-3 pb-3 sm:px-5">
              <p className="font-mono text-[12px] text-white/50 font-medium">
                Try an example
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {vertical.prompts.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    disabled={busy}
                    data-testid={`sandbox-prompt-${p.kind}`}
                    onClick={() => send(p.text)}
                    title={p.text}
                    className="border border-white/[0.12] bg-white/[0.05] px-2.5 py-1.5 text-left text-[12px] text-white transition-colors hover:border-white/[0.12] disabled:opacity-50"
                  >
                    <span className="font-mono text-[12px] text-white/80 font-medium">
                      {p.label}
                    </span>
                    <span className="mt-0.5 block max-w-[240px] truncate text-[12px] text-white">
                      {p.text}
                    </span>
                  </button>
                ))}
              </div>

              <form
                className="mt-3 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <label htmlFor="sandbox-input" className="sr-only">
                  Type a message to the AI employee
                </label>
                <input
                  id="sandbox-input"
                  data-testid="sandbox-input"
                  type="text"
                  value={input}
                  maxLength={280}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message…"
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 rounded-full border border-white/[0.12] bg-white/[0.05] px-4 text-[13.5px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                />
                <button
                  type="submit"
                  data-testid="sandbox-send"
                  disabled={busy || !input.trim()}
                  className="inline-flex h-11 shrink-0 items-center justify-center bg-white px-4 text-[13.5px] font-medium text-[#050506] transition-colors hover:bg-white disabled:opacity-50 sm:px-5 rounded-full"
                >
                  Send →
                </button>
              </form>
            </div>
          </div>

          {/* Backend System Inspector */}
          <div
            className="flex min-w-0 flex-col bg-[#0A0A0C] text-white lg:col-span-6"
            data-testid="sandbox-inspector"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] px-4 py-3 sm:px-5">
              <div>
                <p className="font-mono text-[12px] text-white/80 font-medium">
                  Behind the chat
                </p>
              </div>
              <span className="border border-white/[0.12] px-2 py-1 font-mono text-[12px] text-white/85">
                {turn ? (stage >= 4 ? "All done" : "Working…") : "Waiting for a message"}
              </span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-white/[0.12]">
              {/* 1. Captured lead details */}
              <InspectorBlock
                index="01"
                title="Customer details"
                status={stageLabel(1, "Captured", "Reading…")}
                active={stage >= 1}
              >
                {leadRows && stage >= 1 ? (
                  <DetailCard rows={leadRows} />
                ) : (
                  <Placeholder text="No customer details yet." />
                )}
              </InspectorBlock>

              {/* 2. Saved to database */}
              <InspectorBlock
                index="02"
                title="Saved to Your Database"
                status={stageLabel(2, "Saved", "Saving…")}
                active={stage >= 2}
              >
                {recordRows && stage >= 2 ? (
                  <div className="sandbox-step">
                    <p className="mb-2 font-mono text-[12px] text-white/85">
                      <span className="text-white/80">✓</span> New customer
                      record added to {vertical.business}&apos;s database
                    </p>
                    <DetailCard rows={recordRows} />
                  </div>
                ) : (
                  <Placeholder text="Saved after the assistant replies." />
                )}
              </InspectorBlock>

              {/* 3. Owner alert */}
              <InspectorBlock
                index="03"
                title="Owner Alert Sent"
                status={stageLabel(3, "Alert sent", "Notifying…")}
                active={stage >= 3}
              >
                {turn && a && stage >= 3 ? (
                  <div className="sandbox-step space-y-2.5">
                    <div className="border border-white/[0.12] bg-[#0A0A0C] px-3 py-2">
                      <p className="font-mono text-[12px] text-white/80 font-medium">
                        Instant alert → {vertical.owner}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-white/85">
                        {turn.handoff
                          ? `Human handoff requested by ${a.name ?? "a WhatsApp lead"}. Please reply personally.`
                          : turn.booked
                            ? `New confirmed ${vertical.bookingNoun}: ${a.name ?? "WhatsApp lead"} · ${a.service} · ${a.preferred_time ?? vertical.slots[0]} · ${turn.bookingRef}`
                            : `New lead: ${a.name ?? "WhatsApp lead"} asked about ${a.service.toLowerCase()}${a.preferred_time ? ` (${a.preferred_time})` : ""} · ${a.intent.replace(/_/g, " ")}`}
                      </p>
                    </div>
                  </div>
                ) : (
                  <Placeholder text="Alert sent after each message." />
                )}
              </InspectorBlock>

              {/* 4. Daily summary */}
              <InspectorBlock
                index="04"
                title="7:00 PM Daily Summary"
                status={stageLabel(4, "Updated", "Updating…")}
                active={stage >= 4}
              >
                {turn && a && stage >= 3 ? (
                  <div className="sandbox-step space-y-2.5">
                    {stage >= 4 ? (
                      <div className="sandbox-step border border-white/[0.12] bg-[#0A0A0C] px-3 py-2">
                        <p className="font-mono text-[12px] text-white/80 font-medium">
                          Daily summary · 7:00 PM · {vertical.business}
                        </p>
                        <p className="mt-1 font-mono text-[12.5px] leading-[1.6] text-white/85">
                          Leads today: {leadCount} · Confirmed {vertical.bookingNoun}s:{" "}
                          {bookedCount} · Human handoffs: {handoffs}
                        </p>
                        <p className="mt-0.5 font-mono text-[12.5px] leading-[1.6] text-white/85">
                          Latest: “{turn.input.length > 60 ? turn.input.slice(0, 57) + "…" : turn.input}” →{" "}
                          {a.language}, {a.intent.replace(/_/g, " ")}
                        </p>
                      </div>
                    ) : (
                      <p className="font-mono text-[12px] text-white/50">
                        Updating 7:00 PM summary…
                      </p>
                    )}
                  </div>
                ) : (
                  <Placeholder text="Daily summary updates after each message." />
                )}
              </InspectorBlock>
            </div>

            <p className="border-t border-white/[0.12] px-4 py-2.5 font-mono text-[12px] leading-[1.5] text-white/50 sm:px-5">
              This is a demo. Nothing you type is stored or sent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InspectorBlock({
  index,
  title,
  status,
  active,
  children,
}: {
  index: string;
  title: string;
  status: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="px-4 py-4 sm:px-5">
      <div className="flex items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 font-mono text-[12px] text-white/85 font-medium">
          <span className="text-white/80">{index}</span>
          <span className="break-words">{title}</span>
        </p>
        <span
          className={`shrink-0 font-mono text-[10.5px] ${
            active ? "text-white/75" : "text-white/55"
          }`}
        >
          {status}
        </span>
      </div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

function Placeholder({ text }: { text: string }) {
  return (
    <p className="border border-dashed border-white/[0.12] px-3 py-2.5 font-mono text-[12.5px] text-white/50">
      {text}
    </p>
  );
}

type DetailRow = { label: string; value: string };

function DetailCard({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="sandbox-step divide-y divide-white/[0.12] border border-white/[0.12] bg-[#0A0A0C] px-3 py-1">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-baseline justify-between gap-3 py-1.5 text-[12px] leading-[1.5]"
        >
          <dt className="shrink-0 font-mono text-[12px] text-white/80 font-medium">
            {row.label}
          </dt>
          <dd className="min-w-0 break-words text-right text-white/75">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function formatReceived(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-KE", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Nairobi",
  });
}
