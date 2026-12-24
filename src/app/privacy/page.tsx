import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalContactBlock,
  LegalPage,
  type LegalSection,
} from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Origin Technologies | Nairobi",
  description:
    "How Origin Technologies collects, uses, stores, and protects personal data submitted through origin-technologies.vercel.app, under Kenya's Data Protection Act, 2019.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website is operated by Origin Technologies, a digital studio based
          in Nairobi, Kenya (&ldquo;Origin Technologies&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;). For personal data collected through this website,
          Origin Technologies is the data controller under the Data Protection
          Act, 2019 (Kenya).
        </p>
        <p>
          You can reach us about privacy at{" "}
          <a href="mailto:kirongobusiness@gmail.com">
            kirongobusiness@gmail.com
          </a>{" "}
          or on WhatsApp at{" "}
          <a
            href="https://wa.me/254113196070"
            target="_blank"
            rel="noopener noreferrer"
          >
            +254 113 196 070
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <p>
          We only collect personal data that you choose to give us. The project
          brief form on our homepage (the &ldquo;Book a free audit&rdquo; form)
          asks for:
        </p>
        <ul>
          <li>Your name</li>
          <li>Your business name and business type</li>
          <li>Your phone / WhatsApp number</li>
          <li>Your email address</li>
          <li>The package you are interested in</li>
          <li>Your project goals and notes (optional)</li>
        </ul>
        <p>When you submit the form, we also record:</p>
        <ul>
          <li>
            The page and link you submitted from (for example{" "}
            <span className="font-mono text-[13.5px]">/?package=audit</span>)
          </li>
          <li>A reference code (for example ORG-2026-XXXX) and the date and time received</li>
          <li>A status label used by our studio to track your enquiry</li>
        </ul>
        <p>
          The form also contains a hidden &ldquo;website&rdquo; field that people
          cannot see. It is a spam trap: if it is filled in, the submission is
          treated as automated and nothing is stored.
        </p>
        <p>
          If you contact us directly on WhatsApp or by email instead, we receive
          whatever details you include in that message, and that conversation is
          handled on WhatsApp or Gmail under those providers&rsquo; own terms.
        </p>
        <p>
          We do not ask for, and ask you not to send, sensitive personal data
          such as ID numbers, health information, or payment card or M-Pesa PIN
          details through this website.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    body: (
      <>
        <p>We use the details you submit only to:</p>
        <ul>
          <li>Respond to your enquiry and arrange your free audit or demo</li>
          <li>Prepare the proposal, quote, or scope of work you asked for</li>
          <li>Follow up about your enquiry and any project that results from it</li>
          <li>Keep a record of enquiries and prevent spam or abuse of the form</li>
        </ul>
        <p>
          We do not sell your personal data, and we do not use it for
          advertising or profiling. We will not add you to a marketing list
          without asking you first.
        </p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    title: "Lawful basis and consent",
    body: (
      <>
        <p>
          We process your enquiry details on the basis of the consent you give
          when you tick the consent box and submit the brief form, and because
          processing is necessary to respond to your request and take steps
          towards a possible contract with you.
        </p>
        <p>
          You can withdraw your consent at any time by contacting us. Withdrawing
          consent does not affect processing that happened before you withdrew
          it.
        </p>
      </>
    ),
  },
  {
    id: "storage-processors",
    title: "Where your data is stored and who processes it",
    body: (
      <>
        <p>
          Brief form submissions are sent to our server route and saved in a
          private database hosted by our database provider, Supabase (PostgreSQL). The database is set up so
          that the public website can only add new enquiries; it cannot read,
          change, or delete them. Only Origin Technologies can view enquiries.
        </p>
        <p>We use these service providers to run the website and handle enquiries:</p>
        <ul>
          <li>
            <strong>Vercel</strong> — our website host. Vercel hosts this website and receives form submissions.
            Like most hosting providers, it may process technical request data
            such as IP address, browser type, and time of request in server logs
            for security and reliability.
          </li>
          <li>
            <strong>Supabase</strong> — our database host. Supabase stores brief form submissions in our
            database.
          </li>
          <li>
            <strong>n8n and Google (Gmail)</strong> — if we enable our optional
            owner-alert workflow, a copy of a new enquiry is forwarded through
            our workflow tool (n8n) so that we receive an email alert in Gmail.
          </li>
          <li>
            <strong>WhatsApp (Meta) and Google (Gmail)</strong> — if you choose
            to send your brief or message us on WhatsApp or by email.
          </li>
        </ul>
        <p>
          These providers may store or process data on servers outside Kenya. We
          use them only to provide the services described here, and we rely on
          their contractual and technical safeguards.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep your data",
    body: (
      <>
        <p>
          We keep enquiry details for as long as needed to respond to you and,
          if you become a client, for the duration of our working relationship
          and any period required for accounting or legal records. Enquiries
          that do not lead to a project are deleted or anonymised when they are
          no longer needed.
        </p>
        <p>
          You can ask us to delete your enquiry at any time (see &ldquo;Your
          rights&rdquo; below).
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Data Protection Act, 2019, you have the right to:</p>
        <ul>
          <li>Be informed about how your personal data is used</li>
          <li>Access the personal data we hold about you</li>
          <li>Have inaccurate, outdated, or misleading data corrected</li>
          <li>Have your personal data deleted where there is no lawful reason to keep it</li>
          <li>Object to the processing of your personal data</li>
          <li>Withdraw consent you have given</li>
        </ul>
        <p>
          To use any of these rights, email{" "}
          <a href="mailto:kirongobusiness@gmail.com">
            kirongobusiness@gmail.com
          </a>{" "}
          or WhatsApp{" "}
          <a
            href="https://wa.me/254113196070"
            target="_blank"
            rel="noopener noreferrer"
          >
            +254 113 196 070
          </a>
          , and include your reference code if you have one. We may need to
          confirm your identity before acting on a request.
        </p>
        <p>
          If you are not satisfied with how we handle your data, you may lodge a
          complaint with the Office of the Data Protection Commissioner (ODPC),
          Kenya.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <p>
          This website does not use tracking, analytics, or advertising cookies.
          It does not load Google Analytics, Meta Pixel, or similar tools, and
          it does not store information in your browser&rsquo;s local storage.
        </p>
        <p>
          Fonts are served from our own website rather than from a third-party
          font service. Our hosting provider may use strictly necessary
          technical measures to deliver and secure the site.
        </p>
        <p>
          Because we do not use non-essential cookies, we do not show a cookie
          consent banner. If we add analytics or advertising tools in future, we
          will update this notice and ask for your consent before those tools
          set any cookies.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The website is served over HTTPS. Enquiry data is written to the
        database from our server, and the database rules prevent public visitors
        from reading stored enquiries. The form includes a spam trap and basic
        rate limiting. No online service is completely secure, but we take
        reasonable technical and organisational steps to protect your data.
      </p>
    ),
  },
  {
    id: "other-sites",
    title: "Links to demo sites and other websites",
    body: (
      <p>
        This website links to live demo websites built by Origin Technologies,
        and to WhatsApp. Those sites may collect data under their own notices.
        The interactive AI Employee demo on our{" "}
        <Link href="/automations">Automations</Link> page runs entirely in your
        browser; messages you type there are not sent to us or stored.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website is intended for businesses and adults. We do not knowingly
        collect personal data from children. If you believe a child has sent us
        personal data, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this notice",
    body: (
      <p>
        We may update this notice when our website or the tools we use change.
        The &ldquo;Last updated&rdquo; date at the top shows when it was last
        revised.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For any privacy question or request, contact:</p>
        <LegalContactBlock />
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy"
      accent="policy."
      updated="24 December 2026"
      intro={
        <p>
          This notice explains what personal data Origin Technologies collects
          through this website, why we collect it, where it is stored, and the
          rights you have under Kenya&rsquo;s Data Protection Act, 2019.
        </p>
      }
      sections={sections}
      sibling={{ href: "/terms", label: "Terms of Service" }}
    />
  );
}
