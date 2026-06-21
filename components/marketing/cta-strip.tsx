import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaStripProps = {
  title?: string;
  description?: string;
  variant?: "default" | "light";
  className?: string;
};

export function CtaStrip({
  title = "¿Listo para empezar?",
  description = "Contanos qué estás construyendo, optimizando o validando. Respondemos por WhatsApp el mismo día hábil.",
  variant = "default",
  className,
}: CtaStripProps) {
  const isLight = variant === "light";

  return (
    <div
      className={cn(
        "rounded-2xl px-6 py-12 text-center sm:px-12",
        isLight ? "bg-transparent" : "border border-border bg-card",
        className,
      )}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
        {description}
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button size="lg" asChild>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribinos por WhatsApp
          </a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href={siteConfig.contact.emailHref}>
            {siteConfig.contact.emailLabel}
          </a>
        </Button>
      </div>
    </div>
  );
}
