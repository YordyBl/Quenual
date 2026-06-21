import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, className, children }: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </section>
  );
}
