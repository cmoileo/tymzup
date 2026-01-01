"use client";

import Pusher from "pusher-js";
import { PUSHER_CONFIG } from "./pusher-config";

// Singleton pour le client Pusher
let pusherClient: Pusher | null = null;

/**
 * Récupère ou crée une instance du client Pusher
 * Utilise le pattern singleton pour éviter les connexions multiples
 */
export function getPusherClient(): Pusher {
  if (!pusherClient && typeof window !== "undefined") {
    pusherClient = new Pusher(PUSHER_CONFIG.appKey, {
      cluster: PUSHER_CONFIG.cluster,
      // Activer les logs en développement
      // enabledTransports: ["ws", "wss"],
    });
  }

  if (!pusherClient) {
    throw new Error("Pusher client can only be created on the client side");
  }

  return pusherClient;
}

/**
 * Déconnecte le client Pusher
 */
export function disconnectPusher(): void {
  if (pusherClient) {
    pusherClient.disconnect();
    pusherClient = null;
  }
}

/**
 * S'abonne à un canal de jeu
 */
export function subscribeToGame(gameCode: string) {
  const client = getPusherClient();
  const channelName = `presence-game-${gameCode}`;
  
  return client.subscribe(channelName);
}

/**
 * Se désabonne d'un canal de jeu
 */
export function unsubscribeFromGame(gameCode: string) {
  const client = getPusherClient();
  const channelName = `presence-game-${gameCode}`;
  
  client.unsubscribe(channelName);
}
