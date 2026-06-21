import type { ServiceGroup as ServiceGroupType } from "@/content/site";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ServiceGroupProps = ServiceGroupType & {
  variant?: "card" | "rail";
  className?: string;
};

export function ServiceGroup({
  slug,
  title,
  shortLabel,
  description,
  situation,
  services,
  ctaLabel,
  variant = "card",
  className,
}: ServiceGroupProps) {
  if (variant === "rail") {
    return (
      <div className={cn("group", className)}>
        {/* Phase header row */}
        <div className="flex items-baseline gap-4 border-b border-border pb-3">
          <span className="text-sm font-medium tabular-nums text-primary">
            {shortLabel}
          </span>
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        </div>

        {/* Situation → outcomes → inventory → CTA */}
        <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_2fr]">
          <div>
            {/* Situation: when this fits */}
            <p className="text-xs font-medium tracking-wide text-primary">
              Cuándo aplica
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {situation}
            </p>
            {/* Outcomes: what moves */}
            <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground">
              Qué lográs
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
          <div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {services.map((svc) => (
                <li
                  key={svc}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <span
                    className="h-1 w-1 shrink-0 rounded-full bg-primary/60"
                    aria-hidden="true"
                  />
                  {svc}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Button size="sm" asChild>
                <a
                  href={`${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(`Hola Quenual, me interesa ${title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ctaLabel}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Card variant — compact situation framing
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-6 sm:p-8",
        className,
      )}
    >
      <span className="mb-3 inline-block text-xs font-medium tracking-wide text-primary">
        {shortLabel} &mdash; {title}
      </span>
      <p className="text-sm text-muted-foreground">{description}</p>
      {situation && (
        <p className="mt-3 rounded-md border border-border/50 bg-muted/50 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Cuándo aplica: </span>
          {situation}
        </p>
      )}
      <ul className="mt-4 space-y-1.5">
        {services.map((service) => (
          <li
            key={service}
            className="flex items-center gap-2 text-sm text-foreground"
          >
            <span
              className="h-1 w-1 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            {service}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Button asChild>
          <a
            href={`${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(`Hola Quenual, me interesa ${title}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ctaLabel}
          </a>
        </Button>
      </div>
    </div>
  );
}
