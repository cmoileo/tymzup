import Pusher from "pusher";

// Singleton pour le serveur Pusher
let pusherServer: Pusher | null = null;

/**
 * Récupère ou crée une instance du serveur Pusher
 * À utiliser uniquement côté serveur (API routes, Server Components)
 */
export function getPusherServer(): Pusher {
  if (!pusherServer) {
    pusherServer = new Pusher({
      appId: process.env.PUSHER_APP_ID!,
      key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
      secret: process.env.PUSHER_SECRET!,
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || "eu",
      useTLS: true,
    });
  }

  return pusherServer;
}

/**
 * Émet un événement sur un canal de jeu
 */
export async function emitGameEvent(
  gameCode: string,
  event: string,
  data: Record<string, unknown>
): Promise<void> {
  const pusher = getPusherServer();
  const channelName = `presence-game-${gameCode}`;

  await pusher.trigger(channelName, event, {
    ...data,
    timestamp: Date.now(),
  });
}

/**
 * Émet un événement à tous les joueurs d'une partie
 */
export async function broadcastToGame(
  gameCode: string,
  event: string,
  data: Record<string, unknown>
): Promise<void> {
  return emitGameEvent(gameCode, event, data);
}
