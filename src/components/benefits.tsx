import { MapPin, MessageCircle, ShoppingBag } from "lucide-react";

const BENEFITS = [
  { icon: ShoppingBag, title: "Commande facile", text: "Ton panier envoyé sur WhatsApp" },
  { icon: MessageCircle, title: "Échange direct", text: "Confirme les détails avec le vendeur" },
  { icon: MapPin, title: "Livraison à convenir", text: "Zone et frais confirmés par message" },
];

export const Benefits = () => (
  <section aria-label="Comment ça se passe" className="shell mt-4 md:mt-6">
    <ul className="grid divide-y divide-line rounded-[24px] border border-line bg-panel md:grid-cols-3 md:divide-x md:divide-y-0">
      {BENEFITS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4 px-5 py-4 md:py-5 lg:px-6">
          <Icon aria-hidden="true" className="size-6 shrink-0 text-lime" strokeWidth={1.75} />
          <div>
            <p className="font-semibold">{title}</p>
            <p className="mt-0.5 text-sm text-mist">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
