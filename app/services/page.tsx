import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { ServiceGroup } from "@/components/marketing/service-group";
import { ImageFrame } from "@/components/marketing/image-frame";
import { CtaStrip } from "@/components/marketing/cta-strip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Construí, optimizá y validá tus productos digitales con Quenual. Tres fases, un solo socio técnico para startups y fundadores.",
};

export default function ServicesPage() {
  const { services, pages } = siteConfig;

  return (
    <>
      {/* ── Page header ── shared intro component */}
      <SectionShell className="pt-24 sm:pt-32">
        <PageIntro
          eyebrow={pages.services.eyebrow}
          title={pages.services.title}
          intro={pages.services.intro}
        />
      </SectionShell>

      {/* ── Service groups ── situation → outcomes → inventory → CTA */}
      <SectionShell>
        <div className="mx-auto max-w-4xl space-y-12">
          {services.map((group, i) => (
            <div key={group.slug}>
              <ServiceGroup {...group} variant="rail" />
              {i < services.length - 1 && (
                <div className="mt-12 treeline-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </SectionShell>

      {/* ── Service image ── restrained, advisory tone */}
      {pages.services.image && (
        <SectionShell>
          <div className="mx-auto max-w-3xl">
            <ImageFrame
              image={pages.services.image}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </SectionShell>
      )}

      {/* ── Contextual CTA ── not sure where to start */}
      <SectionShell>
        <CtaStrip
          title={pages.services.ctaLabel}
          description="Contanos qué estás construyendo, optimizando o validando. Te orientamos sin compromiso sobre la fase que mejor se ajusta a tu momento."
        />
      </SectionShell>
    </>
  );
}
