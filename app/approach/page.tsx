import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { ImageFrame } from "@/components/marketing/image-frame";
import { CtaStrip } from "@/components/marketing/cta-strip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enfoque",
  description:
    "Tres pasos disciplinados: escuchar y definir, ejecutar con ciclos cortos, transferir y escalar. Conocé cómo Quenual reduce el riesgo del fundador.",
};

export default function ApproachPage() {
  const { process, pages } = siteConfig;

  return (
    <>
      {/* ── Page header ── shared intro component */}
      <SectionShell className="pt-24 sm:pt-32">
        <PageIntro
          eyebrow={pages.approach.eyebrow}
          title={pages.approach.title}
          intro={pages.approach.intro}
        />
      </SectionShell>

      {/* ── The method ── 3-step cycle with delivery principles */}
      <SectionShell>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Nuestro método
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Tres pasos que se repiten en cada proyecto. Diseñados para reducir
            incertidumbre, mantener visibilidad y entregar valor medible desde
            la primera iteración.
          </p>

          <div className="mt-10 space-y-10">
            {process.map((step) => (
              <div key={step.step} className="flex gap-6">
                <span className="mt-0.5 shrink-0 text-sm font-medium tabular-nums text-primary">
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

      {/* ── Delivery principles ── what governs execution */}
      <SectionShell className="border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Principios de entrega
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            No todos los proyectos necesitan lo mismo, pero todos se benefician
            de reglas claras. Estos principios gobiernan cada entrega de
            Quenual.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Ciclos cortos",
                body: "Iteraciones de entrega frecuente con visibilidad constante. Cada ciclo suma valor medible, no documentación interminable.",
              },
              {
                title: "Alcance consciente",
                body: "Definimos juntos el mínimo necesario con máximo impacto. Priorizamos lo que reduce el riesgo del fundador, no lo que llena un backlog.",
              },
              {
                title: "Transferencia real",
                body: "No generamos dependencia. Documentamos, transferimos conocimiento y te dejamos listo para iterar por tu cuenta cuando estés listo.",
              },
            ].map((principle) => (
              <div
                key={principle.title}
                className="rounded-lg border border-border bg-card/50 px-6 py-6"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* ── Impact image ── restrained proof moment */}
      {pages.approach.image && (
        <SectionShell>
          <div className="mx-auto max-w-3xl">
            <ImageFrame
              image={pages.approach.image}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </SectionShell>
      )}

      {/* ── Risk-reduction CTA ── method → action */}
      <SectionShell className="border-t border-border">
        <CtaStrip
          title="Aplicá este enfoque a tu proyecto"
          description="Contanos qué necesitás construir, optimizar o validar. Aplicamos el método desde la primera conversación — sin compromiso, con orientación real."
        />
      </SectionShell>
    </>
  );
}
