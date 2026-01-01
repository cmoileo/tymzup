# Copilot Instructions - Times Up Web App

## Stack Technique
- **Framework**: Next.js 16 (App Router)
- **UI Components**: Shadcn/ui
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict mode)
- **State Management**: React hooks + Context API pour l'état global
- **Database**: Prisma

## Architecture MVVM

### Model (Modèles de données)
- Placer dans `/src/models/` ou `/src/types/`
- Définir les interfaces TypeScript strictes
- Exemple:
```typescript
// models/game.ts
export interface Player {
  id: string;
  name: string;
  team: 'A' | 'B';
}

export interface Card {
  id: string;
  text: string;
}

export interface GameState {
  players: Player[];
  currentRound: 1 | 2 | 3;
  currentTeam: 'A' | 'B';
  cards: Card[];
  usedCards: string[];
  scores: { A: number; B: number };
}
```

### View (Composants React)
- Placer dans `/src/components/`
- **Découpage**: Un composant = une responsabilité
- **Pas de logique métier** dans les composants
- Uniquement présentation et événements UI
- Utiliser Shadcn/ui pour les composants de base
```typescript
// components/game-card.tsx
interface GameCardProps {
  card: Card;
  onSkip: () => void;
  onSuccess: () => void;
}

export function GameCard({ card, onSkip, onSuccess }: GameCardProps) {
  return (
    <Card>
      <CardContent>{card.text}</CardContent>
      <CardFooter>
        <Button onClick={onSkip}>Skip</Button>
        <Button onClick={onSuccess}>Found!</Button>
      </CardFooter>
    </Card>
  );
}
```

### ViewModel (Hooks personnalisés)
- Placer dans `/src/hooks/`
- Contient toute la logique métier
- Gère l'état et les actions
- Expose des fonctions claires au View
```typescript
// hooks/use-game.ts
export function useGame() {
  const [gameState, setGameState] = useState<GameState>(initialState);
  
  const startRound = useCallback(() => {
    // Logique de démarrage
  }, []);
  
  const skipCard = useCallback(() => {
    // Logique de skip
  }, []);
  
  return { gameState, startRound, skipCard };
}
```

## Principes de Développement

### DRY (Don't Repeat Yourself)
- **Extraire les logiques répétées** en hooks ou utils
- **Composants réutilisables**: créer des variantes avec props
- **Constantes centralisées**: `/src/constants/game.ts`
```typescript
// constants/game.ts
export const GAME_CONFIG = {
  ROUND_DURATION: 60, // secondes
  MIN_PLAYERS: 4,
  CARDS_PER_ROUND: 40,
} as const;
```

### KISS (Keep It Simple, Stupid)
- **Éviter la sur-ingénierie**: pas de patterns complexes si non nécessaire
- **Fonctions courtes**: max 20-30 lignes
- **Nommage explicite**: `handleCardSuccess` plutôt que `doAction`
- **Pas d'abstraction prématurée**: attendre d'avoir 3 usages avant d'abstraire

### No Slop (Code propre)
❌ **À éviter**:
- Commentaires évidents: `// Increment counter`
- Console.log oubliés
- Code mort ou commenté
- Variables `temp`, `data`, `item`
- any en TypeScript
- Composants > 200 lignes

✅ **À faire**:
- Types stricts partout
- Error boundaries
- Loading states
- Empty states
- Accessibilité (aria-labels)

## Structure de Projet
```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Page d'accueil
│   ├── game/
│   │   └── page.tsx       # Page de jeu
│   └── layout.tsx
├── components/
│   ├── ui/                # Shadcn components
│   ├── game/              # Composants spécifiques au jeu
│   └── shared/            # Composants partagés
├── hooks/
│   ├── use-game.ts
│   ├── use-timer.ts
│   └── use-sound.ts
├── models/
│   └── game.ts
├── constants/
│   └── game.ts
├── lib/
│   ├── utils.ts           # Fonctions utilitaires
│   └── game-logic.ts      # Logique pure (testable)
└── types/
    └── index.ts
```

