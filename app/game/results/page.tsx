'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGameStore, TEAM_COLORS, type Team } from '@/stores/game-store';
import { useSound } from '@/hooks/use-sound';
import { Home, RotateCcw, Trophy, Medal } from 'lucide-react';

export default function ResultsPage() {
  const router = useRouter();
  const confettiRef = useRef(false);
  const { playApplause } = useSound();
  const {
    teams,
    numberOfTeams,
    roundScores,
    getWinner,
    resetGame,
  } = useGameStore();

  const activeTeams = teams.slice(0, numberOfTeams);
  const winnerResult = getWinner();
  const isTie = winnerResult === 'tie' || winnerResult === null;
  const winner = isTie ? null : winnerResult as Team;

  // Sort teams by score for ranking
  const sortedTeams = [...activeTeams].sort((a, b) => b.score - a.score);

  // Fire confetti on mount
  useEffect(() => {
    if (!confettiRef.current) {
      confettiRef.current = true;
      playApplause();
      
      const duration = 3000;
      const end = new Date().getTime() + duration;

      // Get winner colors or use rainbow for tie
      const colors = winner 
        ? [TEAM_COLORS[activeTeams.indexOf(winner)].hex, '#ffffff', '#ffd700']
        : ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();

      // Big burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors,
      });
    }
  }, [winner, activeTeams, playApplause]);

  const handleNewGame = () => {
    resetGame();
    router.push('/');
  };

  const handlePlayAgain = () => {
    // Keep players but reset game state
    const store = useGameStore.getState();
    const savedPlayers = [...store.players];
    const savedNumberOfTeams = store.numberOfTeams;
    const savedTeamNames = store.teams.map(t => t.name);
    
    resetGame();
    store.initGame('classic');
    store.setNumberOfTeams(savedNumberOfTeams);
    
    // Restore team names
    savedTeamNames.forEach((name, i) => {
      if (store.teams[i]) {
        store.updateTeamName(store.teams[i].id, name);
      }
    });
    
    // Re-add players
    savedPlayers.forEach((p) => store.addPlayer(p.name, p.teamId, p.isGameMaster));
    router.push('/game/cards');
  };

  return (
    <main className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-md mx-auto space-y-6 pt-8">
        {/* Winner Announcement */}
        <div className="text-center space-y-4">
          <div className="text-7xl">
            {isTie ? '🤝' : '🏆'}
          </div>
          <h1 className="text-4xl font-bold text-white">
            {isTie ? (
              'Égalité parfaite !'
            ) : (
              <>
                {winner?.name} gagne !
              </>
            )}
          </h1>
          {!isTie && (
            <p className="text-gray-300 text-lg">
              Félicitations à toute l&apos;équipe ! 🎉
            </p>
          )}
        </div>

        {/* Final Scores - Podium Style */}
        <Card className="border-2 border-yellow-500/50 bg-white/10 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-white">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Classement Final
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {sortedTeams.map((team, rank) => {
              const originalIndex = activeTeams.findIndex(t => t.id === team.id);
              const color = TEAM_COLORS[originalIndex];
              const isWinner = rank === 0 && !isTie;
              
              return (
                <div 
                  key={team.id}
                  className={`
                    flex items-center justify-between p-3 rounded-lg
                    ${isWinner ? 'bg-yellow-500/20 border border-yellow-500/50' : 'bg-white/5'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center font-bold
                      ${rank === 0 ? 'bg-yellow-500 text-black' : 
                        rank === 1 ? 'bg-gray-400 text-black' : 
                        rank === 2 ? 'bg-amber-700 text-white' : 
                        'bg-white/20 text-white'}
                    `}>
                      {rank + 1}
                    </div>
                    <div>
                      <p className={`font-bold ${color.text}`}>{team.name}</p>
                      <p className="text-xs text-gray-400">
                        {team.players.length} joueur{team.players.length > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isWinner && <Medal className="w-6 h-6 text-yellow-400" />}
                    <span className={`text-3xl font-bold ${color.text}`}>
                      {team.score}
                    </span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Round by Round Breakdown */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white">Détail par round</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {([1, 2, 3] as const).map((round) => {
                const scores = roundScores[round];
                return (
                  <div
                    key={round}
                    className="py-2 border-b border-white/10 last:border-0"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">
                        {round === 1 ? '💬' : round === 2 ? '☝️' : '🎭'}
                      </span>
                      <span className="font-medium text-white">Round {round}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {activeTeams.map((team, index) => {
                        const color = TEAM_COLORS[index];
                        const score = scores?.[team.id] ?? 0;
                        const maxScore = Math.max(...activeTeams.map(t => scores?.[t.id] ?? 0));
                        const isTop = score === maxScore && score > 0;
                        
                        return (
                          <div key={team.id} className="text-center">
                            <span className={`
                              text-sm font-mono px-2 py-1 rounded
                              ${isTop ? `${color.bg} ${color.text} font-bold` : 'text-gray-400'}
                            `}>
                              {team.name.slice(0, 8)}: {score}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="space-y-3 pt-4">
          <Button
            className="w-full h-14 text-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold"
            onClick={handlePlayAgain}
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Rejouer avec les mêmes équipes
          </Button>

          <Button
            variant="outline"
            className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
            onClick={handleNewGame}
          >
            <Home className="w-4 h-4 mr-2" />
            Nouvelle partie
          </Button>
        </div>
      </div>
    </main>
  );
}
