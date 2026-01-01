'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useGameStore, TEAM_COLORS } from '@/stores/game-store';
import { RoundBadge, RoundIndicator, ScoreBoard } from '@/components/game';
import { Play, ArrowLeft, Info } from 'lucide-react';

export default function ReadyPage() {
  const router = useRouter();
  const { 
    teams,
    numberOfTeams,
    currentTeamIndex,
    currentRound, 
    allCards,
    startRound,
    getCurrentPlayer,
    getCurrentTeam,
  } = useGameStore();

  const currentTeam = getCurrentTeam();
  const currentPlayer = getCurrentPlayer();
  const activeTeams = teams.slice(0, numberOfTeams);
  const teamColor = TEAM_COLORS[currentTeamIndex];

  const handleStartRound = () => {
    startRound();
    router.push('/game/play');
  };

  const getRoundRules = () => {
    switch (currentRound) {
      case 1:
        return {
          title: 'Description libre',
          rules: [
            'Décrivez le personnage avec tous les mots que vous voulez',
            'Interdit de dire le nom ou un mot de la même famille',
            '⚠️ PASSER EST INTERDIT dans ce round !',
          ],
        };
      case 2:
        return {
          title: 'Un seul mot',
          rules: [
            'Donnez UN SEUL mot pour faire deviner',
            'Une fois le mot dit, vous ne pouvez pas en donner un autre',
            'Vous pouvez passer avant de donner votre mot',
          ],
        };
      case 3:
        return {
          title: 'Mime',
          rules: [
            'Mimez le personnage en silence',
            'Aucun son, aucun mot, aucun bruit',
            'Vous pouvez passer si vous bloquez',
          ],
        };
    }
  };

  const rules = getRoundRules();

  return (
    <main className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/game/cards')}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">Prêts à jouer ?</h1>
            <p className="text-sm text-gray-300">
              {allCards.length} cartes dans le deck
            </p>
          </div>
        </div>

        {/* Round Progress */}
        <RoundIndicator currentRound={currentRound} />

        {/* Current Round Info */}
        <Card className="border-2 border-purple-500 bg-white/10 backdrop-blur">
          <CardHeader className="pb-2">
            <RoundBadge round={currentRound} size="lg" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2 text-white">
                <Info className="w-4 h-4" />
                Règles du Round {currentRound}
              </h3>
              <ul className="text-sm text-gray-300 space-y-1">
                {rules.rules.map((rule, i) => (
                  <li key={i} className={rule.startsWith('⚠️') ? 'text-red-400 font-medium' : ''}>
                    • {rule}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Score Board */}
        <ScoreBoard
          teams={activeTeams}
          currentTeamIndex={currentTeamIndex}
        />

        {/* Current Team/Player */}
        <Card className={`${teamColor.bg} border-2 ${teamColor.border}`}>
          <CardContent className="pt-6 text-center">
            <p className={`text-sm ${teamColor.text} opacity-80 mb-1`}>C&apos;est au tour de</p>
            <p className={`text-2xl font-bold ${teamColor.text}`}>
              {currentTeam?.name}
            </p>
            {currentPlayer && (
              <p className={`text-lg ${teamColor.text} opacity-80`}>
                {currentPlayer.name} fait deviner
              </p>
            )}
          </CardContent>
        </Card>

        {/* Start Button */}
        <Button
          className="w-full h-16 text-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold"
          onClick={handleStartRound}
        >
          <Play className="w-6 h-6 mr-2" />
          C&apos;est parti !
        </Button>
      </div>
    </main>
  );
}
