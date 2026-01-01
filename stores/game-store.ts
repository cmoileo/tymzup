import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Types
export type GameMode = 'classic' | 'quick';
export type RoundNumber = 1 | 2 | 3;
export type GamePhase =
  | 'home'
  | 'create'
  | 'teams'
  | 'card-submission'
  | 'ready'
  | 'playing'
  | 'round-end'
  | 'game-end';

export interface Player {
  id: string;
  name: string;
  teamId: string;
  isGameMaster: boolean;
}

export interface Card {
  id: string;
  content: string;
  category: string;
  submittedBy?: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  players: Player[];
  score: number;
}

export interface RoundState {
  number: RoundNumber;
  deck: Card[];
  usedCards: Card[];
  skippedCards: Card[];
  currentCard: Card | null;
  isActive: boolean;
}

export interface RoundScore {
  [teamId: string]: number;
}

export interface GameState {
  // Game info
  gameId: string | null;
  mode: GameMode;
  phase: GamePhase;

  // Players and teams
  players: Player[];
  teams: Team[];
  numberOfTeams: number;

  // Game state
  currentRound: RoundNumber;
  currentTeamIndex: number;
  currentPlayerIndex: Record<string, number>;

  // Round state
  round: RoundState;

  // Timer
  turnDuration: number;
  timeRemaining: number;
  isTimerRunning: boolean;

  // Cards
  allCards: Card[];
  gameCards: Card[]; // Cards actually used in the game (constant across rounds)
  selectedCardCount: number;
  customCardsEnabled: boolean;

  // Scores history per round
  roundScores: {
    1: RoundScore;
    2: RoundScore;
    3: RoundScore;
  };

  // Sound settings
  soundEnabled: boolean;
}

interface GameActions {
  // Initialization
  initGame: (mode: GameMode) => void;
  setGameId: (id: string) => void;
  resetGame: () => void;

  // Team configuration
  setNumberOfTeams: (count: number) => void;
  updateTeamName: (teamId: string, name: string) => void;

  // Players
  addPlayer: (name: string, teamId: string, isGameMaster?: boolean) => void;
  removePlayer: (playerId: string) => void;
  updatePlayerTeam: (playerId: string, teamId: string) => void;

  // Phase management
  setPhase: (phase: GamePhase) => void;

  // Cards
  setCards: (cards: Card[]) => void;
  addCustomCard: (content: string, submittedBy: string) => void;
  setSelectedCardCount: (count: number) => void;

  // Round management
  startRound: () => void;
  endRound: () => void;
  nextRound: () => void;

  // Turn management
  startTurn: () => void;
  endTurn: () => void;
  nextTeam: () => void;

  // Card actions during play
  drawCard: () => void;
  cardGuessed: () => void;
  skipCard: () => void;

  // Timer
  tick: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: () => void;

  // Sound
  setSoundEnabled: (enabled: boolean) => void;

  // Helpers
  canPass: () => boolean;
  getCurrentTeam: () => Team | null;
  getCurrentPlayer: () => Player | null;
  getWinner: () => Team | 'tie' | null;
}

// Team colors for UI styling
export const TEAM_COLORS = [
  { id: '1', hex: '#3b82f6', name: 'Équipe Bleue', bg: 'bg-blue-600', text: 'text-white', border: 'border-blue-500' },
  { id: '2', hex: '#f97316', name: 'Équipe Orange', bg: 'bg-orange-500', text: 'text-white', border: 'border-orange-400' },
  { id: '3', hex: '#22c55e', name: 'Équipe Verte', bg: 'bg-green-600', text: 'text-white', border: 'border-green-500' },
  { id: '4', hex: '#a855f7', name: 'Équipe Violette', bg: 'bg-purple-600', text: 'text-white', border: 'border-purple-500' },
  { id: '5', hex: '#ef4444', name: 'Équipe Rouge', bg: 'bg-red-600', text: 'text-white', border: 'border-red-500' },
  { id: '6', hex: '#eab308', name: 'Équipe Jaune', bg: 'bg-yellow-500', text: 'text-gray-900', border: 'border-yellow-400' },
];

function createTeams(count: number): Team[] {
  return TEAM_COLORS.slice(0, count).map((t) => ({
    id: t.id,
    name: t.name,
    color: t.hex,
    players: [],
    score: 0,
  }));
}

