import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalContactBlock,
  LegalPage,
  type LegalSection,
} from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service — Origin Technologies | Nairobi",
  description:
    "Terms for using the Origin Technologies website, including indicative KSh pricing, demo sites, intellectual property, and Kenyan governing law.",
};

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply to your use of the Origin Technologies website at
          origin-technologies.vercel.app. By using the website, you agree to
          them. If you do not agree, please do not use the website.
        </p>
        <p>
          These terms cover the website only. Any website, automation, or AI
          agent project we carry out for you is governed by the written
          proposal, scope of work, or service agreement you sign with us. If
          those documents conflict with these terms, the signed documents apply
          to that project.
        </p>
      </>
    ),
  },
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        Origin Technologies is a digital studio based in Nairobi, Kenya. We
        design and build websites, business workflow automations, and managed AI
        agents for businesses in Kenya. You can contact us at{" "}
        <a href="mailto:kirongobusiness@gmail.com">kirongobusiness@gmail.com</a>{" "}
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
    ),
  },
  {
    id: "website-information",
    title: "Information on this website",
    body: (
      <>
        <p>
          The content on this website describes our services in general terms.
          It is provided for information and is not a binding offer. Timelines,
          features, and examples may change, and the exact scope of any project
          is confirmed in writing before work begins.
        </p>
        <p>
          We aim to keep the website accurate and available, but we do not
          promise that it will always be error-free or uninterrupted.
        </p>
      </>
    ),
  },
  {
    id: "pricing",
    title: "Pricing",
    body: (
      <>
        <p>
          Package prices on this website are shown in Kenyan Shillings (KSh),
          as fixed prices or ranges. They are indicative estimates only. The final price depends on
          your requirements and is confirmed in a written proposal or agreement
          before any work starts.
        </p>
        <p>
          Payment terms, including deposits and the balance due, are set out in
          that written proposal or agreement. Starter Website is KSh 20,000 for
          setup (KSh 10,000 deposit and KSh 10,000 on launch), plus KSh 3,000 per
          month for keeping the site online, hosting, small text and price
          updates, and help when needed. A custom domain is paid for separately. Third-party costs such as domains,
          hosting, messaging, or AI usage fees may be billed separately where
          stated in your proposal.
        </p>
      </>
    ),
  },
  {
    id: "enquiries",
    title: "Enquiries and free audits",
    body: (
      <p>
        When you send a project brief or request a free audit, please provide
        accurate contact details so we can reply. Requesting an audit or sending
        a brief does not create a contract between us. We use the details you
        submit as described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "demos",
    title: "Demo websites and interactive demos",
    body: (
      <>
        <p>
          The flagship websites linked from this site are demonstration
          projects built by Origin Technologies to show our work for different
          industries. Business names, products, prices, and content shown in
          demo sites are illustrative unless stated otherwise, and demo sites
          are not offers to sell goods or services.
        </p>
        <p>
          The interactive AI Employee demo on our{" "}
          <Link href="/automations">Automations</Link> page is a simulation that
          runs in your browser to show how an AI agent could respond. Its
          replies, sample bookings, and sample records are illustrative and are
          not live customer data.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <>
        <p>
          Unless stated otherwise, the Origin Technologies name, logo, website
          design, text, and our website templates and demo designs belong to
          Origin Technologies or are used with permission. You may view and
          share links to them, but you may not copy, resell, or reuse them
          without our written permission.
        </p>
        <p>
          Ownership of deliverables for client projects, such as a client&rsquo;s
          domain, code repository, and business data, is set out in the signed
          proposal or service agreement for that project.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <p>
        Please do not misuse the website, try to access parts of it or its
        database that are not public, submit spam or false enquiries, or
        interfere with its security or operation.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party links and services",
    body: (
      <p>
        The website links to demo sites, WhatsApp, and email. We are not
        responsible for the content, availability, or privacy practices of
        third-party services, which are governed by their own terms.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by Kenyan law, Origin Technologies is not liable
        for any indirect or consequential loss arising from your use of this
        website, or from reliance on general information published on it.
        Nothing in these terms limits liability that cannot be limited under
        Kenyan law. Liability for client projects is governed by the signed
        agreement for that project.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of Kenya, and the courts of Kenya
        have jurisdiction over disputes relating to them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The &ldquo;Last
        updated&rdquo; date at the top shows when they were last revised.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>Questions about these terms can be sent to:</p>
        <LegalContactBlock />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of"
      accent="service."
      updated="24 December 2026"
      intro={
        <p>
          These terms explain how you may use the Origin Technologies website,
          how our KSh package prices should be read, and how our demo sites and
          interactive demos are presented.
        </p>
      }
      sections={sections}
      sibling={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}
