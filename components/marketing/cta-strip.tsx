import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaStripProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function CtaStrip({
  title = "Ready to start?",
  description = "Let us know what you are building, optimizing, or validating. We respond via WhatsApp the same business day.",
  className,
}: CtaStripProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-12",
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
            Message via WhatsApp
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
