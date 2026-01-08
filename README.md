# Plateforme AVEIA

Plateforme de mise en relation entre formateurs et particuliers pour la vente de formations en ligne.

## Technologies

- **Next.js 16** avec App Router
- **TypeScript**
- **Prisma** avec PostgreSQL
- **NextAuth.js** pour l'authentification
- **Stripe** pour les paiements
- **Tailwind CSS** pour le styling
- **YouTube** pour l'hébergement vidéo

## Installation

1. Cloner le projet
2. Installer les dépendances :
```bash
npm install
```

3. Configurer les variables d'environnement :
Créer un fichier `.env` à la racine avec :
```
DATABASE_URL="postgresql://user:password@localhost:5432/aveia?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

4. Initialiser la base de données :
```bash
npx prisma generate
npx prisma migrate dev
```

5. Lancer le serveur de développement :
```bash
npm run dev
```

## Structure du projet

- `app/` - Pages et routes Next.js
  - `(public)/` - Pages publiques
  - `(auth)/` - Pages d'authentification
  - `(dashboard)/` - Dashboards (formateur, client, admin)
  - `api/` - Routes API
- `components/` - Composants React réutilisables
- `lib/` - Utilitaires et configurations
- `prisma/` - Schéma de base de données

## Fonctionnalités

### Pour les clients
- Parcourir le catalogue de formations
- Acheter des formations
- Accéder aux vidéos des formations achetées

### Pour les formateurs
- Créer et gérer des formations
- Modifier les tarifs
- Visualiser les statistiques de rendements

### Pour les admins
- Gérer les utilisateurs
- Modérer les formations
- Visualiser les statistiques globales

## Scripts disponibles

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Construire pour la production
- `npm run build:push` - Construire et pousser automatiquement vers GitHub (après configuration)
- `npm run start` - Lancer le serveur de production
- `npm run db:generate` - Générer le client Prisma
- `npm run db:migrate` - Exécuter les migrations
- `npm run db:studio` - Ouvrir Prisma Studio

## Workflow Git / GitHub

Ce projet est configuré pour pousser automatiquement vers GitHub après chaque build réussi.

### Configuration initiale

1. Suivez les instructions dans [`GITHUB_SETUP.md`](GITHUB_SETUP.md) pour configurer votre dépôt GitHub
2. Configurez votre identité Git :
   ```bash
   git config user.name "Votre Nom"
   git config user.email "votre.email@example.com"
   ```

### Utilisation

Après avoir modifié votre code, utilisez simplement :

```bash
npm run build:push
```

Ce script va :
1. Construire votre application Next.js
2. Si le build réussit, commiter automatiquement tous les changements
3. Pousser vers GitHub sur la branche actuelle

**Note** : Le script ne poussera rien si le build échoue, garantissant que seuls les builds réussis sont synchronisés.
