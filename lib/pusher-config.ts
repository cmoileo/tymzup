/** Configuration du temps réel pour Times Up */

// Types pour les événements Pusher
export type PusherEventType =
  | "game:player-joined"
  | "game:player-left"
  | "game:started"
  | "game:card-submitted"
  | "game:round-started"
  | "game:card-guessed"
  | "game:card-skipped"
  | "game:turn-ended"
  | "game:round-ended"
  | "game:finished";

// Payload des événements
export interface GameEventPayload {
  gameId: string;
  playerId?: string;
  data?: Record<string, unknown>;
  timestamp: number;
}

// Configuration Pusher côté client
export const PUSHER_CONFIG = {
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || "eu",
  appKey: process.env.NEXT_PUBLIC_PUSHER_APP_KEY || "",
} as const;

// Noms des canaux
export const getGameChannel = (gameCode: string) => `presence-game-${gameCode}`;
export const getPrivateChannel = (playerId: string) => `private-player-${playerId}`;
