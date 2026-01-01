/**
 * Schémas de validation Zod pour Times Up
 */

import { z } from "zod";
import { GAME_CONFIG } from "@/constants/game";

/**
 * Validation du nom de joueur
 */
export const playerNameSchema = z
  .string()
  .min(2, "Le nom doit contenir au moins 2 caractères")
  .max(20, "Le nom ne peut pas dépasser 20 caractères")
  .regex(/^[a-zA-ZÀ-ÿ0-9\s-]+$/, "Le nom contient des caractères non autorisés");

/**
 * Validation du code de partie
 */
export const gameCodeSchema = z
  .string()
  .length(GAME_CONFIG.GAME_CODE_LENGTH, `Le code doit contenir ${GAME_CONFIG.GAME_CODE_LENGTH} caractères`)
  .regex(/^[A-Z0-9]+$/, "Code invalide")
  .transform((val) => val.toUpperCase());

/**
 * Validation du texte de carte
 */
export const cardTextSchema = z
  .string()
  .min(2, "Le texte doit contenir au moins 2 caractères")
  .max(100, "Le texte ne peut pas dépasser 100 caractères")
  .trim();

/**
 * Validation de la catégorie de carte
 */
export const cardCategorySchema = z.enum([
  "CELEBRITY",
  "FICTIONAL",
  "HISTORICAL",
  "SPORTS",
  "MUSIC",
  "MOVIE",
  "MISC",
]);

/**
 * Schéma pour créer une nouvelle partie
 */
export const createGameSchema = z.object({
  hostName: playerNameSchema,
  gameName: z
    .string()
    .max(50, "Le nom de la partie ne peut pas dépasser 50 caractères")
    .optional(),
  roundDuration: z
    .number()
    .min(GAME_CONFIG.MIN_ROUND_DURATION, `Minimum ${GAME_CONFIG.MIN_ROUND_DURATION} secondes`)
    .max(GAME_CONFIG.MAX_ROUND_DURATION, `Maximum ${GAME_CONFIG.MAX_ROUND_DURATION} secondes`)
    .optional()
    .default(GAME_CONFIG.ROUND_DURATION),
  cardsPerPlayer: z
    .number()
    .min(3, "Minimum 3 cartes par joueur")
    .max(10, "Maximum 10 cartes par joueur")
    .optional()
    .default(GAME_CONFIG.CARDS_PER_PLAYER),
});

/**
 * Schéma pour rejoindre une partie
 */
export const joinGameSchema = z.object({
  gameCode: gameCodeSchema,
  playerName: playerNameSchema,
});

/**
 * Schéma pour soumettre une carte
 */
export const submitCardSchema = z.object({
  text: cardTextSchema,
  category: cardCategorySchema.optional().default("CELEBRITY"),
});

/**
 * Schéma pour changer d'équipe
 */
export const changeTeamSchema = z.object({
  playerId: z.string().cuid(),
  teamId: z.enum(["A", "B"]),
});

/**
 * Types inférés des schémas
 */
export type CreateGameInput = z.infer<typeof createGameSchema>;
export type JoinGameInput = z.infer<typeof joinGameSchema>;
export type SubmitCardInput = z.infer<typeof submitCardSchema>;
export type ChangeTeamInput = z.infer<typeof changeTeamSchema>;
