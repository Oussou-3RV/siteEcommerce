import type { CartItem } from "./cart-store";
import { formatPrice } from "./format";

/** Numéro du vendeur au format attendu par wa.me : chiffres uniquement, sans « + » ni espaces (le 0 initial est conservé). */
export const WHATSAPP_NUMBER = "2250748217070";

export const PHONE_DISPLAY = "+225 07 48 21 70 70";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Les espaces insécables s'affichent mal sur certains téléphones : on les remplace. */
const plainPrice = (amount: number) => formatPrice(amount).replace(/[  ]/g, " ");

export const buildOrderMessage = (items: readonly CartItem[], total: number) =>
  [
    "Bonjour ODS, je souhaite passer commande :",
    "",
    ...items.map(
      ({ product, quantity }) =>
        `• ${quantity} x ${product.name} (${plainPrice(product.price)}) = ${plainPrice(product.price * quantity)}`,
    ),
    "",
    `Total estimé : ${plainPrice(total)} (hors livraison)`,
    "",
    "Nom (à compléter) : ",
    "Zone de livraison (à compléter) : ",
    "",
    "Merci de me confirmer la disponibilité, les frais de livraison et le montant final.",
  ].join("\n");

export const orderLink = (items: readonly CartItem[], total: number) =>
  whatsappLink(buildOrderMessage(items, total));

export const contactLink = whatsappLink(
  "Bonjour ODS, j'aimerais avoir des informations sur vos produits.",
);