## Conventions de Code

### Nommage
- **Composants**: PascalCase (`GameCard.tsx`)
- **Hooks**: camelCase avec `use` (`useGame.ts`)
- **Fonctions**: camelCase (`calculateScore`)
- **Constantes**: UPPER_SNAKE_CASE (`MAX_PLAYERS`)
- **Types/Interfaces**: PascalCase (`GameState`)

### TypeScript
```typescript
// ✅ Bon
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

// ❌ Mauvais
interface ButtonProps {
  label: any;
  onClick: Function;
}
```

### Imports
```typescript
// Ordre:
// 1. React et Next.js
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// 2. Librairies externes
import { Button } from '@/components/ui/button';

// 3. Imports locaux (hooks, types, utils)
import { useGame } from '@/hooks/use-game';
import type { GameState } from '@/models/game';
```

### Composants
```typescript
// ✅ Structure recommandée
export function GameTimer({ duration, onEnd }: GameTimerProps) {
  // 1. Hooks
  const [timeLeft, setTimeLeft] = useState(duration);
  
  // 2. Callbacks
  const handleTick = useCallback(() => {
    setTimeLeft(prev => prev - 1);
  }, []);
  
  // 3. Effects
  useEffect(() => {
    // Logic
  }, []);
  
  // 4. Render
  return <div>{timeLeft}s</div>;
}
```

## Patterns Spécifiques Times Up

### Gestion des rounds
```typescript
// lib/game-logic.ts - Logique pure, testable
export function getNextRound(current: Round): Round {
  return current === 3 ? 1 : (current + 1) as Round;
}

export function shouldEndRound(usedCards: number, totalCards: number): boolean {
  return usedCards >= totalCards;
}
```

### State Management
- **Local state** (useState): UI temporaire (modals, inputs)
- **Hook state** (custom hook): logique de jeu
- **Context**: données globales (thème, audio settings)

### Real-time (si multijoueur)
- Prévoir l'architecture pour WebSocket/Pusher si nécessaire
- Garder le code synchrone en premier
- Ajouter async en itération 2

## Performance

### Optimisations
```typescript
// Mémoization des composants lourds
export const CardList = memo(function CardList({ cards }: Props) {
  // ...
});

// Mémoization des calculs coûteux
const sortedScores = useMemo(
  () => calculateRankings(scores),
  [scores]
);

// Callbacks stables
const handleSuccess = useCallback(() => {
  // ...
}, [dependencies]);
```

### Chargement
- Server Components par défaut
- 'use client' uniquement si nécessaire (interactivité)
- Lazy load des composants non critiques

## Tests (à venir)
- Tests unitaires: logique pure dans `/lib`
- Tests composants: Vitest + Testing Library
- Tests E2E: Playwright pour les flows critiques

## Checklist Avant Commit
- [ ] Pas d'erreurs TypeScript
- [ ] Pas de console.log
- [ ] Composants < 200 lignes
- [ ] Nommage clair et explicite
- [ ] Pas de code dupliqué
- [ ] Accessibilité basique (boutons, labels)
- [ ] Responsive (mobile first)

## Flow de Développement
1. **Définir le modèle** (types/interfaces)
2. **Créer le hook** (logique métier)
3. **Builder le composant** (présentation)
4. **Tester manuellement**
5. **Refactor si nécessaire**
6. **Documenter si complexe**

## Ressources
- Shadcn/ui: https://ui.shadcn.com/
- Next.js Docs: https://nextjs.org/docs
- TypeScript Handbook: https://www.typescriptlang.org/docs/

## Notes Importantes
- **Itérer rapidement**: MVP d'abord, optimiser ensuite
- **User first**: UX fluide > code parfait
- **Mobile-first**: la plupart joueront sur mobile
- **Accessibilité**: penser aux contrôles clavier et screen readers
