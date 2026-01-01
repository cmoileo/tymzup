/**
 * Fonctions utilitaires pures pour la logique du jeu
 * Ces fonctions sont sans effet de bord et facilement testables
 */

import type { Card, GameState, RoundNumber, TeamId } from "@/types/game";
import { GAME_CONFIG } from "@/constants/game";

/**
 * Génère un code de partie aléatoire
 */
export function generateGameCode(length: number = GAME_CONFIG.GAME_CODE_LENGTH): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Sans I, O, 0, 1 pour éviter la confusion
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Détermine la prochaine manche
 */
export function getNextRound(current: RoundNumber): RoundNumber | null {
  if (current >= 3) return null;
  return (current + 1) as RoundNumber;
}

/**
 * Détermine la prochaine équipe à jouer
 */
export function getNextTeam(current: TeamId): TeamId {
  return current === "A" ? "B" : "A";
}

/**
 * Vérifie si toutes les cartes ont été devinées pour la manche en cours
 */
export function areAllCardsGuessed(cards: Card[]): boolean {
  return cards.every((card) => card.isGuessed);
}

/**
 * Récupère les cartes non devinées
 */
export function getRemainingCards(cards: Card[]): Card[] {
  return cards.filter((card) => !card.isGuessed);
}

/**
 * Mélange un tableau (Fisher-Yates shuffle)
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Réinitialise les cartes pour une nouvelle manche
 */
export function resetCardsForNewRound(cards: Card[]): Card[] {
  return cards.map((card) => ({
    ...card,
    isGuessed: false,
    isSkipped: false,
  }));
}

/**
 * Calcule le score total d'une équipe
 */
export function calculateTotalScore(gameState: GameState, teamId: TeamId): number {
  return gameState.rounds.reduce((total, round) => {
    return total + round.scores[teamId];
  }, 0);
}

/**
 * Détermine le gagnant de la partie
 */
export function determineWinner(gameState: GameState): TeamId | "TIE" {
  const scoreA = calculateTotalScore(gameState, "A");
  const scoreB = calculateTotalScore(gameState, "B");
  
  if (scoreA > scoreB) return "A";
  if (scoreB > scoreA) return "B";
  return "TIE";
}

/**
 * Vérifie si une partie peut démarrer
 */
export function canGameStart(gameState: GameState): boolean {
  const { players, cards } = gameState;
  const hasEnoughPlayers = players.length >= GAME_CONFIG.MIN_PLAYERS;
  const hasCards = cards.length > 0;
  const teamsBalanced = isTeamsBalanced(gameState);
  
  return hasEnoughPlayers && hasCards && teamsBalanced;
}

/**
 * Vérifie si les équipes sont équilibrées
 */
export function isTeamsBalanced(gameState: GameState): boolean {
  const teamA = gameState.players.filter((p) => p.team === "A").length;
  const teamB = gameState.players.filter((p) => p.team === "B").length;
  
  // Les équipes doivent avoir au moins 2 joueurs et être équilibrées (±1)
  return teamA >= 2 && teamB >= 2 && Math.abs(teamA - teamB) <= 1;
}

/**
 * Formate le temps restant en MM:SS
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Tire une carte aléatoire parmi les cartes restantes
 */
export function drawRandomCard(remainingCards: Card[]): Card | null {
  if (remainingCards.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * remainingCards.length);
  return remainingCards[randomIndex];
}
