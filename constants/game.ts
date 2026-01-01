/**
 * Constantes de configuration du jeu Times Up
 */

export const GAME_CONFIG = {
  /** Durée par défaut d'une manche en secondes */
  ROUND_DURATION: 60,
  
  /** Nombre minimum de joueurs pour commencer */
  MIN_PLAYERS: 4,
  
  /** Nombre maximum de joueurs par partie */
  MAX_PLAYERS: 12,
  
  /** Nombre de cartes par joueur par défaut */
  CARDS_PER_PLAYER: 5,
  
  /** Nombre total de manches */
  TOTAL_ROUNDS: 3,
  
  /** Longueur du code de partie */
  GAME_CODE_LENGTH: 6,
  
  /** Durée minimale d'une manche (en secondes) */
  MIN_ROUND_DURATION: 30,
  
  /** Durée maximale d'une manche (en secondes) */
  MAX_ROUND_DURATION: 120,
} as const;

/**
 * Configuration des manches
 */
export const ROUND_CONFIG = {
  1: {
    type: "DESCRIBE" as const,
    name: "Description libre",
    description: "Faites deviner avec tous les mots que vous voulez, sauf le mot lui-même !",
    icon: "💬",
  },
  2: {
    type: "ONE_WORD" as const,
    name: "Un seul mot",
    description: "Un seul mot autorisé pour faire deviner !",
    icon: "☝️",
  },
  3: {
    type: "MIME" as const,
    name: "Mime",
    description: "Plus de paroles ! Uniquement des gestes et des mimiques.",
    icon: "🎭",
  },
} as const;

/**
 * Couleurs des équipes
 */
export const TEAM_COLORS = {
  A: {
    primary: "#3B82F6", // Blue
    secondary: "#DBEAFE",
    name: "Équipe Bleue",
  },
  B: {
    primary: "#EF4444", // Red
    secondary: "#FEE2E2",
    name: "Équipe Rouge",
  },
} as const;

/**
 * Messages du jeu
 */
export const GAME_MESSAGES = {
  WAITING_FOR_PLAYERS: "En attente de joueurs...",
  SUBMIT_CARDS: "Soumettez vos cartes !",
  READY_TO_START: "Prêt à démarrer !",
  GAME_IN_PROGRESS: "Partie en cours",
  GAME_PAUSED: "Partie en pause",
  GAME_FINISHED: "Partie terminée !",
  
  ROUND_START: (round: number) => `Manche ${round} - ${ROUND_CONFIG[round as 1 | 2 | 3].name}`,
  TEAM_TURN: (team: string) => `C'est au tour de ${team} !`,
  TIME_UP: "Temps écoulé !",
  
  CARD_GUESSED: "Bien joué ! +1 point",
  CARD_SKIPPED: "Carte passée",
  ALL_CARDS_GUESSED: "Toutes les cartes ont été devinées !",
  
  WIN_MESSAGE: (team: string) => `${team} remporte la partie !`,
  TIE_MESSAGE: "Égalité parfaite !",
} as const;

/**
 * Catégories de cartes avec leurs labels
 */
export const CARD_CATEGORIES = {
  CELEBRITY: { label: "Célébrité", emoji: "⭐" },
  FICTIONAL: { label: "Personnage fictif", emoji: "🦸" },
  HISTORICAL: { label: "Personnage historique", emoji: "📜" },
  SPORTS: { label: "Sportif", emoji: "⚽" },
  MUSIC: { label: "Musicien", emoji: "🎵" },
  MOVIE: { label: "Cinéma", emoji: "🎬" },
  MISC: { label: "Divers", emoji: "🎲" },
} as const;
