import Link from "next/link";

import { PHONE_DISPLAY } from "@/lib/whatsapp";

import { NAV_LINKS } from "./header";
import { Logo } from "./logo";

export const Footer = () => (
  <footer className="border-t border-line bg-panel">
    <div className="shell grid gap-8 pt-10 pb-28 md:grid-cols-[auto_1fr] md:gap-x-20 lg:pt-12">
      <div>
        <Logo />
        <a
          href={`tel:${PHONE_DISPLAY.replaceAll(" ", "")}`}
          className="mt-4 inline-flex min-h-11 items-center text-mist tabular-nums underline decoration-line-strong underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
      <div className="md:justify-self-end">
        <nav aria-label="Pied de page">
          <ul className="-ml-3 flex flex-wrap md:justify-end">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex h-11 items-center rounded-xl px-3 text-mist transition-colors hover:text-lime"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-pretty text-mist md:text-right">
          <strong className="font-semibold text-cream">Vente réservée aux adultes.</strong> La vape
          contient généralement de la nicotine, une substance addictive. Vérifie la composition du
          produit et respecte les conseils d’utilisation.
        </p>
      </div>
    </div>
  </footer>
);
