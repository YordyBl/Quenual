import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  className?: string;
};

export function PageIntro({
  eyebrow,
  title,
  intro,
  className,
}: PageIntroProps) {
  return (
    <div className={cn("mx-auto max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-3 text-sm font-medium tracking-wide text-primary">
          {eyebrow}
        </p>
      )}
      <h1 className="text-display text-3xl font-normal leading-tight text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {intro}
      </p>
    </div>
  );
}
