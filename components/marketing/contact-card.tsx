import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ContactCardProps = {
  label: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  primary?: boolean;
  className?: string;
};

export function ContactCard({
  label,
  title,
  description,
  actionLabel,
  actionHref,
  primary = false,
  className,
}: ContactCardProps) {
  const isExternal =
    actionHref.startsWith("http") || actionHref.startsWith("mailto:");

  return (
    <div
      className={cn(
        "rounded-lg border p-6 sm:p-8",
        primary
          ? "border-primary/60 bg-primary/5 ring-1 ring-primary/10"
          : "border-border bg-card",
        className,
      )}
    >
      <span className="mb-3 inline-block text-xs font-medium tracking-wide text-muted-foreground">
        {label}
      </span>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-6">
        <Button
          variant={primary ? "default" : "outline"}
          size="lg"
          className="w-full sm:w-auto"
          asChild
        >
          <a
            href={actionHref}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {actionLabel}
          </a>
        </Button>
      </div>
    </div>
  );
}
