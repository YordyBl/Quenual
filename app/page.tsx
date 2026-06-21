import Link from "next/link";
import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { CtaStrip } from "@/components/marketing/cta-strip";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { brand, services, contact } = siteConfig;

  return (
    <>
      {/* Thesis Hero — asymmetric editorial layout */}
      <SectionShell className="pt-20 sm:pt-28 lg:pt-36">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          {/* Left: thesis claim */}
          <div>
            <p className="mb-3 text-sm font-medium tracking-widest text-primary uppercase">
              Not a dev shop
            </p>
            <h1 className="text-display text-3xl leading-tight font-normal text-foreground sm:text-4xl lg:text-5xl">
              {brand.thesis}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {brand.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a Conversation
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>

          {/* Right: proof rail */}
          <div className="flex flex-col justify-center">
            <div className="rounded-lg border border-border bg-card/50 px-6 py-8">
              <p className="mb-5 text-xs font-medium tracking-widest text-muted-foreground uppercase">
                What we deliver
              </p>
              <ol className="flex list-none flex-col gap-5">
                {brand.proofPoints.map((point, i) => (
                  <li key={point.label} className="flex items-start gap-4">
                    <span
                      className="mt-0.5 shrink-0 text-sm font-medium tabular-nums text-primary"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {point.label}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Treeline motif — section closure */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="treeline-divider" aria-hidden="true" />
        </div>
      </SectionShell>

      {/* Differentiation — editorial two-column text block */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Not just another dev shop
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-base leading-relaxed text-muted-foreground">
                Quenual bridges corporate discipline with startup velocity. We
                do not just write code — we partner with founders to turn digital
                ideas into measurable business outcomes through Build, Optimize,
                and Validate cycles.
              </p>
            </div>
            <div className="space-y-4">
              {[
                "Timeline-aware scoping that respects your runway",
                "Technical audits grounded in real product thinking",
                "AI and automation that compound over time",
                "Impact studies that de-risk your next move",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span
                    className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Audience Fit — compact block with no card repetition */}
      <SectionShell className="border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Built for founders who ship
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            You are building the next generation of startups or digital social
            products. You need a technical partner who understands product
            thinking, finance-aware scoping, and the discipline of shipping
            against real deadlines.
          </p>
          <div className="mt-8 grid gap-1 sm:grid-cols-2">
            <div className="border-l-2 border-primary/30 px-4 py-3">
              <h3 className="text-sm font-semibold text-foreground">
                Startups
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Early-stage teams that need MVP development, technical audits,
                or AI integration without hiring a full-time CTO.
              </p>
            </div>
            <div className="border-l-2 border-primary/30 px-4 py-3">
              <h3 className="text-sm font-semibold text-foreground">
                Founders
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Solo founders or small founding teams who want a disciplined
                execution partner for corporate and social digital products.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Service Phases — compact sequence, not card grid */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            How we work
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Every engagement follows a clear cycle. Choose the phase that
            matches where you are right now.
          </p>

          <div className="mt-10 space-y-10">
            {services.map((group) => (
              <div
                key={group.slug}
                className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10"
              >
                {/* Phase marker */}
                <div className="flex items-start gap-3 sm:flex-col sm:gap-2">
                  <span className="text-sm font-medium tabular-nums text-primary">
                    {group.shortLabel}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {group.title}
                  </h3>
                </div>

                {/* Phase content */}
                <div>
                  <p className="text-sm text-muted-foreground">
                    {group.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                    {group.services.map((svc) => (
                      <li
                        key={svc}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {svc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={`${contact.whatsappHref}?text=${encodeURIComponent(`Hi Quenual, I'm interested in ${group.title}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {group.ctaLabel}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </SectionShell>

      {/* Final CTA */}
      <SectionShell className="border-t border-border">
        <CtaStrip />
      </SectionShell>
    </>
  );
}
