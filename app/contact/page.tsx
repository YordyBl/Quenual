import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { ContactCard } from "@/components/marketing/contact-card";
import { CtaStrip } from "@/components/marketing/cta-strip";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Quenual por WhatsApp o correo electrónico. Sin formularios, sin bots — una conversación directa con el equipo.",
};

export default function ContactPage() {
  const { contact, pages } = siteConfig;

  return (
    <>
      {/* ── Page header ── shared intro component */}
      <SectionShell className="pt-24 sm:pt-32">
        <PageIntro
          eyebrow={pages.contact.eyebrow}
          title={pages.contact.title}
          intro={pages.contact.intro}
        />
      </SectionShell>

      {/* ── Contact channels ── WhatsApp primary, email secondary */}
      <SectionShell>
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          <ContactCard
            label="Canal principal"
            title="WhatsApp"
            description="El camino más rápido a una conversación real. Respondemos el mismo día hábil — compartí tu idea y la tomamos desde ahí."
            actionLabel="Escribir por WhatsApp"
            actionHref={contact.whatsappHref}
            primary
          />
          <ContactCard
            label="Canal formal"
            title="Correo electrónico"
            description="¿Preferís un hilo formal? Escribinos con los detalles de tu proyecto, alcance o plazos. Te respondemos en un día hábil."
            actionLabel={contact.emailLabel}
            actionHref={contact.emailHref}
          />
        </div>
      </SectionShell>

      {/* ── Response flow ── qué esperar después de contactarnos */}
      <SectionShell>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-lg border border-border bg-card px-6 py-10 sm:px-12">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Qué pasa después de que nos escribís
              </h2>

              <div className="mt-10 space-y-8">
                {[
                  {
                    step: "01",
                    title: "Nos escribís",
                    body: "Contanos qué estás construyendo, optimizando o validando. No necesitás un brief formal — unas frases alcanzan.",
                  },
                  {
                    step: "02",
                    title: "Respondemos rápido",
                    body: "Esperá una respuesta el mismo día hábil. Hacemos preguntas para aclarar el contexto y confirmamos si somos el socio adecuado.",
                  },
                  {
                    step: "03",
                    title: "Proponemos próximos pasos",
                    body: "Si hay encaje, definimos un punto de partida práctico — una llamada de alcance, una auditoría ligera o un primer compromiso directo.",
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

      {/* ── Treeline divider */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="treeline-divider" aria-hidden="true" />
      </div>

      {/* ── Final CTA ── persistent dual-channel */}
      <SectionShell>
        <CtaStrip
          title="¿Listo para empezar?"
          description="Empezá una conversación por WhatsApp o correo — lo que te quede más cómodo. Estamos para fundadores que van en serio."
        />
      </SectionShell>
    </>
  );
}
