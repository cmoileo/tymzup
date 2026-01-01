'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGameStore, TEAM_COLORS } from '@/stores/game-store';
import { useGameLogic, useRoundRules } from '@/hooks/use-game-logic';
import { useSound } from '@/hooks/use-sound';
import { 
  GameCard, 
  Timer, 
  ScoreBoard, 
  GameActions, 
  RoundBadge,
  RoundIndicator 
} from '@/components/game';
import { Pause, Play, Home } from 'lucide-react';

export default function PlayPage() {
  const router = useRouter();
  const { playTick, playSuccess, playBuzzer, playWhoosh } = useSound();
  const lastTimeRef = useRef<number | null>(null);

  const {
    phase,
    teams,
    numberOfTeams,
    currentTeamIndex,
    currentRound,
    round,
    turnDuration,
    timeRemaining,
    isTimerRunning,
    roundScores,
    pauseTimer,
    resumeTimer,
    getCurrentPlayer,
    getCurrentTeam,
  } = useGameStore();

  const {
    handleStartTurn,
    handleCardGuessed,
    handleSkipCard,
    isSkipAllowed,
  } = useGameLogic();

  const { getRoundDescription } = useRoundRules();

  const currentTeam = getCurrentTeam();
  const currentPlayer = getCurrentPlayer();
  const isTurnActive = isTimerRunning || (phase === 'playing' && round.currentCard !== null);
  const activeTeams = teams.slice(0, numberOfTeams);
  const teamColor = TEAM_COLORS[currentTeamIndex];

  // Sound effects for timer
  useEffect(() => {
    if (isTimerRunning && timeRemaining <= 5 && timeRemaining > 0) {
      // Only play if time changed
      if (lastTimeRef.current !== timeRemaining) {
        playTick();
        lastTimeRef.current = timeRemaining;
      }
    }
    if (timeRemaining === 0 && lastTimeRef.current !== 0) {
      playBuzzer();
      lastTimeRef.current = 0;
    }
  }, [timeRemaining, isTimerRunning, playTick, playBuzzer]);

  // Reset ref when timer starts
  useEffect(() => {
    if (!isTimerRunning) {
      lastTimeRef.current = null;
    }
  }, [isTimerRunning]);

  // Navigate away if game is over or round ended
  useEffect(() => {
    if (phase === 'round-end') {
      router.push('/game/round-end');
    } else if (phase === 'game-end') {
      router.push('/game/results');
    }
  }, [phase, router]);

  const handleGuessed = () => {
    playSuccess();
    handleCardGuessed();
  };

  const handleSkip = () => {
    playWhoosh();
    handleSkipCard();
  };

  return (
    <main className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-md mx-auto space-y-4">
        {/* Round Indicator */}
        <div className="flex items-center justify-between">
          <RoundIndicator currentRound={currentRound} />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/')}
            className="text-white hover:bg-white/10"
          >
            <Home className="w-5 h-5" />
          </Button>
        </div>

        {/* Round Badge with Description */}
        <RoundBadge round={currentRound} showDescription />

        {/* Current Team/Player */}
        <Card className={`${teamColor.bg} border-2 ${teamColor.border}`}>
          <CardContent className="py-3 text-center">
            <p className={`text-lg font-bold ${teamColor.text}`}>
              {currentTeam?.name}
              {currentPlayer && ` • ${currentPlayer.name}`}
            </p>
          </CardContent>
        </Card>

        {/* Timer */}
        <Timer
          timeRemaining={timeRemaining}
          totalTime={turnDuration}
          isRunning={isTimerRunning}
          className="my-4"
        />

        {/* Game Card */}
        <div className="min-h-[200px]">
          {round.currentCard ? (
            <GameCard
              content={round.currentCard.content}
              category={round.currentCard.category}
              className="animate-bounce-in"
            />
          ) : (
            <Card className="min-h-[200px] flex items-center justify-center bg-white/10 border-white/20">
              <CardContent className="text-center py-10">
                <p className="text-xl text-white">
                  {isTurnActive ? 'Chargement...' : 'Prêt à jouer ?'}
                </p>
                <p className="text-sm text-gray-300 mt-2">
                  {getRoundDescription(currentRound)}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Remaining Cards */}
        <p className="text-center text-sm text-gray-300">
          {round.deck.length + round.skippedCards.length} cartes restantes
        </p>

        {/* Game Actions */}
        <GameActions
          onGuessed={handleGuessed}
          onSkip={handleSkip}
          onStartTurn={handleStartTurn}
          isSkipAllowed={isSkipAllowed}
          isPlaying={isTimerRunning}
          isTurnActive={isTurnActive}
        />

        {/* Pause/Resume */}
        {isTurnActive && (
          <Button
            variant="outline"
            className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
            onClick={() => (isTimerRunning ? pauseTimer() : resumeTimer())}
          >
            {isTimerRunning ? (
              <>
                <Pause className="w-4 h-4 mr-2" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" /> Reprendre
              </>
            )}
          </Button>
        )}

        {/* Score Board */}
        <ScoreBoard
          teams={activeTeams}
          currentTeamIndex={currentTeamIndex}
          roundScores={roundScores[currentRound]}
          showRoundScores
        />
      </div>
    </main>
  );
}
