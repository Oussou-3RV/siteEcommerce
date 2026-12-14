"use client";

type ErrorPageProps = { error: Error & { digest?: string }; reset: () => void };

const ErrorPage = ({ reset }: ErrorPageProps) => (
  <main
    id="contenu"
    className="shell flex min-h-[60dvh] flex-col items-center justify-center py-20 text-center"
  >
    <h1 className="text-4xl font-extrabold tracking-[-0.035em] md:text-5xl">
      La page n’a pas pu s’afficher
    </h1>
    <p className="mt-4 max-w-[40ch] text-mist">
      Ton panier est conservé. Réessaie, ou écris au vendeur sur WhatsApp si le problème continue.
    </p>
    <button
      type="button"
      onClick={reset}
      className="mt-8 h-13 rounded-2xl bg-lime px-6 font-semibold text-ink transition-colors hover:bg-lime-bright"
    >
      Réessayer
    </button>
  </main>
);

export default ErrorPage;
