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
      text: "Simulated WhatsApp Business chat · replies are generated locally",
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

  const send = (raw: string) => {
    const text = raw.trim().slice(0, 280);
    if (!text || busy) return;
    setBusy(true);
    setInput("");

    const analysis = analyzeMessage(text, vertical, lastAnalysis.current);
    lastAnalysis.current = analysis;
    const seed = history.length + 1 + vertical.id.length;
    const bookingRef = makeBookingRef(vertical, seed);
    const { text: reply, booked, handoff } = buildReply(
      vertical,
      analysis,
      bookingRef
    );
    const nextTurn: Turn = {
      input: text,
      analysis,
      reply,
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
    setStage(0);
    setTurn(nextTurn);

    const later = (fn: () => void, ms: number) => {
      timers.current.push(setTimeout(fn, ms));
    };

    later(() => setStage(1), 350);
    later(() => setTyping(true), 500);
    later(() => {
      setTyping(false);
      const agentId = counter.current++;
      setMessages((m) => [
        ...m,
        { id: agentId, from: "agent", text: reply, time: clockNow() },
      ]);
    }, 1500);
    later(() => setStage(2), 1900);
    later(() => setStage(3), 2500);
    later(() => {
      setStage(4);
      setHistory((h) => [...h, nextTurn]);
      setBusy(false);
    }, 3100);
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
      className="border-b border-[#DDD9CE] bg-[#EFECE4] py-16 sm:py-24"
      aria-labelledby="ai-sandbox-title"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal flex flex-col justify-between gap-6 border-b border-[#D7D2C5] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F3D3E]">
              Live Demo / Interactive AI Employee Sandbox
            </p>
            <h2
              id="ai-sandbox-title"
              className="mt-3 max-w-[720px] text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]"
            >
              Message the AI employee yourself.{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                See what happens behind the chat.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-[#454A54]">
            Pick a Kenyan business, tap a test prompt or type your own message
            in English, Swahili or Sheng. The chat replies like WhatsApp while
            the panel beside it shows the captured lead details, the save to
            your database, the owner alert and the evening summary updating in real time.
          </p>
        </div>

        {/* Vertical switcher */}
        <div className="reveal mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Choose a business vertical"
            className="grid grid-cols-2 border-t border-l border-[#CFCABB] sm:grid-cols-4"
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
                  className={`border-r border-b border-[#CFCABB] px-4 py-3 text-left transition-colors ${
                    active
                      ? "bg-[#111315] text-[#F7F6F2]"
                      : "bg-[#F7F6F2] text-[#111315] hover:bg-white"
                  }`}
                >
                  <span className="block text-[13.5px] font-medium">{v.tab}</span>
                  <span
                    className={`mt-0.5 block font-mono text-[10.5px] ${
                      active ? "text-[#A9C4BF]" : "text-[#5F6670]"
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
            className="self-start font-mono text-[12px] text-[#535862] underline underline-offset-4 hover:text-[#111315] md:self-auto"
          >
            Reset conversation
          </button>
        </div>

        {/* Sandbox body */}
        <div className="reveal mt-6 grid grid-cols-1 overflow-hidden border border-[#CFCABB] bg-white lg:grid-cols-12">
          {/* WhatsApp-style chat */}
          <div className="flex min-w-0 flex-col border-b border-[#CFCABB] lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between gap-3 border-b border-[#CFCABB] bg-[#0F3D3E] px-4 py-3 text-[#F7F6F2] sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#3C6A66] bg-[#0A2B2C] font-serif text-[17px] italic">
                  {vertical.business.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14.5px] font-semibold">
                    {vertical.business}
                  </p>
                  <p className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#BFD3CF]">
                    <span className="signal-dot inline-block h-1.5 w-1.5 rounded-full bg-[#9CC7A8]" />
                    AI Employee online · {vertical.location}
                  </p>
                </div>
              </div>
              <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#BFD3CF] sm:block">
                WhatsApp
              </span>
            </div>

            <div
              ref={scrollRef}
              data-testid="sandbox-chat"
              aria-live="polite"
              className="sandbox-chat-bg flex h-[380px] flex-col gap-2.5 overflow-y-auto px-4 py-4 sm:h-[420px] sm:px-5"
            >
              {messages.map((m) =>
                m.from === "system" ? (
                  <p
                    key={m.id}
                    className="mx-auto max-w-[90%] border border-[#DCD6C6] bg-[#F7F6F2] px-3 py-1 text-center font-mono text-[10.5px] text-[#5F6670]"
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
                          ? "border border-[#CFCABB] bg-white text-[#111315]"
                          : "bg-[#DCE6DF] text-[#10201F]"
                      }`}
                    >
                      {m.text}
                      {m.time && (
                        <span className="mt-1 block text-right font-mono text-[9.5px] text-[#6B7280]">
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
                    className="flex items-center gap-1 bg-[#DCE6DF] px-3.5 py-3"
                    aria-label="AI employee is typing"
                  >
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#0F3D3E]" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#0F3D3E] [animation-delay:160ms]" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#0F3D3E] [animation-delay:320ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div className="border-t border-[#CFCABB] bg-[#F7F6F2] px-4 pt-3 pb-3 sm:px-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5F6670]">
                Quick-test prompts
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
                    className="border border-[#CFCABB] bg-white px-2.5 py-1.5 text-left text-[12px] text-[#111315] transition-colors hover:border-[#0F3D3E] disabled:opacity-50"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#0F3D3E]">
                      {p.label}
                    </span>
                    <span className="mt-0.5 block max-w-[240px] truncate text-[12px] text-[#454A54]">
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
                  placeholder="Type a message… e.g. Habari, mna slots leo jioni?"
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 border border-[#CFCABB] bg-white px-3.5 text-[13.5px] text-[#111315] placeholder:text-[#6B7078] focus:border-[#0F3D3E]"
                />
                <button
                  type="submit"
                  data-testid="sandbox-send"
                  disabled={busy || !input.trim()}
                  className="inline-flex h-11 shrink-0 items-center justify-center bg-[#0F3D3E] px-4 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0A2B2C] disabled:opacity-50 sm:px-5"
                >
                  Send →
                </button>
              </form>
            </div>
          </div>

          {/* Backend System Inspector */}
          <div
            className="flex min-w-0 flex-col bg-[#111315] text-[#F7F6F2] lg:col-span-6"
            data-testid="sandbox-inspector"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#272B33] px-4 py-3 sm:px-5">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8FB5B0]">
                  Behind the Chat · Live View
                </p>
                <p className="mt-0.5 font-mono text-[12px] text-[#C5C9D0]">
                  AI Employee → Automated Workflow → Your Database
                </p>
              </div>
              <span className="border border-[#2F353E] px-2 py-1 font-mono text-[10.5px] text-[#9BA3AE]">
                {turn ? (stage >= 4 ? "All done" : "Working…") : "Awaiting message"}
              </span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[#23272F]">
              {/* 1. Captured lead details */}
              <InspectorBlock
                index="01"
                title="Captured Lead Details"
                status={stageLabel(1, "Captured", "Reading…")}
                active={stage >= 1}
              >
                {leadRows && stage >= 1 ? (
                  <DetailCard rows={leadRows} />
                ) : (
                  <Placeholder text="Send a message to see the captured lead details." />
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
                    <p className="mb-2 font-mono text-[11px] text-[#9BA3AE]">
                      <span className="text-[#8FB5B0]">✓</span> New customer
                      record added to {vertical.business}&apos;s database
                    </p>
                    <DetailCard rows={recordRows} />
                  </div>
                ) : (
                  <Placeholder text="The customer record is saved to your database after the AI employee replies." />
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
                    <div className="border-l-2 border-[#8FB5B0] bg-[#16191E] px-3 py-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8FB5B0]">
                        Instant alert → {vertical.owner}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-[#E3E5E8]">
                        {turn.handoff
                          ? `Human handoff requested by ${a.name ?? "a WhatsApp lead"}. Please reply personally.`
                          : turn.booked
                            ? `New confirmed ${vertical.bookingNoun}: ${a.name ?? "WhatsApp lead"} · ${a.service} · ${a.preferred_time ?? vertical.slots[0]} · ${turn.bookingRef}`
                            : `New lead: ${a.name ?? "WhatsApp lead"} asked about ${a.service.toLowerCase()}${a.preferred_time ? ` (${a.preferred_time})` : ""} · ${a.intent.replace(/_/g, " ")}`}
                      </p>
                    </div>
                  </div>
                ) : (
                  <Placeholder text="The owner alert is sent right after each message." />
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
                      <div className="sandbox-step border border-[#272B33] bg-[#16191E] px-3 py-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8FB5B0]">
                          Daily digest · 7:00 PM EAT · {vertical.business}
                        </p>
                        <p className="mt-1 font-mono text-[11.5px] leading-[1.6] text-[#C5C9D0]">
                          Leads today: {leadCount} · Confirmed {vertical.bookingNoun}s:{" "}
                          {bookedCount} · Human handoffs: {handoffs}
                        </p>
                        <p className="mt-0.5 font-mono text-[11.5px] leading-[1.6] text-[#9BA3AE]">
                          Latest: “{turn.input.length > 60 ? turn.input.slice(0, 57) + "…" : turn.input}” →{" "}
                          {a.language}, {a.intent.replace(/_/g, " ")}
                        </p>
                      </div>
                    ) : (
                      <p className="font-mono text-[11px] text-[#7F8794]">
                        Updating 7:00 PM EAT digest…
                      </p>
                    )}
                  </div>
                ) : (
                  <Placeholder text="Your 7:00 PM daily summary updates after each message." />
                )}
              </InspectorBlock>
            </div>

            <p className="border-t border-[#23272F] px-4 py-2.5 font-mono text-[10.5px] leading-[1.5] text-[#7F8794] sm:px-5">
              Demo simulation: runs entirely in your browser with rule-based
              matching. No outside AI service is used, and no real customer data is stored.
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
        <p className="flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#C5C9D0]">
          <span className="text-[#8FB5B0]">{index}</span>
          <span className="break-words">{title}</span>
        </p>
        <span
          className={`shrink-0 font-mono text-[10.5px] ${
            active ? "text-[#9CC7A8]" : "text-[#6F7782]"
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
    <p className="border border-dashed border-[#2F353E] px-3 py-2.5 font-mono text-[11.5px] text-[#7F8794]">
      {text}
    </p>
  );
}

type DetailRow = { label: string; value: string };

function DetailCard({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="sandbox-step divide-y divide-[#1F2329] border border-[#272B33] bg-[#0C0E10] px-3 py-1">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-baseline justify-between gap-3 py-1.5 text-[12px] leading-[1.5]"
        >
          <dt className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8FB5B0]">
            {row.label}
          </dt>
          <dd className="min-w-0 break-words text-right text-[#F1E6CF]">{row.value}</dd>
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
