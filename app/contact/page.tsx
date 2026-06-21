import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { ContactCard } from "@/components/marketing/contact-card";
import { CtaStrip } from "@/components/marketing/cta-strip";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Quenual via WhatsApp or email. We respond the same business day — no forms, no bots, direct conversation.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <SectionShell className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-medium tracking-widest text-primary uppercase">
            Direct conversation
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Contact
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Choose how you want to reach us. No forms, no bots — just a direct
            conversation with the team behind Quenual.
          </p>
        </div>
      </SectionShell>

      {/* Contact Channels */}
      <SectionShell>
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          <ContactCard
            label="Primary channel"
            title="WhatsApp"
            description="Fastest path to a real conversation. We reply the same business day — share your idea and we will take it from there."
            actionLabel="Message via WhatsApp"
            actionHref={siteConfig.contact.whatsappHref}
            primary
          />
          <ContactCard
            label="Formal channel"
            title="Email"
            description="Prefer a formal thread? Write us with your project details, scope, or timeline. We follow up within one business day."
            actionLabel={siteConfig.contact.emailLabel}
            actionHref={siteConfig.contact.emailHref}
          />
        </div>
      </SectionShell>

      {/* Response Framing — stronger founder-facing */}
      <SectionShell>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-lg border border-border bg-card px-6 py-10 sm:px-12">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                What happens after you reach out
              </h2>

              <div className="mt-10 space-y-8">
                {[
                  {
                    step: "01",
                    title: "You write us",
                    body: "Tell us what you are building, optimizing, or validating. No formal brief required — a few sentences are enough.",
                  },
                  {
                    step: "02",
                    title: "We respond fast",
                    body: "Expect a reply the same business day. We ask clarifying questions and confirm if we are the right fit.",
                  },
                  {
                    step: "03",
                    title: "We propose next steps",
                    body: "If there is a match, we outline a practical starting point — a scope call, a lightweight audit, or a direct engagement.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-5">
                    <span className="mt-0.5 shrink-0 text-sm font-medium tabular-nums text-primary">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Treeline divider */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="treeline-divider" aria-hidden="true" />
      </div>

      {/* Final CTA */}
      <SectionShell>
        <CtaStrip
          title="Ready to talk?"
          description="Start a conversation via WhatsApp or email — whichever suits you. We are here for startups and founders who mean business."
        />
      </SectionShell>
    </>
  );
}
