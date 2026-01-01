'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useGameStore } from '@/stores/game-store';

/**
 * Hook for game logic and timer management
 */
export function useGameLogic() {
  const {
    phase,
    isTimerRunning,
    timeRemaining,
    tick,
    startTurn,
    endTurn,
    cardGuessed,
    skipCard,
    canPass,
    currentRound,
  } = useGameStore();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer effect
  useEffect(() => {
    if (isTimerRunning && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        tick();
      }, 1000);
    } else if (timeRemaining === 0 && phase === 'playing') {
      // Time's up! End the turn
      endTurn();
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning, timeRemaining, phase, tick, endTurn]);

  const handleStartTurn = useCallback(() => {
    startTurn();
  }, [startTurn]);

  const handleCardGuessed = useCallback(() => {
    cardGuessed();
  }, [cardGuessed]);

  const handleSkipCard = useCallback(() => {
    if (canPass()) {
      skipCard();
    }
  }, [canPass, skipCard]);

  const isSkipAllowed = canPass();

  return {
    handleStartTurn,
    handleCardGuessed,
    handleSkipCard,
    isSkipAllowed,
    timeRemaining,
    isTimerRunning,
    currentRound,
  };
}

/**
 * Hook for round-specific rules
 */
export function useRoundRules() {
  const { currentRound, canPass } = useGameStore();

  const getRoundName = useCallback((round: 1 | 2 | 3): string => {
    const names = {
      1: 'Description',
      2: 'Un seul mot',
      3: 'Mime',
    };
    return names[round];
  }, []);

  const getRoundDescription = useCallback((round: 1 | 2 | 3): string => {
    const descriptions = {
      1: 'Décrivez le personnage avec autant de mots que vous voulez, sans dire son nom ni un mot de la même famille.',
      2: 'Donnez un seul mot pour faire deviner le personnage. Pas le droit de passer après avoir dit le mot !',
      3: 'Mimez le personnage sans parler ni faire de bruits.',
    };
    return descriptions[round];
  }, []);

  const getRoundEmoji = useCallback((round: 1 | 2 | 3): string => {
    const emojis = {
      1: '💬',
      2: '☝️',
      3: '🎭',
    };
    return emojis[round];
  }, []);

  const isPassAllowed = canPass();

  return {
    currentRound,
    getRoundName,
    getRoundDescription,
    getRoundEmoji,
    isPassAllowed,
  };
}

/**
 * Hook for card deck management
 */
export function useCardDeck() {
  const { round, allCards, setCards, addCustomCard } = useGameStore();

  const loadPredefinedCards = useCallback(async () => {
    try {
      const response = await fetch('/api/cards');
      const data = await response.json();
      if (data.cards) {
        setCards(
          data.cards.map((card: { id: number; content: string; category: string }) => ({
            id: String(card.id),
            content: card.content,
            category: card.category,
          }))
        );
      }
    } catch (error) {
      console.error('Failed to load cards:', error);
    }
  }, [setCards]);

  const addCard = useCallback(
    (content: string, submittedBy: string) => {
      addCustomCard(content, submittedBy);
    },
    [addCustomCard]
  );

  const remainingCards = round.deck.length + round.skippedCards.length;
  const totalCards = allCards.length;
  const guessedCards = round.usedCards.length;

  return {
    currentCard: round.currentCard,
    remainingCards,
    totalCards,
    guessedCards,
    loadPredefinedCards,
    addCard,
  };
}
