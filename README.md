# 🎭 Times Up - Le Jeu Multijoueur

Un jeu Times Up en ligne, multijoueur et en temps réel, construit avec Next.js 16, TypeScript, Prisma et Pusher.

## 🚀 Stack Technique

- **Framework**: Next.js 16 (App Router)
- **UI**: Shadcn/ui + Tailwind CSS
- **Base de données**: PostgreSQL + Prisma ORM
- **Temps réel**: Pusher
- **Validation**: Zod
- **Language**: TypeScript (mode strict)

## 📦 Prérequis

- Node.js 18+
- pnpm 8+
- PostgreSQL (ou Docker)
- Compte Pusher (gratuit) pour le temps réel

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/your-username/tymzup.git
cd tymzup
```

### 2. Installer les dépendances

```bash
pnpm install
```

### 3. Configuration des variables d'environnement

Copier le fichier d'exemple et le configurer :

```bash
cp .env.example .env
```

Modifier `.env` avec vos valeurs :

```env
# Base de données PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/timesup?schema=public"

# Pusher (créer un compte sur https://pusher.com)
NEXT_PUBLIC_PUSHER_APP_KEY="your_pusher_key"
NEXT_PUBLIC_PUSHER_CLUSTER="eu"
PUSHER_APP_ID="your_app_id"
PUSHER_SECRET="your_pusher_secret"

# URL de l'application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Initialiser la base de données

```bash
# Générer le client Prisma
pnpm db:generate

# Appliquer les migrations
pnpm db:migrate

# Peupler la base avec les cartes initiales
pnpm db:seed
```

### 5. Lancer le serveur de développement

```bash
pnpm dev
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000)

## 📚 Scripts disponibles

| Script | Description |
|--------|-------------|
| `pnpm dev` | Lance le serveur de développement |
| `pnpm build` | Build de production |
| `pnpm start` | Lance le serveur de production |
| `pnpm lint` | Vérifie le code avec ESLint |
| `pnpm lint:fix` | Corrige automatiquement les erreurs ESLint |
| `pnpm format` | Formate le code avec Prettier |
| `pnpm db:generate` | Génère le client Prisma |
| `pnpm db:migrate` | Applique les migrations |
| `pnpm db:push` | Push le schéma sans migration |
| `pnpm db:seed` | Peuple la base avec les données initiales |
| `pnpm db:studio` | Lance Prisma Studio (interface visuelle) |
| `pnpm db:reset` | Réinitialise la base de données |

## 🗂️ Structure du projet

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Page d'accueil
│   ├── game/
│   │   └── page.tsx       # Page de jeu
│   └── layout.tsx
├── components/
│   ├── ui/                # Composants Shadcn
│   ├── game/              # Composants spécifiques au jeu
│   └── shared/            # Composants partagés
├── hooks/                 # Hooks personnalisés
│   ├── use-game.ts       # Logique du jeu
│   ├── use-timer.ts      # Gestion du timer
│   ├── use-toast.ts      # Notifications toast
│   └── use-pusher.ts     # Temps réel
├── lib/
│   ├── utils.ts          # Utilitaires (cn, etc.)
│   ├── prisma.ts         # Client Prisma singleton
│   ├── game-logic.ts     # Logique de jeu pure
│   ├── validations.ts    # Schémas Zod
│   ├── pusher-client.ts  # Client Pusher
│   └── pusher-server.ts  # Serveur Pusher
├── constants/
│   └── game.ts           # Constantes du jeu
├── types/
│   └── game.ts           # Types TypeScript
└── prisma/
    ├── schema.prisma     # Schéma de la BDD
    └── seed.ts           # Script de seeding
```

## 🎮 Règles du jeu

Times Up se joue en 3 manches :

1. **Manche 1 - Description libre** : Décrivez le personnage avec tous les mots que vous voulez (sauf le nom !)
2. **Manche 2 - Un seul mot** : Un seul mot autorisé pour faire deviner
3. **Manche 3 - Mime** : Plus de paroles, uniquement des gestes !

Les mêmes cartes sont utilisées dans les 3 manches, ce qui facilite la mémorisation au fil du jeu.

## 🎯 Fonctionnalités

- [x] Création de partie avec code unique
- [x] Rejoindre une partie existante
- [x] Gestion des équipes
- [x] Soumission des cartes par les joueurs
- [x] Timer configurable
- [x] Scores en temps réel
- [x] Plus de 100 cartes pré-définies
- [ ] Mode spectateur
- [ ] Historique des parties
- [ ] Classement des joueurs

## 🔧 Configuration PostgreSQL avec Docker

Si vous n'avez pas PostgreSQL installé :

```bash
docker run --name timesup-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=timesup -p 5432:5432 -d postgres:15
```

## 📱 Responsive Design

L'application est optimisée pour une utilisation mobile-first, car la plupart des joueurs utiliseront leur téléphone pendant la partie.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 License

MIT
