import Link from "next/link";
import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { CtaStrip } from "@/components/marketing/cta-strip";
import { ServiceGroup } from "@/components/marketing/service-group";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { brand, services, contact, pages, process } = siteConfig;

  return (
    <>
      {/* ── Thesis Hero ── asymmetric editorial with hero image */}
      <section className="relative overflow-hidden border-b border-border/70 bg-card/40">
        <div className="relative">
          {pages.home.image && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${pages.home.image.src})` }}
              aria-hidden="true"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-background via-background/88 to-background/72"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,17,23,0.18)_0%,rgba(11,17,23,0.5)_100%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid min-h-[78svh] max-w-6xl gap-10 py-8 sm:min-h-[70svh] sm:py-10 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:py-12 xl:min-h-[76svh]">
            {/* Left: thesis claim + CTAs */}
            <div className="flex flex-col justify-center px-4 sm:px-6 lg:pl-8 lg:pr-0">
              <p className="mb-3 text-sm font-medium tracking-wide text-primary">
                No somos una fábrica de software
              </p>
              <h1 className="max-w-3xl text-display text-3xl leading-tight font-normal text-foreground sm:text-4xl lg:text-5xl">
                {brand.thesis}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/78">
                {brand.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pages.home.ctaLabel}
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/services">
                    {pages.home.secondaryCtaLabel}
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-end px-4 sm:px-6 lg:justify-center lg:pl-0 lg:pr-8">
              <div className="rounded-2xl border border-border/70 bg-background/58 px-5 py-6 backdrop-blur-sm sm:px-6 sm:py-8">
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Lo que entregamos
                </p>
                <ol className="mt-5 flex list-none flex-col gap-5">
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
                        <p className="mt-0.5 text-sm text-foreground/72">
                          {point.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Treeline contour — section closure */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="treeline-divider" aria-hidden="true" />
        </div>
      </section>

      {/* ── Trust Bridge ── keeps the premium thesis grounded */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 rounded-2xl border border-border bg-card/40 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="text-sm font-medium tracking-wide text-primary">
                Por qué nos eligen
              </p>
              <p className="mt-4 text-xl leading-relaxed text-foreground sm:text-2xl">
                {brand.trustSignal}
              </p>
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>Alcance claro antes de escribir una sola línea crítica.</p>
              <p>Iteraciones visibles para que el fundador no opere a ciegas.</p>
              <p>Decisiones técnicas orientadas a negocio, no a volumen.</p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* ── Strategic Service Preview ── three phases, situation-framed */}
      <SectionShell className="border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Tres fases, un solo socio
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Cada servicio de Quenual responde a una fase clara. Están pensados
            para apilarse — podés empezar donde estés y avanzar cuando estés
            listo.
          </p>

          <div className="mt-10 space-y-12">
            {services.map((group) => (
              <ServiceGroup key={group.slug} {...group} variant="rail" />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/services">Ver todos los servicios</Link>
            </Button>
          </div>
        </div>
      </SectionShell>

      {/* ── Trust Bridge ── method clarity reduces uncertainty */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Cómo trabajamos
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Nuestro método reduce la incertidumbre del fundador. Escuchamos tu
            contexto, ejecutamos con disciplina de consultora y te preparamos
            para escalar con autonomía.
          </p>

          <div className="mt-10 space-y-8">
            {process.map((step) => (
              <div key={step.step} className="flex gap-6">
                <span className="mt-1 shrink-0 text-sm font-medium tabular-nums text-primary">
                  {step.step}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* ── Audience Fit ── who we serve, intentionally narrow */}
      <SectionShell className="border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Para fundadores que ejecutan
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Trabajamos con startups y fundadores que necesitan un socio técnico
            que entienda producto, plazos y riesgo. No encajamos con cualquiera
            — y eso es intencional.
          </p>
          <div className="mt-8 grid gap-1 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card/30 px-4 py-4">
              <h3 className="text-sm font-semibold text-foreground">
                Startups
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Equipos en etapa temprana que necesitan desarrollo de MVP,
                auditorías técnicas o integración de IA sin contratar un CTO
                full-time.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card/30 px-4 py-4">
              <h3 className="text-sm font-semibold text-foreground">
                Fundadores
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Fundadores solos o equipos chicos que buscan un socio de
                ejecución disciplinado para productos digitales corporativos y
                sociales.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* ── Final CTA ── persistent dual-channel */}
      <SectionShell className="border-t border-border">
        <CtaStrip />
      </SectionShell>
    </>
  );
}
