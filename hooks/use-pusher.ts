"use client";

import { useEffect, useRef, useCallback } from "react";
import type { Channel } from "pusher-js";
import { subscribeToGame, unsubscribeFromGame } from "@/lib/pusher-client";
import type { PusherEventType, GameEventPayload } from "@/lib/pusher-config";

interface UsePusherOptions {
  gameCode: string;
  onEvent?: (event: PusherEventType, data: GameEventPayload) => void;
  enabled?: boolean;
}

interface UsePusherReturn {
  isConnected: boolean;
  subscribe: () => void;
  unsubscribe: () => void;
}

/**
 * Hook personnalisé pour gérer la connexion Pusher
 */
export function usePusher({
  gameCode,
  onEvent,
  enabled = true,
}: UsePusherOptions): UsePusherReturn {
  const channelRef = useRef<Channel | null>(null);
  const isConnectedRef = useRef(false);
  const onEventRef = useRef(onEvent);

  // Mettre à jour la ref quand le callback change
  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  const subscribe = useCallback(() => {
    if (!enabled || !gameCode || channelRef.current) return;

    try {
      const channel = subscribeToGame(gameCode);
      channelRef.current = channel;

      // Événements de jeu à écouter
      const events: PusherEventType[] = [
        "game:player-joined",
        "game:player-left",
        "game:started",
        "game:card-submitted",
        "game:round-started",
        "game:card-guessed",
        "game:card-skipped",
        "game:turn-ended",
        "game:round-ended",
        "game:finished",
      ];

      events.forEach((event) => {
        channel.bind(event, (data: GameEventPayload) => {
          onEventRef.current?.(event, data);
        });
      });

      // Événement de connexion
      channel.bind("pusher:subscription_succeeded", () => {
        isConnectedRef.current = true;
      });

      channel.bind("pusher:subscription_error", () => {
        isConnectedRef.current = false;
      });
    } catch (error) {
      console.error("Erreur de connexion Pusher:", error);
    }
  }, [enabled, gameCode]);

  const unsubscribe = useCallback(() => {
    if (gameCode && channelRef.current) {
      unsubscribeFromGame(gameCode);
      channelRef.current = null;
      isConnectedRef.current = false;
    }
  }, [gameCode]);

  // Auto-subscribe quand le hook est monté
  useEffect(() => {
    subscribe();

    return () => {
      unsubscribe();
    };
  }, [subscribe, unsubscribe]);

  return {
    isConnected: isConnectedRef.current,
    subscribe,
    unsubscribe,
  };
}
