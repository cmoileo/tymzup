'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, SkipForward, Play } from 'lucide-react';

interface GameActionsProps {
  onGuessed: () => void;
  onSkip: () => void;
  onStartTurn?: () => void;
  onPauseTurn?: () => void;
  isSkipAllowed: boolean;
  isPlaying: boolean;
  isTurnActive: boolean;
  className?: string;
}

export function GameActions({
  onGuessed,
  onSkip,
  onStartTurn,
  // onPauseTurn - available in props but handled by parent
  isSkipAllowed,
  isPlaying,
  isTurnActive,
  className,
}: GameActionsProps) {
  if (!isTurnActive && onStartTurn) {
    return (
      <div className={cn('flex justify-center', className)}>
        <Button
          size="lg"
          onClick={onStartTurn}
          className="w-full max-w-xs h-16 text-xl gap-3"
        >
          <Play className="w-6 h-6" />
          Commencer
        </Button>
      </div>
    );
  }

  return (
    <div className={cn('flex gap-4', className)}>
      {/* Skip button - disabled in round 1 */}
      <Button
        variant="outline"
        size="lg"
        onClick={onSkip}
        disabled={!isSkipAllowed || !isPlaying}
        className={cn(
          'flex-1 h-20 text-lg gap-2',
          !isSkipAllowed && 'opacity-50 cursor-not-allowed'
        )}
        title={!isSkipAllowed ? 'Passer n\'est pas autorisé au Round 1' : 'Passer cette carte'}
      >
        <SkipForward className="w-6 h-6" />
        <span className="flex flex-col items-start">
          <span>Passer</span>
          {!isSkipAllowed && (
            <span className="text-xs text-muted-foreground">
              Interdit au R1
            </span>
          )}
        </span>
      </Button>

      {/* Guessed button */}
      <Button
        size="lg"
        onClick={onGuessed}
        disabled={!isPlaying}
        className="flex-1 h-20 text-lg gap-2 bg-green-600 hover:bg-green-700"
      >
        <Check className="w-6 h-6" />
        Trouvé !
      </Button>
    </div>
  );
}
