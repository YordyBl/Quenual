import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              {siteConfig.brand.name}
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {siteConfig.brand.tagline}
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Páginas
            </h3>
            <ul className="mt-3 space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold text-foreground">
              Contacto
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              <Button variant="link" className="h-auto justify-start p-0 text-sm" asChild>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </Button>
              <Button variant="link" className="h-auto justify-start p-0 text-sm" asChild>
                <a href={siteConfig.contact.emailHref}>
                  {siteConfig.contact.emailLabel}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.brand.name}. Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  );
}
