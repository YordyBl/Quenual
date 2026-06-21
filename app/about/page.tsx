import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { ImageFrame } from "@/components/marketing/image-frame";
import { CtaStrip } from "@/components/marketing/cta-strip";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "¿Quiénes somos?",
  description:
    "Quenual es un socio técnico disciplinado para startups y fundadores. Conocé quiénes somos, a quiénes servimos y por qué existimos.",
};

export default function AboutPage() {
  const { brand, pages, contact } = siteConfig;

  return (
    <>
      {/* ── Page header ── shared intro component */}
      <SectionShell className="pt-24 sm:pt-32">
        <PageIntro
          eyebrow={pages.about.eyebrow}
          title={pages.about.title}
          intro={pages.about.intro}
        />
      </SectionShell>

      {/* ── Partner identity ── who we are, what we stand for */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
            {/* Left: identity narrative */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Quiénes somos
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {brand.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  A quiénes servimos
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Trabajamos con startups en etapa temprana y fundadores que
                  necesitan un equipo técnico que entienda producto, plazos y
                  riesgo. No somos un marketplace de desarrolladores ni una
                  fábrica de software genérica. Elegimos proyectos donde podemos
                  generar impacto real con disciplina de consultora.
                </p>
                <div className="mt-6 grid gap-1 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card/30 px-4 py-4">
                    <h3 className="text-sm font-semibold text-foreground">
                      Startups
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Desarrollo de MVP, auditorías técnicas, integración de IA
                      — sin contratar un CTO full-time.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-card/30 px-4 py-4">
                    <h3 className="text-sm font-semibold text-foreground">
                      Fundadores
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Socios de ejecución disciplinados para productos digitales
                      corporativos y sociales.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Por qué Quenual
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  El queñual es un árbol que crece donde otros no pueden — en la
                  altura de los Andes, con vientos fuertes y suelo pobre. Esa
                  capacidad de adaptación y resiliencia define cómo trabajamos:
                  encontramos soluciones donde otros ven límites, mantenemos la
                  disciplina bajo presión y entregamos valor sin depender de
                  condiciones ideales.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {brand.trustSignal}
                </p>
              </div>
            </div>

            {/* Right: corporate image — restrained identity */}
            {pages.about.image && (
              <div className="flex flex-col justify-start">
                <ImageFrame
                  image={pages.about.image}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            )}
          </div>
        </div>
      </SectionShell>

      {/* ── Proof anchors ── what we deliver, revisited */}
      <SectionShell className="border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Lo que entregamos
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {brand.proofPoints.map((point, i) => (
              <div
                key={point.label}
                className="rounded-lg border border-border bg-card/50 px-6 py-5"
              >
                <span
                  className="text-sm font-medium tabular-nums text-primary"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-foreground">
                  {point.label}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* ── Trust bridge to Enfoque ── contextual CTA */}
      <SectionShell>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Cómo trabajamos
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Nuestro método reduce la incertidumbre del fundador. Tres pasos
            claros, ciclos cortos y visibilidad constante — sin
            complejidad innecesaria.
          </p>
          <div className="mt-6">
            <Button variant="outline" size="lg" asChild>
              <Link href="/approach">
                {pages.about.secondaryCtaLabel}
              </Link>
            </Button>
          </div>
        </div>
      </SectionShell>

      {/* ── Final CTA ── persistent dual-channel */}
      <SectionShell className="border-t border-border">
        <CtaStrip
          title="Conversemos por WhatsApp"
          description="Contanos qué estás construyendo y cómo podemos ayudarte. Respondemos el mismo día hábil — sin formularios, sin bots."
        />
      </SectionShell>
    </>
  );
}
