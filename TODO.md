# Prompt 2 modifié : Développement complet du jeu

```
Je veux développer en ONE SHOT l'application complète Times Up, prête à être déployée.

## Contexte du jeu Times Up
Times Up est un jeu par équipes où :
- 2 équipes s'affrontent
- 3 manches avec des règles différentes :
  * **Manche 1 : Décrire la célébrité/mot sans le dire (PAS DE PASSE autorisé)**
  * **Manche 2 : Dire UN SEUL MOT pour faire deviner (passe autorisé)**
  * **Manche 3 : Mimer (aucun son) (passe autorisé)**
- Chaque tour dure 30 secondes
- Les mêmes cartes sont réutilisées à chaque manche
- L'équipe qui devine le plus de cartes gagne

## RÈGLE CRUCIALE : Système de passe selon les manches
⚠️ **MANCHE 1 : AUCUN PASSE AUTORISÉ**
- Les joueurs DOIVENT faire deviner toutes les cartes
- Bouton "PASSER" désactivé/masqué en manche 1
- Message d'aide : "Manche 1 : tu dois faire deviner chaque carte !"
- Si bloqué sur une carte, il faut continuer jusqu'à ce qu'elle soit trouvée
- Le timer continue de tourner

✅ **MANCHES 2 et 3 : PASSE AUTORISÉ**
- Bouton "PASSER" actif et visible
- Les joueurs peuvent sauter les cartes difficiles
- Les cartes passées restent dans le deck pour un prochain tour

## IMPORTANT : Mode de jeu unique téléphone
- **UN SEUL téléphone pour gérer toute la partie** (celui du Game Master)
- Tous les joueurs jouent sur ce téléphone unique
- Exception : si les joueurs créent leurs propres cartes, ils scannent un QR code pour accéder à une page de création depuis leurs téléphones
- Pas de lobby multijoueur, pas de synchronisation temps réel complexe
- Interface optimisée mobile-only (portrait)

## Fonctionnalités à implémenter

### 1. Page d'accueil (/)
- Design moderne et attrayant (mobile-only)
- Bouton "Nouvelle partie"
- Bouton "Règles du jeu" (modal explicatif avec la règle de passe mise en évidence)
- Bouton "Mes parties sauvegardées" (localStorage)

### 2. Création de partie (/game/create)
- Formulaire simple :
  * Nom de la partie
  * **Mode de cartes (choix crucial) :**
    - ☐ Cartes pré-définies (pioche depuis cards.json)
    - ☐ Cartes personnalisées (créées par les joueurs)
  * Nombre de cartes total (20, 30, 40, 50)
  * Durée des tours (30s, 45s, 60s)
  * Nombre de joueurs (minimum 4)
  
**Si cartes pré-définies :**
- Passer directement à la configuration des équipes

**Si cartes personnalisées :**
- Calcul automatique : cartes par joueur = total / nombre de joueurs
- Génération d'un code partie unique (6 caractères)
- Génération d'un QR code affiché en grand
- Instructions claires : "Chaque joueur doit scanner ce QR code et créer [X] cartes"
- Compteur en temps réel : "3/4 joueurs ont terminé leurs cartes"
- Bouton "Continuer" actif uniquement quand tous les joueurs ont créé leurs cartes

### 3. Page de création de cartes (/game/[code]/create-cards?player=[name])
**Accessible uniquement via QR code sur téléphone des joueurs**

- Input pour le nom du joueur (si pas dans l'URL)
- Formulaire simple et rapide :
  * Input "Célébrité / Personnage / Concept"
  * Bouton "+ Ajouter" (validation : min 3 caractères)
  * Liste des cartes créées (modifiable, supprimable)
  * Compteur : "2/5 cartes créées"
- Bouton "Valider mes cartes" (actif à 100%)
- Confirmation : "Vos cartes sont enregistrées !"
- Message : "Vous pouvez fermer cette page"

**Synchronisation :**
- Envoi des cartes au serveur (POST /api/game/[code]/cards)
- Update du compteur sur le téléphone du Game Master

### 4. Configuration des équipes (/game/[code]/setup)
**Sur le téléphone du Game Master uniquement**

- Liste des joueurs (noms entrés lors de la création des cartes OU saisie manuelle si cartes pré-définies)
- Si cartes pré-définies : formulaire pour ajouter les joueurs manuellement
- Interface simple pour assigner aux équipes :
  * Liste à gauche : "Équipe A" (couleur bleue)
  * Liste à droite : "Équipe B" (couleur rouge)
  * Drag & drop OU boutons "→ Équipe A" / "→ Équipe B"
- Validation : au moins 2 joueurs par équipe
- Ordre de passage randomisé automatiquement
- Bouton "Démarrer la partie" (bien visible)

### 5. Écran de début de tour (/game/[code]/play - avant le timer)
**Écran intermédiaire AVANT chaque tour**

- Message principal : "Au tour de [Nom du joueur]"
- Badge de l'équipe (couleur A ou B)
- **Rappel de la manche et de ses règles :**
  * Manche 1 : "💬 Décris sans dire le mot - ⚠️ Tu ne peux PAS passer !"
  * Manche 2 : "🗣️ Un seul mot autorisé - ✅ Tu peux passer"
  * Manche 3 : "🤫 Mime seulement - ✅ Tu peux passer"
- Instruction : "Prends le téléphone et prépare-toi"
- Gros bouton : "JE SUIS PRÊT·E" (démarre le timer)

**Important :** Ce temps de préparation n'est pas compté dans le timer de jeu

### 6. Jeu en cours (/game/[code]/play - pendant le timer)
**Interface unique sur le téléphone du Game Master**

**Écran principal :**
- Header fixe :
  * Manche actuelle (1/3) avec badge coloré
  * Indication du mode de la manche avec icône
  * **Si Manche 1 : Badge "🚫 Pas de passe"**
  * **Si Manche 2-3 : Badge "✅ Passe autorisé"**
  * Scores : Équipe A [12] - Équipe B [10]
- Timer central énorme et visible (countdown animé)
- Zone centrale :
  * **Nom du joueur actif en grand**
  * **Équipe du joueur** (avec couleur de fond)
  * **Carte actuelle** affichée en TRÈS GRAND (font-size énorme)
  
**Actions (boutons géants, faciles à taper) :**
- Bouton "✓ TROUVÉ" (vert, en bas à gauche - TOUJOURS actif)
  * Incrémente le score
  * Affiche la carte suivante
  * Haptic feedback
  * Animation de succès
  
- Bouton "➜ PASSER" (orange, en bas à droite)
  * **MANCHE 1 : Bouton DÉSACTIVÉ (grisé) ou MASQUÉ**
    - Si désactivé : tooltip au clic "Impossible de passer en manche 1 !"
    - Alternative : remplacer par un badge "🚫 Pas de passe"
  * **MANCHES 2-3 : Bouton ACTIF**
    - Passe à la carte suivante (sans score)
    - La carte retourne dans le deck
    - Animation de passe

**Affichage conditionnel des boutons selon la manche :**
```
MANCHE 1 :
┌─────────────────────────────────┐
│  [TEMPS: 24s]  Manche 1/3      │
│  🚫 Pas de passe               │
│  Score: A [5] - B [3]          │
├─────────────────────────────────┤
│                                 │
│         HARRY POTTER           │
│                                 │
├─────────────────────────────────┤
│  ✓ TROUVÉ          [grisé/vide]│
└─────────────────────────────────┘

