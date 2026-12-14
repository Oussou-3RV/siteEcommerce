import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable" };

const NotFound = () => (
  <main
    id="contenu"
    className="shell flex min-h-[60dvh] flex-col items-center justify-center py-20 text-center"
  >
    <h1 className="text-4xl font-extrabold tracking-[-0.035em] md:text-5xl">Page introuvable</h1>
    <p className="mt-4 max-w-[40ch] text-mist">
      Cette adresse n’existe pas ou a changé. Tous les modèles sont dans le catalogue.
    </p>
    <Link
      href="/#catalogue"
      className="mt-8 flex h-13 items-center rounded-2xl bg-lime px-6 font-semibold text-ink transition-colors hover:bg-lime-bright"
    >
      Voir le catalogue
    </Link>
  </main>
);

export default NotFound;
