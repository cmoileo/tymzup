/**
 * Types pour le jeu Times Up
 * Définitions strictes TypeScript pour toute l'application
 */

// ============================================
// Types de base du jeu
// ============================================

export type TeamId = "A" | "B";

export type RoundNumber = 1 | 2 | 3;

export type RoundType = "DESCRIBE" | "ONE_WORD" | "MIME";

export type GameStatus =
  | "WAITING"
  | "CARD_SUBMISSION"
  | "READY"
  | "PLAYING"
  | "PAUSED"
  | "FINISHED";

export type CardCategory =
  | "CELEBRITY"
  | "FICTIONAL"
  | "HISTORICAL"
  | "SPORTS"
  | "MUSIC"
  | "MOVIE"
  | "MISC";

// ============================================
// Interfaces du modèle de données
// ============================================

export interface Player {
  id: string;
  name: string;
  team: TeamId | null;
  isHost: boolean;
  isOnline: boolean;
  avatarUrl?: string;
}

export interface Team {
  id: TeamId;
  name: string;
  color: string;
  players: Player[];
}

export interface Card {
  id: string;
  text: string;
  category: CardCategory;
  isGuessed: boolean;
  isSkipped: boolean;
  submittedById?: string;
}

export interface Round {
  number: RoundNumber;
  type: RoundType;
  isCompleted: boolean;
  scores: {
    A: number;
    B: number;
  };
}

export interface GameState {
  id: string;
  code: string;
  name?: string;
  status: GameStatus;
  
  // Configuration
  roundDuration: number;
  cardsPerPlayer: number;
  
  // Joueurs et équipes
  players: Player[];
  teams: {
    A: Team;
    B: Team;
  };
  
  // Cartes
  cards: Card[];
  remainingCards: Card[];
  currentCard: Card | null;
  
  // Manche en cours
  currentRound: RoundNumber;
  currentTeam: TeamId;
  rounds: Round[];
  
  // Scores totaux
  scores: {
    A: number;
    B: number;
  };
  
  // Timer
  timeRemaining: number;
  isTimerRunning: boolean;
}

// ============================================
// Types pour les événements du jeu
// ============================================

export interface GameEvent {
  type: string;
  playerId?: string;
  data?: Record<string, unknown>;
  timestamp: number;
}

export interface PlayerJoinedEvent extends GameEvent {
  type: "player-joined";
  data: {
    player: Player;
  };
}

export interface PlayerLeftEvent extends GameEvent {
  type: "player-left";
  data: {
    playerId: string;
  };
}

export interface CardGuessedEvent extends GameEvent {
  type: "card-guessed";
  data: {
    cardId: string;
    teamId: TeamId;
  };
}

export interface RoundEndedEvent extends GameEvent {
  type: "round-ended";
  data: {
    roundNumber: RoundNumber;
    scores: { A: number; B: number };
  };
}

// ============================================
// Types pour les formulaires
// ============================================

export interface CreateGameInput {
  hostName: string;
  gameName?: string;
  roundDuration?: number;
  cardsPerPlayer?: number;
}

export interface JoinGameInput {
  gameCode: string;
  playerName: string;
}

export interface SubmitCardInput {
  text: string;
  category?: CardCategory;
}

// ============================================
// Types pour les réponses API
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface GameResponse extends ApiResponse {
  data?: {
    game: GameState;
    player: Player;
  };
}
