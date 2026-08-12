import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { campaignServices } from "@/data/campaignServices";
import { LogoIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#contacto", label: "Contacto" },
];

export function Footer() {
  const socials = [
    { name: "Instagram", href: siteConfig.instagram },
    { name: "Facebook", href: siteConfig.facebook },
    {
      name: "WhatsApp",
      href: `https://wa.me/${siteConfig.whatsapp}`,
    },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 md:grid-cols-4">
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <LogoIcon className="h-7 w-7 text-brand" strokeWidth={1.4} />
            <span className="font-heading text-lg font-semibold text-brand">
              {siteConfig.name}
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/65">
            {siteConfig.tagline}.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground uppercase">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/65 transition-colors hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground uppercase">
            Servicios destacados
          </h3>
          <ul className="mt-4 space-y-2.5">
            {campaignServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/${service.slug}`}
                  className="text-sm text-foreground/65 transition-colors hover:text-brand"
                >
                  {service.nombreCorto}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground uppercase">
            Contacto
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground/65">
            <li>WhatsApp / Tel: {siteConfig.whatsappDisplay}</li>
            <li>{siteConfig.address}</li>
          </ul>

          {socials.length > 0 && (
            <div className="mt-5 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-brand hover:text-brand-dark"
                >
                  {s.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-border px-5 py-6 text-center text-xs text-foreground/50 sm:px-8">
        © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
