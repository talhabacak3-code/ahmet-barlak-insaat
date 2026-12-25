import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { directionsHref, site, whatsappHref } from "@/content/site";

export function Footer() {
  const wa = whatsappHref();
  return (
    <footer className="on-dark bg-ink pb-24 text-paper md:pb-10" data-hide-callbar>
      <div className="shell">
        <div className="grid gap-12 pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" className="h-14 md:h-16" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/65">{site.description}</p>
          </div>

          <nav aria-label="Alt menü" className="md:col-span-2">
            <p className="label mb-4 text-paper/50">Sayfalar</p>
            <ul className="grid gap-2 ui-menu text-menu">
              <li>
                <Link href="/" className="u-link transition-colors hover:text-brand-soft">
                  Ana Sayfa
                </Link>
              </li>
              {site.nav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="u-link transition-colors hover:text-brand-soft">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="label mb-4 text-paper/50">Hizmetler</p>
            <ul className="grid gap-2 ui-menu text-menu">
              {site.services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/hizmetler#${s.slug}`} className="u-link transition-colors hover:text-brand-soft">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label mb-4 text-paper/50">Merkez</p>
            <address className="text-sm not-italic leading-relaxed text-paper/80">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <ul className="mt-5 grid gap-2 text-sm">
              <li>
                <a href={site.phone.href} className="u-link transition-colors hover:text-brand-soft">
                  {site.phone.display}
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="u-link transition-colors hover:text-brand-soft">
                    WhatsApp ↗
                  </a>
                </li>
              )}
              <li>
                <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="u-link transition-colors hover:text-brand-soft">
                  Yol tarifi ↗
                </a>
              </li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-link transition-colors hover:text-brand-soft">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="label mt-16 flex flex-col gap-3 border-t border-paper/15 pt-6 text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="hidden md:block">{site.coordinates} · Afyonkarahisar</span>
          <a href="#icerik" className="u-link w-fit text-paper/70 hover:text-paper">
            Başa dön ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