MANCHES 2-3 :
┌─────────────────────────────────┐
│  [TEMPS: 24s]  Manche 2/3      │
│  ✅ Passe autorisé             │
│  Score: A [15] - B [13]        │
├─────────────────────────────────┤
│                                 │
│         HARRY POTTER           │
│                                 │
├─────────────────────────────────┤
│  ✓ TROUVÉ          ➜ PASSER   │
└─────────────────────────────────┘
```

**Compteur de cartes :**
- "15 cartes restantes" (visible mais discret)
- En manche 1 : "Toutes les cartes doivent être trouvées"

**Fin de tour (timer à 0) :**
- Vibration + son
- Animation "TEMPS ÉCOULÉ !"
- Affichage : "[X] cartes trouvées ce tour"
- **Si manche 1 ET cartes restantes :** Rappel "Il reste [X] cartes à faire deviner"
- Bouton "Tour suivant" → passe au joueur suivant

**Fin de manche (toutes les cartes faites) :**
- Animation de fin de manche
- Récapitulatif des scores
- Message personnalisé selon la manche :
  * Fin manche 1 : "Bien joué ! Maintenant les mêmes cartes, mais avec UN SEUL MOT ! (et vous pouvez passer)"
  * Fin manche 2 : "Excellent ! Dernière manche : MIME uniquement ! (vous pouvez passer)"
- Bouton "Commencer la manche suivante"
- Les cartes sont remélangées (mêmes cartes)

**Transitions automatiques :**
- Alternance automatique entre équipes (A → B → A → B)
- Ordre de passage des joueurs (round-robin dans chaque équipe)

### 7. Fin de partie (/game/[code]/results)
**Sur le téléphone du Game Master**

- Animation de victoire avec confettis
- 🏆 Équipe gagnante (nom + couleur)
- Podium avec les scores finaux :
  * Manche 1 : A [12] - B [10]
  * Manche 2 : A [18] - B [15]
  * Manche 3 : A [22] - B [20]
  * **TOTAL : A [52] - B [45]**
- Top 3 des meilleurs joueurs (plus de cartes trouvées individuellement)
- Liste de toutes les cartes utilisées (scroll)
- Actions :
  * Bouton "Rejouer" (mêmes équipes, nouvelles cartes OU mêmes cartes)
  * Bouton "Nouvelle partie"
  * Bouton "Retour accueil"

## Architecture technique requise

### Structure des composants
```
app/
├── page.tsx (Accueil)
├── game/
│   ├── create/page.tsx
│   └── [code]/
│       ├── create-cards/page.tsx (pour les joueurs)
│       ├── setup/page.tsx (config équipes)
│       ├── play/page.tsx (jeu)
│       └── results/page.tsx (fin)
├── components/
│   ├── game/
│   │   ├── GameCard.tsx (affichage carte géante)
│   │   ├── Timer.tsx (countdown animé)
│   │   ├── ScoreBoard.tsx
│   │   ├── PlayerTurnIndicator.tsx
│   │   ├── TurnStartScreen.tsx (écran "prêt?")
│   │   ├── GameActions.tsx (boutons Trouvé/Passer avec logique conditionnelle)
│   │   ├── RoundBadge.tsx (affiche règles + passe autorisé ou non)
│   │   └── RulesReminder.tsx (rappel des règles)
│   ├── setup/
│   │   ├── TeamAssignment.tsx
│   │   ├── PlayerList.tsx
│   │   └── QRCodeDisplay.tsx
│   ├── cards/
│   │   ├── CardCreationForm.tsx
│   │   └── CardsList.tsx
│   └── ui/ (Shadcn components)
├── hooks/
│   ├── useGameState.ts (état global du jeu)
│   ├── useTimer.ts (gestion du timer)
│   ├── useCardDeck.ts (pioche et gestion des cartes)
│   ├── useRoundRules.ts (règles selon la manche : passe autorisé ou non)
│   └── useGameLogic.ts (logique métier)
├── lib/
│   ├── game-logic.ts
│   ├── round-rules.ts (règles de passe par manche)
│   ├── cards-loader.ts (charge depuis cards.json)
│   ├── qr-code.ts (génération QR)
│   └── prisma.ts
├── types/
│   └── game.ts
└── cards.json (à la racine, fichier de cartes pré-définies)
```

### Fichier cards.json (structure)
```json
{
  "cards": [
    { "id": 1, "content": "Albert Einstein", "category": "science" },
    { "id": 2, "content": "Harry Potter", "category": "fiction" },
    { "id": 3, "content": "Beyoncé", "category": "musique" },
    ...
  ]
}
```
- Minimum 200 cartes variées
- Catégories : célébrités, fiction, histoire, sport, musique, etc.
- Nom clair et sans ambiguïté

### Logique métier critique

**Hook useRoundRules (NOUVEAU) :**
```typescript
const useRoundRules = (round: 1 | 2 | 3) => {
  const canPass = round !== 1; // FALSE pour manche 1, TRUE pour 2 et 3
  const roundTitle = {
    1: "Décrire sans dire le mot",
    2: "Dire un seul mot",
    3: "Mimer seulement"
  }[round];
  const roundIcon = { 1: "💬", 2: "🗣️", 3: "🤫" }[round];
  const passMessage = canPass 
    ? "✅ Tu peux passer si trop difficile" 
    : "⚠️ Tu ne peux PAS passer - trouve un moyen !";
  
  return { canPass, roundTitle, roundIcon, passMessage };
};
```

**Hook useGameLogic (MODIFIÉ) :**
- Gestion des tours (rotation des joueurs dans chaque équipe)
- Alternance automatique équipe A ↔ équipe B
- **Validation conditionnelle du passe selon la manche**
- Validation des cartes trouvées
- Calcul automatique des scores par équipe
- Détection fin de tour (timer à 0)
- **Détection fin de manche 1 spécifique (TOUTES les cartes doivent être trouvées, pas de passe possible)**
- Détection fin de manches 2-3 (toutes les cartes trouvées OU toutes passées)
- Redistribution des mêmes cartes pour manches 2 et 3
- Détection fin de partie (après manche 3)

**Hook useCardDeck (MODIFIÉ) :**
- Chargement des cartes (depuis cards.json OU depuis DB si personnalisées)
- Mélange aléatoire initial
- Pioche de la carte suivante
- Marquage carte comme "trouvée" ou "passée" (si passe autorisé)
- **En manche 1 : les cartes ne peuvent PAS être marquées comme "passées"**
- **En manches 2-3 : les cartes passées retournent dans le deck**
- Reset du deck entre les manches (remélange des mêmes cartes, reset des statuts)

**Hook useTimer :**
- Countdown de X secondes
- Pause/Reprise
- Animation fluide (mise à jour chaque 100ms pour effet fluide)
- Callback automatique à la fin
- Son + vibration à 0

**useGameState (Zustand store) - MODIFIÉ :**
```typescript
interface GameState {
  gameId: string;
  mode: 'predefined' | 'custom';
  players: Player[];
  teamA: Player[];
  teamB: Player[];
  currentRound: 1 | 2 | 3;
  currentPlayerIndex: number;
  currentTeam: 'A' | 'B';
  cards: Card[];
  currentCardIndex: number;
  scores: { A: number; B: number };
  roundScores: { round1: {...}, round2: {...}, round3: {...} };
  timerDuration: number;
  isPlaying: boolean;
  isTurnStartScreen: boolean; // true = écran "prêt?", false = jeu en cours
  
