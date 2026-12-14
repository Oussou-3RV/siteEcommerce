# ODS (OD Services)

Boutique en ligne de cigarettes électroniques. Le client compose son panier, puis envoie sa commande au vendeur sur WhatsApp. Aucun paiement n'est effectué sur le site.

Next.js (App Router), TypeScript, Tailwind CSS.

## Lancer le site en local

Node.js 20.9 ou plus récent est nécessaire.

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:3000.

| Commande        | Rôle                                  |
| --------------- | ------------------------------------- |
| `npm run dev`   | Serveur de développement              |
| `npm run build` | Version de production                 |
| `npm start`     | Lance la version de production        |
| `npm run lint`  | Vérifie le code                       |

## Mettre le site en ligne

### 1. Envoyer le code sur GitHub

Crée un dépôt vide sur https://github.com/new (sans README ni .gitignore), puis :

```bash
git remote add origin https://github.com/TON-COMPTE/TON-DEPOT.git
git push -u origin main
```

### 2. Déployer sur Vercel

1. Ouvre https://vercel.com/new et connecte ton compte GitHub.
2. Importe le dépôt. Vercel reconnaît Next.js : garde les réglages proposés.
3. Clique sur **Deploy**.

Aucune variable d'environnement n'est nécessaire. Chaque `git push` sur `main` met ensuite le site à jour.

Pour utiliser un nom de domaine : **Settings → Domains** dans le projet Vercel.

## Modifier la boutique

| Quoi                                   | Où                                      |
| -------------------------------------- | --------------------------------------- |
| Produits, prix, descriptions, badges   | `src/lib/products.ts`                   |
| Photos                                 | `src/assets/products/`                  |
| Numéro WhatsApp et texte du message    | `src/lib/whatsapp.ts`                   |
| Couleurs et polices                    | `src/app/globals.css`                   |
| Informations de commande               | `src/components/infos.tsx`              |

Chaque produit utilise deux photos : `card` (carrée, au moins 700 px) pour le catalogue et `hero` (format 6:5) pour le carrousel. Les filtres par marque et par type se mettent à jour automatiquement.
