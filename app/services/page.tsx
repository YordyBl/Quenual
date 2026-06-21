import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { ServiceGroup } from "@/components/marketing/service-group";
import { CtaStrip } from "@/components/marketing/cta-strip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Build, optimize, and validate your digital products with Quenual. Explore our service catalog for startups and founders.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <SectionShell className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-medium tracking-widest text-primary uppercase">
            Three phases, one partner
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Every service Quenual delivers falls into one of three phases. They
            are designed to stack — you can start wherever you are and move
            forward when you are ready.
          </p>
        </div>
      </SectionShell>

      {/* Service phases — rail layout */}
      <SectionShell>
        <div className="mx-auto max-w-4xl space-y-12">
          {siteConfig.services.map((group, i) => (
            <div key={group.slug}>
              <ServiceGroup {...group} variant="rail" />
              {i < siteConfig.services.length - 1 && (
                <div className="mt-12 treeline-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </SectionShell>

      {/* CTA */}
      <SectionShell>
        <CtaStrip
          title="Not sure which phase fits?"
          description="Tell us what you are working on. We will recommend the right starting point — no commitment, just honest technical guidance."
        />
      </SectionShell>
    </>
  );
}
