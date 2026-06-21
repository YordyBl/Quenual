"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          "motion-safe:transition-opacity motion-safe:duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <nav
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-border bg-background p-6 shadow-2xl",
          "motion-safe:transition-transform motion-safe:duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
        aria-label="Navegación móvil"
      >
        {/* Close button */}
        <div className="flex items-center justify-end">
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Cerrar navegación"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <ul className="mt-8 flex flex-col gap-3">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className={cn(
                  "block rounded-md px-3 py-2 text-base transition-colors hover:bg-accent",
                  pathname === item.href
                    ? "text-foreground font-medium"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Treeline divider */}
        <div className="my-6 treeline-divider" aria-hidden="true" />

        {/* WhatsApp CTA */}
        <div className="mt-auto">
          <Button size="lg" className="w-full" asChild>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              WhatsApp
            </a>
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Respondemos el mismo día hábil
          </p>
        </div>
      </nav>
    </>
  );
}
