# Configuration GitHub - Instructions

Ce guide vous explique comment configurer votre dépôt GitHub pour l'auto-push après chaque build.

## Étape 1 : Créer le dépôt sur GitHub

1. Allez sur [GitHub.com](https://github.com) et connectez-vous
2. Cliquez sur le bouton **"+"** en haut à droite, puis sélectionnez **"New repository"**
3. Configurez votre dépôt :
   - **Repository name** : `aveia-platforme` (ou le nom de votre choix)
   - **Description** : Optionnel
   - **Visibility** : Choisissez **Private** (recommandé) ou **Public**
   - **NE PAS** cocher "Initialize this repository with a README" (le dépôt local existe déjà)
4. Cliquez sur **"Create repository"**

## Étape 2 : Configurer le remote Git

Une fois le dépôt créé, GitHub vous affichera des instructions. Utilisez la commande suivante dans votre terminal :

```bash
cd "C:\Users\Planet Fenua\OneDrive\Bureau\AVEIA PLATEFORME\aveia-platforme"
git remote add origin https://github.com/VOTRE_USERNAME/aveia-platforme.git
```

**Remplacez `VOTRE_USERNAME`** par votre nom d'utilisateur GitHub.

### Alternative : Utiliser SSH

Si vous préférez utiliser SSH (recommandé pour plus de sécurité) :

```bash
git remote add origin git@github.com:VOTRE_USERNAME/aveia-platforme.git
```

## Étape 3 : Configurer l'authentification GitHub

### Option A : Personal Access Token (PAT) - Recommandé

1. Allez sur GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. Cliquez sur **"Generate new token (classic)"**
3. Configurez le token :
   - **Note** : `aveia-platforme-auto-push`
   - **Expiration** : Choisissez une durée (ou "No expiration" pour le développement)
   - **Scopes** : Cochez au minimum **`repo`** (accès complet aux dépôts)
4. Cliquez sur **"Generate token"**
5. **Copiez le token** (vous ne pourrez plus le voir après)

#### Configurer Git Credential Manager (Windows)

Windows utilisera automatiquement le Credential Manager. Lors du premier push, entrez :
- **Username** : Votre nom d'utilisateur GitHub
- **Password** : Le Personal Access Token (PAS votre mot de passe GitHub)

### Option B : GitHub CLI

Installez GitHub CLI et authentifiez-vous :

```bash
# Installer GitHub CLI (si pas déjà installé)
winget install GitHub.cli

# S'authentifier
gh auth login
```

## Étape 3.5 : Configurer votre identité Git

Avant de faire votre premier commit, configurez votre nom et email Git :

```bash
cd "C:\Users\Planet Fenua\OneDrive\Bureau\AVEIA PLATEFORME\aveia-platforme"

# Configuration locale (uniquement pour ce projet)
git config user.name "Votre Nom"
git config user.email "votre.email@example.com"

# OU configuration globale (pour tous vos projets Git)
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"
```

## Étape 4 : Premier commit et push

Avant d'utiliser `build:push`, faites un premier commit manuel :

```bash
cd "C:\Users\Planet Fenua\OneDrive\Bureau\AVEIA PLATEFORME\aveia-platforme"

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit"

# Push vers GitHub
git push -u origin main
```

**Note** : Si votre branche s'appelle `master` au lieu de `main`, utilisez :
```bash
git push -u origin master
```

## Étape 5 : Vérifier la configuration

Vérifiez que tout est bien configuré :

```bash
# Vérifier le remote
git remote -v

# Vérifier la branche actuelle
git branch
```

## Utilisation

Une fois configuré, utilisez simplement :

```bash
npm run build:push
```

Ce script va :
1. ✅ Construire votre application Next.js
2. ✅ Si le build réussit, ajouter tous les fichiers modifiés
3. ✅ Créer un commit automatique avec timestamp
4. ✅ Pousser vers GitHub

## Dépannage

### Erreur : "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/VOTRE_USERNAME/aveia-platforme.git
```

### Erreur : "Authentication failed"
- Vérifiez que vous utilisez un Personal Access Token et non votre mot de passe
- Réinitialisez les credentials Windows : **Paramètres Windows** → **Gestionnaire d'identifiants** → **Identifiants Windows** → Supprimez les entrées GitHub

### Erreur : "branch 'main' does not exist"
Votre branche s'appelle peut-être `master`. Modifiez le script `auto-push.js` ou renommez votre branche :
```bash
git branch -M main
```

## Sécurité

- ✅ Les fichiers `.env*` sont automatiquement ignorés par Git (défini dans `.gitignore`)
- ✅ Ne commitez JAMAIS vos clés API, tokens ou mots de passe
- ✅ Utilisez des Personal Access Tokens avec des permissions limitées
- ✅ Pour la production, utilisez des secrets GitHub Actions ou des variables d'environnement
