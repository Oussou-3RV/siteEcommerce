const numberFormat = new Intl.NumberFormat("fr-FR");

/** 10000 → « 10 000 » (espaces insécables) */
export const formatAmount = (amount: number) => numberFormat.format(amount);

export const formatPrice = (amount: number) => `${formatAmount(amount)} FCFA`;

export const pluralize = (count: number, singular: string, plural: string) =>
  `${count} ${count > 1 ? plural : singular}`;
