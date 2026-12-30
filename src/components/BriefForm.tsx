"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  BUSINESS_TYPES,
  CONTACT,
  PACKAGE_SELECT_OPTIONS,
  STARTER_PACKAGE_OPTION,
} from "@/data/site";

interface BriefFormProps {
  selectedPackage: string;
  onPackageChange: (value: string) => void;
  goals: string;
  onGoalsChange: (value: string) => void;
}

export function BriefForm({
  selectedPackage,
  onPackageChange,
  goals,
  onGoalsChange,
}: BriefFormProps) {
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [referenceCode, setReferenceCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const buildBriefText = () => {
    const lines = [
      "Hello Origin Technologies, I'd like to book a free demo / start a project:",
      ...(referenceCode ? [`• Reference: ${referenceCode}`] : []),
      `• Name: ${name || "Not provided"}`,
      `• Business: ${businessName || "Not provided"} (${businessType})`,
      `• Phone / WhatsApp: ${phone || "Not provided"}`,
      `• Email: ${email || "Not provided"}`,
      `• Package: ${selectedPackage}`,
      `• Project Goals: ${goals || "Looking for a website & workflow demo."}`,
    ];
    return lines.join("\n");
  };

  const whatsappHref = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(
    buildBriefText()
  )}`;
  const emailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Project Brief — ${businessName || name || "New Kenyan SME Enquiry"}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const step1Ref = useRef<HTMLDivElement>(null);

  const validateStep1 = (): boolean => {
    const container = step1Ref.current;
    if (!container) return true;
    const controls = Array.from(
      container.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea")
    );
    for (const el of controls) {
      if (!el.checkValidity()) {
        el.reportValidity();
        el.focus();
        return false;
      }
    }
    return true;
  };

  const advanceStep = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) {
      advanceStep();
      return;
    }
    if (sending) return;
    if (!consent) {
      setConsentError(true);
      document.getElementById("brief-consent")?.focus();
      return;
    }
    const honeypot =
      (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)
        ?.value ?? "";
    setSending(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company: businessName,
          email,
          phone,
          business_type: businessType,
          package_tier: selectedPackage,
          goals: goals ? [goals] : [],
          message: goals || "",
          source_page:
            typeof window !== "undefined"
              ? window.location.pathname + window.location.search
              : "/",
          website: honeypot,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reference_code?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.reference_code) {
        setReferenceCode(data.reference_code);
      } else {
        setReferenceCode("");
        setSubmitError(
          data.error ||
            "We couldn't save your brief online just now. You can still send it below on WhatsApp or email."
        );
      }
    } catch {
      setReferenceCode("");
      setSubmitError(
        "Network issue while saving your brief. You can still send it below on WhatsApp or email."
      );
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="brief" className="relative overflow-hidden bg-[#020203] py-16 sm:py-24 art-section art-contours-reverse">
      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-sans text-[84px] font-bold leading-[0.82] tracking-[-0.045em] text-white sm:text-[148px] lg:text-[206px]"
        >
          Contact
        </p>
        <div className="reveal glass-panel relative z-10 -mt-[28px] grid grid-cols-1 overflow-hidden sm:-mt-[52px] lg:-mt-[76px] lg:grid-cols-12">
          {/* Left studio details */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px]">
                Book your free 5-minute{" "}
                site &amp; WhatsApp audit.
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-white">
                Tell us what your business sells and how enquiries come in today.
                We&apos;ll review your website and WhatsApp response flow, reply
                with a clear KSh quote, and walk you through a live demo tailored
                to your industry.
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.12] pt-5">
              <p className="font-mono text-[12px] text-white/80 font-medium">
                What happens next · 3 steps
              </p>
              <ol className="mt-4 space-y-3.5">
                {[
                  "We review your site & WhatsApp flow.",
                  "You get a short, specific KSh plan within 24 hours.",
                  "You decide — zero obligation.",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-[1px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.14] font-mono text-[12px] text-white/80"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[14px] leading-[1.55] text-white">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="mt-8 divide-y divide-white/[0.12] border-t border-white/[0.12]">
              <div className="py-4">
                <dt className="font-mono text-[12px] text-white/55 font-medium">
                  WhatsApp Direct
                </dt>
                <dd className="mt-1">
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[15px] font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
                  >
                    {CONTACT.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[12px] text-white/55 font-medium">
                  Studio Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-mono text-[14px] text-white underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[12px] text-white/55 font-medium">
                  Location
                </dt>
                <dd className="mt-1 text-[14px] text-white">
                  Nairobi, Kenya · Serving SMEs nationwide
                </dd>
              </div>
            </dl>
          </div>

          {/* Right form / confirmation */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && step === 1 && (e.target as HTMLElement).tagName !== "TEXTAREA" && (e.target as HTMLElement).tagName !== "BUTTON") {
                    e.preventDefault();
                    advanceStep();
                  }
                }}
                className="space-y-5"
              >
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="brief-website">Website</label>
                  <input id="brief-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="pb-1">
                  <div className="flex items-center justify-between text-[12px] font-medium text-white/55">
                    <span>Step {step} of 2 · {step === 1 ? "Your business & goals" : "Where to send your plan"}</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden bg-white/[0.05]" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={2} aria-valuetext={`Step ${step} of 2`}>
                    <div className="h-full bg-white transition-all duration-300" style={{ width: step === 1 ? "35%" : "80%" }} />
                  </div>
                </div>
                {step === 1 ? (
                <div ref={step1Ref} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="business-type"
                      className="block font-mono text-[12px] text-white/55 font-medium"
                    >
                      Business Type
                    </label>
                    <select
                      id="business-type"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white focus:border-white/[0.12]"
                    >
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="package-select"
                      className="block font-mono text-[12px] text-white/55 font-medium"
                    >
                      Desired Package
                    </label>
                    <select
                      id="package-select"
                      value={selectedPackage}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white focus:border-white/[0.12]"
                    >
                      {[STARTER_PACKAGE_OPTION, ...PACKAGE_SELECT_OPTIONS.filter((option) => option !== STARTER_PACKAGE_OPTION)].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-goals"
                    className="block font-mono text-[12px] text-white/55 font-medium"
                  >
                    Project Goals &amp; Notes
                  </label>
                  <textarea
                    id="project-goals"
                    rows={3}
                    value={goals}
                    onChange={(e) => onGoalsChange(e.target.value)}
                    placeholder="What do you want the website, workflow, or AI assistant to handle?"
                    className="mt-2 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] p-4 text-[14px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                  />
                </div>
                <button
                  type="button"
                  onClick={advanceStep}
                  data-step-next
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-white px-6 text-[14.5px] font-semibold text-[#050506] transition-all hover:bg-white/90 active:scale-[0.98] cursor-pointer sm:w-auto rounded-full"
                >
                  Continue to contact details →
                </button>
                </div>
                ) : (
                <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block font-mono text-[12px] text-white/55 font-medium"
                    >
                      Your Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Grace Wanjiku"
                      className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="business-name"
                      className="block font-mono text-[12px] text-white/55 font-medium"
                    >
                      Business Name *
                    </label>
                    <input
                      id="business-name"
                      type="text"
                      required
                      autoComplete="organization"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Kilimani Fresh Water"
                      className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-phone"
                    className="block font-mono text-[12px] text-white/55 font-medium"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+254 7XX XXX XXX"
                    className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="block font-mono text-[12px] text-white/55 font-medium"
                  >
                    Email Address *
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. grace@business.co.ke"
                    className="mt-2 h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 text-[14px] text-white placeholder:text-white/55 focus:border-white/[0.12]"
                  />
                </div>

                <div className="border-t border-white/[0.12] pt-5">
                  <p
                    id="brief-privacy-note"
                    className="text-[12.5px] leading-[1.65] text-white/55"
                  >
                    We use the details you submit only to reply to your enquiry
                    and to prepare the free audit, demo, or proposal you asked
                    for. We never sell your data. Read our{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <div className="mt-3 flex items-start gap-3">
                    <input
                      id="brief-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (e.target.checked) setConsentError(false);
                      }}
                      aria-invalid={consentError || undefined}
                      aria-describedby={
                        consentError
                          ? "brief-privacy-note brief-consent-error"
                          : "brief-privacy-note"
                      }
                      className="mt-[3px] h-[18px] w-[18px] shrink-0 cursor-pointer accent-white"
                    />
                    <label
                      htmlFor="brief-consent"
                      className="cursor-pointer text-[13px] leading-[1.6] text-white"
                    >
                      I agree that Origin Technologies may store and use my
                      details to respond to this enquiry.{" "}
                      <span aria-hidden="true" className="text-white/80">
                        *
                      </span>
                    </label>
                  </div>
                  {consentError && (
                    <p
                      id="brief-consent-error"
                      role="alert"
                      className="mt-2 pl-[30px] text-[12.5px] text-white/75"
                    >
                      Please tick the box to confirm we may use your details to
                      reply to you.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex min-h-[48px] items-center justify-center border border-white/[0.12] px-4 text-[14px] font-medium text-white transition-colors hover:border-white/[0.12] active:scale-[0.98] cursor-pointer rounded-full"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex min-h-[48px] flex-1 disabled:cursor-wait disabled:opacity-70 items-center justify-center bg-white px-6 text-[14.5px] font-semibold text-[#050506] transition-all hover:bg-white/90 active:scale-[0.98] cursor-pointer sm:flex-none rounded-full"
                  >
                    {sending ? "Sending brief…" : "Send my details"}
                  </button>
                </div>
                </div>
                )}
              </form>
            ) : (
              <div className="space-y-6">
                {referenceCode ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-white/[0.12] bg-white/[0.05] p-5"
                  >
                    <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 font-mono text-[12px] font-semibold text-white/80 rounded-full">
                      <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>
                      Brief Received · Saved
                    </div>
                    <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-white">
                      You&apos;re all set, {name}. Your audit request is in.
                    </h3>
                    <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-white/[0.12] pt-3">
                      <span className="font-mono text-[12px] text-white/55 font-medium">
                        Reference
                      </span>
                      <span
                        data-testid="brief-reference"
                        className="font-mono text-[20px] font-semibold text-white/80"
                      >
                        {referenceCode}
                      </span>
                    </div>
                    <div className="mt-4 border-t border-white/[0.12] pt-3.5 text-[13.5px] leading-[1.6] text-white">
                      <p className="font-semibold text-white">What happens next</p>
                      <ul className="mt-1.5 space-y-1">
                        <li>1. We&apos;ll review your website and WhatsApp response flow.</li>
                        <li>2. We&apos;ll reply with a clear KSh quote and walk you through a live demo tailored to your industry.</li>
                        <li>3. Keep reference <strong className="font-mono text-white">{referenceCode}</strong> handy, or send the brief on WhatsApp below.</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div
                    role="alert"
                    className="border border-white/[0.12]/30 bg-white/[0.05] p-5"
                  >
                    <p className="font-mono text-[12px] text-white/75 font-medium">
                      Brief Not Saved Online
                    </p>
                    <h3 className="mt-1.5 text-[20px] font-semibold text-white">
                      Thanks, {name}. Send your brief in one tap:
                    </h3>
                    <p className="mt-1 text-[13.5px] text-white/55">
                      {submitError}
                    </p>
                  </div>
                )}

                <pre className="whitespace-pre-wrap border border-white/[0.12] bg-white/[0.05] p-4 font-mono text-[12.5px] leading-[1.6] text-white">
                  {buildBriefText()}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 flex-1 items-center justify-center bg-white px-5 text-[14px] font-medium text-[#050506] transition-all hover:bg-white/90 active:scale-[0.98] rounded-full"
                  >
                    Send on WhatsApp ({CONTACT.whatsappDisplay}) ↗
                  </a>
                  <a
                    href={emailHref}
                    className="inline-flex h-12 items-center justify-center border border-white/[0.12] px-5 text-[14px] font-medium text-white transition-all hover:bg-[#0A0A0C] hover:text-white active:scale-[0.98] rounded-full"
                  >
                    Send via Email
                  </a>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.12] pt-4">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="font-mono text-[12px] text-white/55 underline underline-offset-4 hover:text-white"
                  >
                    {copied ? "Brief copied to clipboard" : "Copy brief text"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-[12px] text-white/55 underline underline-offset-4 hover:text-white"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
