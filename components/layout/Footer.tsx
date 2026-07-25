import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="font-display text-2xl font-semibold">
            Deepsense<span className="text-accent">.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            {siteConfig.tagline}. Based in Kishoreganj, designing homes and
            workplaces across Bangladesh.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.16em] uppercase">
            Explore
          </h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.16em] uppercase">
            Visit
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            <li>{siteConfig.address.line1}</li>
            <li>{siteConfig.address.line2}</li>
            <li className="pt-2">{siteConfig.hours}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.16em] uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            <li>
              <a
                href={siteConfig.phoneHref}
                className="transition hover:text-white"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition hover:text-white"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.whatsapp}
                className="transition hover:text-white"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Serving {siteConfig.serviceAreas.join(" · ")}</span>
            <span className="hidden text-white/25 sm:inline" aria-hidden>
              ·
            </span>
            <a
              href="https://www.ororasoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Developed by OroraSoft Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