  // Actions
  startTurn: () => void; // Passe de l'écran "prêt?" au jeu
  validateCard: () => void;
  skipCard: () => void; // Vérifie si passe autorisé (round !== 1)
  nextTurn: () => void;
  nextRound: () => void;
  endGame: () => void;
  
  // Helpers
  canPassCard: () => boolean; // Retourne false si round === 1
}
```

**Logique de skipCard avec vérification :**
```typescript
const skipCard = () => {
  if (currentRound === 1) {
    // Afficher un toast d'erreur
    toast.error("Impossible de passer en manche 1 !");
    return;
  }
  
  // Logique de passe normale
  const currentCard = cards[currentCardIndex];
  currentCard.status = 'skipped';
  
  // Remettre la carte dans le deck pour un prochain tour
  cards.push({ ...currentCard, status: 'pending' });
  
  // Passer à la carte suivante
  currentCardIndex++;
};
```

### API Routes nécessaires

**Mode cartes personnalisées :**
- POST /api/game/create → crée la partie, retourne gameId + code
- POST /api/game/[code]/cards → ajoute les cartes d'un joueur
- GET /api/game/[code]/cards-status → retourne le nombre de joueurs ayant terminé

**Mode cartes pré-définies :**
- POST /api/game/create → crée la partie directement avec cartes de cards.json

**Commun :**
- POST /api/game/[code]/start → démarre le jeu (après setup équipes)
- GET /api/game/[code] → récupère l'état complet du jeu (pour reprise)
- PUT /api/game/[code]/state → sauvegarde l'état (après chaque action)

### Schéma Prisma

```prisma
model Game {
  id            String   @id @default(cuid())
  code          String   @unique // Code à 6 caractères
  name          String
  mode          String   // 'predefined' | 'custom'
  cardCount     Int
  timerDuration Int
  playerCount   Int
  status        String   // 'setup' | 'playing' | 'finished'
  currentRound  Int      @default(1)
  currentPlayer Int      @default(0)
  currentTeam   String   @default("A")
  scoreA        Int      @default(0)
  scoreB        Int      @default(0)
  
  players       Player[]
  cards         Card[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Player {
  id        String @id @default(cuid())
  name      String
  team      String // 'A' | 'B'
  order     Int    // Ordre de passage
  gameId    String
  game      Game   @relation(fields: [gameId], references: [id], onDelete: Cascade)
  
  createdCards Card[] @relation("CreatedBy")
}

model Card {
  id        String  @id @default(cuid())
  content   String
  status    String  @default("pending") // 'pending' | 'found' | 'skipped'
  round     Int?    // Dans quelle manche elle a été trouvée
  gameId    String
  game      Game    @relation(fields: [gameId], references: [id], onDelete: Cascade)
  
  createdById String?
  createdBy   Player? @relation("CreatedBy", fields: [createdById], references: [id])
}
```

### Génération du QR Code
- Utiliser `qrcode.react` ou `next-qrcode`
- URL encodée : `https://[domain]/game/[code]/create-cards`
- QR affiché en plein écran, scannable facilement

## Contraintes de qualité

### UX/UI Mobile-First
- **Design 100% mobile (portrait uniquement)**
- Boutons géants (minimum 60px de hauteur)
- Font-sizes généreuses (carte actuelle : 3rem minimum)
- Couleurs vives et contrastées
- **Badge visuel clair pour le statut de passe (autorisé/interdit)**
- Animations fluides mais légères
- Haptic feedback sur les actions importantes
- Pas de scroll pendant le jeu (tout visible)
- **Toast d'erreur si tentative de passer en manche 1**

### Performance
- Chargement rapide du cards.json (mise en cache)
- LocalStorage pour sauvegarder l'état (reprise après fermeture)
- Pas de rechargement de page (SPA-like)
- Optimistic updates

### Code Quality
- Respect strict de copilot-instructions.md
- Types TypeScript complets
- Validation Zod sur tous les inputs
- Gestion des edge cases :
  * Fermeture accidentelle de l'app (sauvegarde auto)
  * Retour arrière navigateur (confirmation)
  * Timeout du QR code (régénération)
  * Joueur qui crée des cartes vides (validation)
  * **Tentative de passer en manche 1 (toast + vibration d'erreur)**

### Sécurité
- Validation serveur des cartes personnalisées
- Limite de caractères par carte (max 50)
- Rate limiting sur la création de cartes (max 1 req/sec)
- Code de partie expirant (24h)
- **Validation côté serveur que le passe n'est pas autorisé en manche 1**

## Features additionnelles

### Sauvegarde locale
- Auto-save de l'état du jeu dans localStorage
- Bouton "Reprendre la dernière partie" sur l'accueil
- Confirmation avant d'écraser une partie en cours

### Animations et feedback
- Confettis à la fin de la partie
- Animation de flip pour chaque nouvelle carte
- Vibration au tap des boutons
- **Vibration d'erreur si tentative de passer en manche 1**
- Son de timer (3 dernières secondes)
- Animation de score (+1 qui monte et disparaît)
- Animation différente pour "trouvé" vs "passé"

### Accessibilité
- Contrastes WCAG AA minimum
- Tailles de touch targets respectées (48px min)
- Messages d'erreur clairs
- **Indication visuelle ET textuelle de la règle de passe**

### Modal des règles
Créer une modal accessible depuis l'accueil expliquant :
- Les 3 manches et leurs contraintes
- **Insister sur la règle de passe (manche 1 = interdit, manches 2-3 = autorisé)**
- Le système de score
- Le déroulement d'un tour

## Livrables attendus

1. **Tous les fichiers du projet** avec le code complet
2. **Fichier cards.json** avec 200+ cartes variées et fun
3. **Documentation des fonctionnalités** (comments dans le code)
4. **README.md** avec :
   - Setup instructions
   - Architecture overview
   - **Explication de la règle de passe selon les manches**
   - Comment tester localement (mode cartes personnalisées)
   - Variables d'environnement nécessaires
5. **Fichier TESTING.md** avec scénarios de test :
   - Partie complète en mode cartes pré-définies
   - Partie complète en mode cartes personnalisées
   - Test du QR code
   - Test de reprise après fermeture
   - **Test spécifique : tentative de passer en manche 1 (doit être bloqué)**
   - **Test : vérifier que le passe fonctionne bien en manches 2-3**
6. **Code 100% fonctionnel** prêt à déployer

## Style et ambiance
- Interface moderne, colorée, ludique
- Animations subtiles mais présentes
- Utiliser les couleurs pour différencier les équipes (bleu/rouge)
- **Badge rouge clair pour "Passe interdit" en manche 1**
- **Badge vert pour "Passe autorisé" en manches 2-3**
- Emojis dans les boutons/messages pour un côté fun
- Gradient backgrounds
- Design "party game" (fun et énergique)

## Flow utilisateur complet

### Scénario A : Cartes pré-définies (plus rapide)
1. Game Master ouvre l'app sur son téléphone
2. Clique "Nouvelle partie"
3. Choisit "Cartes pré-définies", 30 cartes, 30s/tour
4. Ajoute les 6 joueurs manuellement
5. Assigne aux équipes (3 vs 3)
6. Clique "Démarrer"
7. **Écran "Au tour de Alice" avec rappel "Manche 1 : pas de passe !"**
8. Alice clique "JE SUIS PRÊT·E"
9. Timer démarre, carte affichée
10. **Bouton PASSER est désactivé/masqué**
11. Alice fait deviner, clique "TROUVÉ"
12. Fin du tour, passage à Bob
13. **Manche 2 commence : message "Maintenant un seul mot, et vous pouvez passer !"**
14. **Bouton PASSER est maintenant actif**
15. Suite de la partie
16. Voit les résultats finaux

### Scénario B : Cartes personnalisées (plus fun)
1. Game Master ouvre l'app sur son téléphone
2. Clique "Nouvelle partie"
3. Choisit "Cartes personnalisées", 40 cartes, 6 joueurs
4. QR code s'affiche (40/6 ≈ 7 cartes par joueur)
5. Chaque joueur scanne le QR depuis son téléphone
6. Chaque joueur crée ses 7 cartes
7. Game Master voit "6/6 joueurs prêts"
8. Clique "Continuer"
9. Assigne les joueurs aux équipes
10. Clique "Démarrer"
11. **Même flow que scénario A avec la règle de passe**
12. Voit les résultats finaux (avec toutes les cartes créées listées)

### Scénario C : Test de la règle de passe
1. Partie en cours, manche 1
2. Joueur reçoit une carte difficile
3. **Tente de cliquer sur PASSER (désactivé)**
4. **Toast apparaît : "Impossible de passer en manche 1 !"**
5. **Vibration d'erreur**
6. Joueur continue jusqu'à trouver
7. Manche 2 commence
8. **Bouton PASSER devient actif et coloré**
9. Joueur peut maintenant passer les cartes difficiles
10. Les cartes passées reviennent dans le deck

Développe l'application COMPLÈTE en respectant TOUS ces critères, avec une attention particulière à la règle de passe selon les manches. Je veux pouvoir lancer le projet et jouer immédiatement à Times Up avec mes amis sur un seul téléphone, avec la vraie règle du jeu.
```

---

## Modifications principales apportées :

1. ✅ **Règle de passe claire et mise en évidence**
   - Manche 1 : AUCUN passe autorisé
   - Manches 2-3 : Passe autorisé

2. ✅ **Écran de début de tour** avec rappel des règles

3. ✅ **Bouton PASSER conditionnel** :
   - Désactivé/masqué en manche 1
   - Actif en manches 2-3

4. ✅ **Badges visuels** pour indiquer le statut de passe

5. ✅ **Hook useRoundRules** pour centraliser la logique

6. ✅ **Toast d'erreur** si tentative de passer en manche 1

7. ✅ **Tests spécifiques** pour valider la règle

8. ✅ **Messages personnalisés** entre les manches

9. ✅ **Documentation complète** de cette règle cruciale

Le prompt est maintenant complet et met fortement l'accent sur cette règle importante du jeu Times Up !