function createInitialRoundScores(teams: Team[]): { 1: RoundScore; 2: RoundScore; 3: RoundScore } {
  const emptyScores: RoundScore = {};
  teams.forEach((t) => {
    emptyScores[t.id] = 0;
  });
  return {
    1: { ...emptyScores },
    2: { ...emptyScores },
    3: { ...emptyScores },
  };
}

function createInitialPlayerIndex(teams: Team[]): Record<string, number> {
  const index: Record<string, number> = {};
  teams.forEach((t) => {
    index[t.id] = 0;
  });
  return index;
}

const initialRoundState: RoundState = {
  number: 1,
  deck: [],
  usedCards: [],
  skippedCards: [],
  currentCard: null,
  isActive: false,
};

const defaultTeams = createTeams(2);

const initialState: GameState = {
  gameId: null,
  mode: 'classic',
  phase: 'home',
  players: [],
  teams: defaultTeams,
  numberOfTeams: 2,
  currentRound: 1,
  currentTeamIndex: 0,
  currentPlayerIndex: createInitialPlayerIndex(defaultTeams),
  round: initialRoundState,
  turnDuration: 30,
  timeRemaining: 30,
  isTimerRunning: false,
  allCards: [],  gameCards: [],  selectedCardCount: 40,
  customCardsEnabled: true,
  roundScores: createInitialRoundScores(defaultTeams),
  soundEnabled: true,
};

// Utility to generate unique IDs
function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

// Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Initialization
      initGame: (mode) => {
        const gameId = generateId();
        const teams = createTeams(2);
        set({
          ...initialState,
          gameId,
          mode,
          phase: 'create',
          turnDuration: mode === 'quick' ? 20 : 30,
          timeRemaining: mode === 'quick' ? 20 : 30,
          teams,
          numberOfTeams: 2,
          currentPlayerIndex: createInitialPlayerIndex(teams),
          roundScores: createInitialRoundScores(teams),
        });
      },

      setGameId: (id) => set({ gameId: id }),

      resetGame: () => {
        const defaultTeams = createTeams(2);
        set({
          ...initialState,
          teams: defaultTeams,
          currentPlayerIndex: createInitialPlayerIndex(defaultTeams),
          roundScores: createInitialRoundScores(defaultTeams),
        });
      },

      // Team configuration
      setNumberOfTeams: (count) => {
        const clampedCount = Math.max(2, Math.min(6, count));
        const teams = createTeams(clampedCount);
        set({
          teams,
          numberOfTeams: clampedCount,
          players: [],
          currentPlayerIndex: createInitialPlayerIndex(teams),
          roundScores: createInitialRoundScores(teams),
        });
      },

      updateTeamName: (teamId, name) => {
        set((state) => ({
          teams: state.teams.map((t) =>
            t.id === teamId ? { ...t, name } : t
          ),
        }));
      },

      // Players
      addPlayer: (name, teamId, isGameMaster = false) => {
        const player: Player = {
          id: generateId(),
          name,
          teamId,
          isGameMaster,
        };
        set((state) => {
          const updatedPlayers = [...state.players, player];
          const updatedTeams = state.teams.map((team) => ({
            ...team,
            players: updatedPlayers.filter((p) => p.teamId === team.id),
          }));
          return {
            players: updatedPlayers,
            teams: updatedTeams,
          };
        });
      },

      removePlayer: (playerId) => {
        set((state) => {
          const updatedPlayers = state.players.filter((p) => p.id !== playerId);
          const updatedTeams = state.teams.map((team) => ({
            ...team,
            players: updatedPlayers.filter((p) => p.teamId === team.id),
          }));
          return {
            players: updatedPlayers,
            teams: updatedTeams,
          };
        });
      },

      updatePlayerTeam: (playerId, teamId) => {
        set((state) => {
          const updatedPlayers = state.players.map((p) =>
            p.id === playerId ? { ...p, teamId } : p
          );
          const updatedTeams = state.teams.map((team) => ({
            ...team,
            players: updatedPlayers.filter((p) => p.teamId === team.id),
          }));
          return {
            players: updatedPlayers,
            teams: updatedTeams,
          };
        });
      },

      // Phase management
      setPhase: (phase) => set({ phase }),

      // Cards
      setCards: (cards) => set({ allCards: cards }),

      addCustomCard: (content, submittedBy) => {
        const card: Card = {
          id: generateId(),
          content,
          category: 'custom',
          submittedBy,
        };
        set((state) => ({
          allCards: [...state.allCards, card],
        }));
      },

      setSelectedCardCount: (count) => {
        set({ selectedCardCount: Math.max(10, Math.min(200, count)) });
      },

      // Round management
      startRound: () => {
        const state = get();
        let cardsToUse: Card[];
        
        // Round 1: select and shuffle cards from allCards
        if (state.currentRound === 1) {
          cardsToUse = shuffleArray(state.allCards).slice(0, state.selectedCardCount);
          // Store these cards for subsequent rounds
          set({ gameCards: cardsToUse });
        } else {
          // Rounds 2 & 3: reuse the same cards from round 1
          cardsToUse = shuffleArray(state.gameCards);
        }

        set({
          round: {
            number: state.currentRound,
            deck: cardsToUse,
            usedCards: [],
            skippedCards: [],
            currentCard: null,
            isActive: true,
          },
          phase: 'playing',
        });
      },

      endRound: () => {
        set((state) => ({
          round: {
            ...state.round,
            isActive: false,
          },
          phase: 'round-end',
          isTimerRunning: false,
        }));
      },

      nextRound: () => {
        const state = get();
        const nextRoundNum = ((state.currentRound % 3) + 1) as RoundNumber;

        if (state.currentRound === 3) {
          set({ phase: 'game-end' });
        } else {
          set({
            currentRound: nextRoundNum,
            currentTeamIndex: 0,
            currentPlayerIndex: createInitialPlayerIndex(state.teams),
            round: {
              ...initialRoundState,
              number: nextRoundNum,
            },
            phase: 'ready',
          });
        }
      },

      // Turn management
      startTurn: () => {
        const state = get();
        const newDeck = [...state.round.deck];
        let currentCard = state.round.currentCard;

        if (!currentCard && newDeck.length > 0) {
          currentCard = newDeck.shift()!;
        }

        set({
          round: {
            ...state.round,
            deck: newDeck,
            currentCard,
          },
          timeRemaining: state.turnDuration,
          isTimerRunning: true,
        });
      },

      endTurn: () => {
        const state = get();
        const { currentCard, skippedCards, deck } = state.round;

        const cardsToReshuffle = [...skippedCards];
        if (currentCard) {
          cardsToReshuffle.push(currentCard);
        }

        const newDeck = shuffleArray([...deck, ...cardsToReshuffle]);

        set({
          round: {
            ...state.round,
            deck: newDeck,
            currentCard: null,
            skippedCards: [],
          },
          isTimerRunning: false,
          timeRemaining: state.turnDuration,
        });

        get().nextTeam();
      },

      nextTeam: () => {
        set((state) => {
          const nextTeamIndex = (state.currentTeamIndex + 1) % state.teams.length;
          const nextTeam = state.teams[nextTeamIndex];
          const teamPlayers = nextTeam.players;
          const currentIdx = state.currentPlayerIndex[nextTeam.id] || 0;
          const nextPlayerIdx = teamPlayers.length > 0 
            ? (currentIdx + (state.currentTeamIndex >= nextTeamIndex ? 1 : 0)) % teamPlayers.length
            : 0;

          return {
            currentTeamIndex: nextTeamIndex,
            currentPlayerIndex: {
              ...state.currentPlayerIndex,
              [nextTeam.id]: nextPlayerIdx,
            },
          };
        });
      },

      // Card actions during play
      drawCard: () => {
        set((state) => {
          const newDeck = [...state.round.deck];
          if (newDeck.length === 0) return state;

          const nextCard = newDeck.shift()!;
          return {
            round: {
              ...state.round,
              deck: newDeck,
              currentCard: nextCard,
            },
          };
        });
      },

      cardGuessed: () => {
        set((state) => {
          const { currentCard, usedCards, deck } = state.round;
          if (!currentCard) return state;

          const newUsedCards = [...usedCards, currentCard];
          const currentRound = state.currentRound;
          const currentTeam = state.teams[state.currentTeamIndex];

          // Update scores
          const newScore = currentTeam.score + 1;
          const newRoundScores = {
            ...state.roundScores,
            [currentRound]: {
              ...state.roundScores[currentRound],
              [currentTeam.id]: (state.roundScores[currentRound][currentTeam.id] || 0) + 1,
            },
          };

          const newTeams = state.teams.map((t) =>
            t.id === currentTeam.id ? { ...t, score: newScore } : t
          );

          // Check if round is over
          if (deck.length === 0 && state.round.skippedCards.length === 0) {
            return {
              round: {
                ...state.round,
                currentCard: null,
                usedCards: newUsedCards,
              },
              teams: newTeams,
              roundScores: newRoundScores,
              phase: 'round-end' as GamePhase,
              isTimerRunning: false,
            };
          }

          // Draw next card
          let newDeck = [...deck];
          let skippedCards = [...state.round.skippedCards];
          let nextCard: Card | null = null;

          if (newDeck.length > 0) {
            nextCard = newDeck.shift()!;
          } else if (skippedCards.length > 0) {
            newDeck = shuffleArray(skippedCards);
            skippedCards = [];
            nextCard = newDeck.shift()!;
          }

          return {
            round: {
              ...state.round,
              deck: newDeck,
              usedCards: newUsedCards,
              skippedCards,
              currentCard: nextCard,
            },
            teams: newTeams,
            roundScores: newRoundScores,
          };
        });
      },

      skipCard: () => {
        const state = get();
        if (state.currentRound === 1) return;

        set((state) => {
          const { currentCard, skippedCards, deck } = state.round;
          if (!currentCard) return state;

          const newSkippedCards = [...skippedCards, currentCard];
          let newDeck = [...deck];
          let nextCard: Card | null = null;

          if (newDeck.length > 0) {
            nextCard = newDeck.shift()!;
          } else if (newSkippedCards.length > 1) {
            const availableSkipped = newSkippedCards.slice(0, -1);
            if (availableSkipped.length > 0) {
              newDeck = shuffleArray(availableSkipped);
              nextCard = newDeck.shift()!;
            }
          }

          return {
            round: {
              ...state.round,
              deck: newDeck,
              skippedCards: nextCard ? newSkippedCards : [currentCard],
              currentCard: nextCard || currentCard,
            },
          };
        });
      },

      // Timer
      tick: () => {
        set((state) => {
          const newTime = state.timeRemaining - 1;
          if (newTime <= 0) {
            return {
              timeRemaining: 0,
              isTimerRunning: false,
            };
          }
          return { timeRemaining: newTime };
        });
      },

      pauseTimer: () => set({ isTimerRunning: false }),
      resumeTimer: () => set({ isTimerRunning: true }),
      resetTimer: () => set((state) => ({ timeRemaining: state.turnDuration })),

      // Sound
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),

      // Helpers
      canPass: () => {
        const state = get();
        return state.currentRound !== 1;
      },

      getCurrentTeam: () => {
        const state = get();
        return state.teams[state.currentTeamIndex] || null;
      },

      getCurrentPlayer: () => {
        const state = get();
        const team = state.teams[state.currentTeamIndex];
        if (!team || team.players.length === 0) return null;
        const playerIndex = state.currentPlayerIndex[team.id] || 0;
        return team.players[playerIndex] || null;
      },

      getWinner: () => {
        const state = get();
        if (state.phase !== 'game-end') return null;

        const sortedTeams = [...state.teams].sort((a, b) => b.score - a.score);
        if (sortedTeams.length < 2) return sortedTeams[0] || null;

        if (sortedTeams[0].score === sortedTeams[1].score) {
          return 'tie';
        }
        return sortedTeams[0];
      },
    }),
    {
      name: 'timesup-game-storage',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        gameId: state.gameId,
        mode: state.mode,
        phase: state.phase,
        players: state.players,
        teams: state.teams,
        numberOfTeams: state.numberOfTeams,
        currentRound: state.currentRound,
        currentTeamIndex: state.currentTeamIndex,
        currentPlayerIndex: state.currentPlayerIndex,
        allCards: state.allCards,
        selectedCardCount: state.selectedCardCount,
        roundScores: state.roundScores,
        turnDuration: state.turnDuration,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
