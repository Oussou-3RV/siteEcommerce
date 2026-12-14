import { contactLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./whatsapp-icon";

const TO_CONFIRM = [
  {
    term: "Disponibilité",
    detail: "Le vendeur vérifie le stock, les saveurs et les coloris du moment.",
  },
  {
    term: "Livraison",
    detail: "Indique ta zone dans le message : le vendeur te dit si elle est desservie, et quand.",
  },
  {
    term: "Frais et montant final",
    detail:
      "Le total du panier est une estimation, hors livraison. Le montant à payer t’est confirmé avant l’envoi.",
  },
  {
    term: "Paiement",
    detail: "Tu règles à la réception. Aucun paiement n’est demandé sur le site.",
  },
];

export const Infos = () => (
  <section
    id="infos"
    aria-labelledby="titre-infos"
    className="shell pt-24 pb-20 md:pt-28 md:pb-28"
  >
    <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div>
        <h2
          id="titre-infos"
          className="text-[clamp(1.875rem,1.4rem+2vw,2.75rem)] leading-tight font-extrabold tracking-[-0.035em]"
        >
          À confirmer avec le vendeur.
        </h2>
        <p className="mt-4 max-w-[42ch] leading-relaxed text-mist">
          Remplis ton panier, envoie-le sur WhatsApp avec ton nom et ta zone de livraison. Le reste
          se règle dans la conversation.
        </p>
        <a
          href={contactLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-2xl border border-line-strong px-5 font-semibold transition-colors hover:bg-raised"
        >
          <WhatsAppIcon className="size-5 text-lime" />
          Poser une question
          <span className="sr-only">sur WhatsApp (nouvel onglet)</span>
        </a>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {TO_CONFIRM.map(({ term, detail }) => (
          <div key={term} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="font-semibold">{term}</dt>
            <dd className="leading-relaxed text-pretty text-mist">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
