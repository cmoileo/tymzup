'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { RoundNumber } from '@/stores/game-store';

interface RoundBadgeProps {
  round: RoundNumber;
  showDescription?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ROUND_INFO = {
  1: {
    name: 'Description',
    description: 'Décrivez avec tous les mots que vous voulez',
    emoji: '💬',
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  2: {
    name: 'Un seul mot',
    description: 'Un seul mot pour faire deviner',
    emoji: '☝️',
    color: 'bg-purple-500 hover:bg-purple-600',
  },
  3: {
    name: 'Mime',
    description: 'Mimez sans parler',
    emoji: '🎭',
    color: 'bg-orange-500 hover:bg-orange-600',
  },
};

export function RoundBadge({
  round,
  showDescription = false,
  size = 'md',
  className,
}: RoundBadgeProps) {
  const info = ROUND_INFO[round];

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-lg px-4 py-2',
  };

  return (
    <div className={cn('flex flex-col items-center gap-1', className)}>
      <Badge
        className={cn(
          'font-semibold text-white border-0',
          info.color,
          sizeClasses[size]
        )}
      >
        <span className="mr-1.5">{info.emoji}</span>
        Round {round} - {info.name}
      </Badge>
      {showDescription && (
        <p className="text-sm text-muted-foreground text-center max-w-xs">
          {info.description}
        </p>
      )}
    </div>
  );
}

interface RoundIndicatorProps {
  currentRound: RoundNumber;
  className?: string;
}

export function RoundIndicator({ currentRound, className }: RoundIndicatorProps) {
  return (
    <div className={cn('flex justify-center gap-2', className)}>
      {([1, 2, 3] as RoundNumber[]).map((round) => (
        <div
          key={round}
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300',
            round === currentRound
              ? 'bg-primary text-primary-foreground scale-110 shadow-lg'
              : round < currentRound
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
          )}
        >
          {round < currentRound ? '✓' : ROUND_INFO[round].emoji}
        </div>
      ))}
    </div>
  );
}
