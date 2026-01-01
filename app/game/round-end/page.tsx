'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGameStore, TEAM_COLORS } from '@/stores/game-store';
import { RoundBadge, ScoreBoard } from '@/components/game';
import { ArrowRight, RotateCcw } from 'lucide-react';

export default function RoundEndPage() {
  const router = useRouter();
  const {
    teams,
    numberOfTeams,
    currentTeamIndex,
    currentRound,
    roundScores,
    nextRound,
    setPhase,
  } = useGameStore();

  const activeTeams = teams.slice(0, numberOfTeams);
  const roundScore = roundScores[currentRound];

  // Find winner(s) of this round
  const getWinnerInfo = () => {
    let maxScore = -1;
    let winners: number[] = [];
    
    activeTeams.forEach((team, index) => {
      const score = roundScore?.[team.id] ?? 0;
      if (score > maxScore) {
        maxScore = score;
        winners = [index];
      } else if (score === maxScore) {
        winners.push(index);
      }
    });

    return { winners, maxScore, isTie: winners.length > 1 };
  };

  const { winners, isTie } = getWinnerInfo();

  const handleNextRound = () => {
    nextRound();
    router.push('/game/ready');
  };

  const handleReplayRound = () => {
    setPhase('ready');
    router.push('/game/ready');
  };

  const isLastRound = currentRound === 3;

  return (
    <main className="min-h-screen p-4 bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-md mx-auto space-y-6 pt-8">
        {/* Round Complete */}
        <div className="text-center space-y-4">
          <div className="text-6xl">🎉</div>
          <h1 className="text-3xl font-bold text-white">Round {currentRound} terminé !</h1>
          <RoundBadge round={currentRound} size="lg" />
        </div>

        {/* Round Winner */}
        <Card className="text-center bg-white/10 border-white/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white">
              {isTie ? (
                'Égalité !'
              ) : (
                <>
                  {activeTeams[winners[0]]?.name} remporte ce round !
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`grid gap-4 text-center ${activeTeams.length <= 3 ? `grid-cols-${activeTeams.length}` : 'grid-cols-3'}`}>
              {activeTeams.map((team, index) => {
                const color = TEAM_COLORS[index];
                const score = roundScore?.[team.id] ?? 0;
                return (
                  <div key={team.id} className="space-y-1">
                    <p className={`text-sm ${color.text}`}>{team.name}</p>
                    <p className={`text-3xl font-bold ${color.text}`}>+{score}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Total Scores */}
        <ScoreBoard
          teams={activeTeams}
          currentTeamIndex={currentTeamIndex}
          roundScores={roundScore}
          showRoundScores
        />

        {/* Next Round Preview or Final */}
        {!isLastRound && (
          <Card className="bg-purple-600/20 border-purple-500/30 backdrop-blur">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-white">Prochain round</CardTitle>
            </CardHeader>
            <CardContent>
              <RoundBadge round={(currentRound + 1) as 1 | 2 | 3} showDescription />
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {isLastRound ? (
            <Button
              className="w-full h-14 text-lg bg-linear-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white font-bold"
              onClick={handleNextRound}
            >
              Voir les résultats
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <Button
              className="w-full h-14 text-lg bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold"
              onClick={handleNextRound}
            >
              Round {currentRound + 1}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          )}

          <Button
            variant="outline"
            className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
            onClick={handleReplayRound}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Rejouer ce round
          </Button>
        </div>
      </div>
    </main>
  );
}
