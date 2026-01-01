'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Team, RoundScore } from '@/stores/game-store';

interface ScoreBoardProps {
  teams: Team[];
  currentTeamIndex: number;
  roundScores?: RoundScore | {
    1: RoundScore;
    2: RoundScore;
    3: RoundScore;
  };
  showRoundScores?: boolean;
  className?: string;
}

export function ScoreBoard({
  teams,
  currentTeamIndex,
  roundScores,
  showRoundScores = false,
  className,
}: ScoreBoardProps) {
  const gridCols = teams.length <= 2 ? 'grid-cols-2' : 
                   teams.length <= 3 ? 'grid-cols-3' : 
                   teams.length <= 4 ? 'grid-cols-2 md:grid-cols-4' : 
                   'grid-cols-2 md:grid-cols-3';

  // Check if roundScores is a full round history or just current round
  const isFullRoundHistory = roundScores && '1' in roundScores && '2' in roundScores;

  return (
    <div className={cn('grid gap-3', gridCols, className)}>
      {teams.map((team, index) => (
        <Card
          key={team.id}
          className={cn(
            'transition-all duration-300 bg-white/10 border-white/20 backdrop-blur',
            currentTeamIndex === index && 'ring-2 shadow-lg',
          )}
          style={{
            borderColor: currentTeamIndex === index ? team.color : undefined,
            boxShadow: currentTeamIndex === index ? `0 4px 14px ${team.color}30` : undefined,
          }}
        >
          <CardHeader className="pb-2 px-3 pt-3">
            <CardTitle className="text-sm md:text-base flex items-center gap-2 text-white">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: team.color }}
              />
              <span className="truncate">{team.name}</span>
              {currentTeamIndex === index && (
                <Badge 
                  variant="secondary" 
                  className="ml-auto text-xs px-1.5 py-0 shrink-0 bg-white/20"
                >
                  🎯
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3">
            <p
              className="text-3xl md:text-4xl font-bold text-center"
              style={{ color: team.color }}
            >
              {team.score}
            </p>
            {showRoundScores && roundScores && (
              <div className="mt-2 text-xs text-gray-300 text-center">
                {isFullRoundHistory ? (
                  <div className="flex justify-center gap-2 flex-wrap">
                    <span className="bg-white/10 px-1.5 py-0.5 rounded">
                      R1: {(roundScores as { 1: RoundScore })[1]?.[team.id] ?? 0}
                    </span>
                    <span className="bg-white/10 px-1.5 py-0.5 rounded">
                      R2: {(roundScores as { 2: RoundScore })[2]?.[team.id] ?? 0}
                    </span>
                    <span className="bg-white/10 px-1.5 py-0.5 rounded">
                      R3: {(roundScores as { 3: RoundScore })[3]?.[team.id] ?? 0}
                    </span>
                  </div>
                ) : (
                  <span className="bg-white/10 px-2 py-0.5 rounded">
                    +{(roundScores as RoundScore)?.[team.id] ?? 0} ce round
                  </span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
