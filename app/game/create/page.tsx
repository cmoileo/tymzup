'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGameStore, TEAM_COLORS } from '@/stores/game-store';
import { Users, Plus, Minus, Crown } from 'lucide-react';

export default function CreateGamePage() {
  const router = useRouter();
  const { 
    teams, 
    numberOfTeams, 
    setNumberOfTeams, 
    addPlayer, 
    removePlayer, 
    updateTeamName,
    resetGame 
  } = useGameStore();
  
  const [playerName, setPlayerName] = useState('');
  const [selectedTeamIndex, setSelectedTeamIndex] = useState(0);

  const handleAddPlayer = () => {
    if (playerName.trim()) {
      addPlayer(playerName.trim(), teams[selectedTeamIndex].id);
      setPlayerName('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddPlayer();
    }
  };

  const handleTeamCountChange = (delta: number) => {
    const newCount = numberOfTeams + delta;
    if (newCount >= 2 && newCount <= 6) {
      setNumberOfTeams(newCount);
      // Reset selected team if it's now out of range
      if (selectedTeamIndex >= newCount) {
        setSelectedTeamIndex(newCount - 1);
      }
    }
  };

  const canStartGame = () => {
    // At least 2 players per team
    return teams.slice(0, numberOfTeams).every(team => team.players.length >= 2);
  };

  const getTotalPlayers = () => {
    return teams.slice(0, numberOfTeams).reduce((sum, team) => sum + team.players.length, 0);
  };

  const handleStartGame = () => {
    if (canStartGame()) {
      router.push('/game/cards');
    }
  };

  const handleReset = () => {
    resetGame();
    setPlayerName('');
    setSelectedTeamIndex(0);
  };

  const activeTeams = teams.slice(0, numberOfTeams);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
            <Crown className="h-8 w-8 text-yellow-400" />
            Créer une partie
          </h1>
          <p className="text-gray-300">Configurez les équipes et ajoutez les joueurs</p>
        </div>

        {/* Team Count Selector */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-center">Nombre d&apos;équipes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleTeamCountChange(-1)}
                disabled={numberOfTeams <= 2}
                className="h-12 w-12 rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
              >
                <Minus className="h-6 w-6" />
              </Button>
              <div className="text-5xl font-bold text-white min-w-20 text-center">
                {numberOfTeams}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleTeamCountChange(1)}
                disabled={numberOfTeams >= 6}
                className="h-12 w-12 rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
              >
                <Plus className="h-6 w-6" />
              </Button>
            </div>
            <p className="text-center text-gray-400 text-sm mt-2">Entre 2 et 6 équipes</p>
          </CardContent>
        </Card>

        {/* Team Selection */}
        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
          {activeTeams.map((team, index) => {
            const color = TEAM_COLORS[index];
            const isSelected = selectedTeamIndex === index;
            return (
              <Button
                key={team.id}
                onClick={() => setSelectedTeamIndex(index)}
                className={`
                  h-auto py-3 px-4 flex flex-col items-center gap-1 transition-all
                  ${isSelected 
                    ? `${color.bg} ${color.text} ring-2 ring-white ring-offset-2 ring-offset-transparent shadow-lg scale-105` 
                    : `bg-white/10 text-white hover:bg-white/20 border border-white/20`
                  }
                `}
              >
                <span className="font-bold">{team.name}</span>
                <span className="text-xs opacity-80">{team.players.length} joueur{team.players.length !== 1 ? 's' : ''}</span>
              </Button>
            );
          })}
        </div>

        {/* Add Player Form */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5" />
              Ajouter un joueur à {activeTeams[selectedTeamIndex]?.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="Nom du joueur"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-white/10 border-white/30 text-white placeholder:text-gray-400"
              />
              <Button 
                onClick={handleAddPlayer}
                disabled={!playerName.trim()}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Plus className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Team Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {activeTeams.map((team, index) => {
            const color = TEAM_COLORS[index];
            return (
              <Card 
                key={team.id} 
                className={`${color.bg} border-2 ${color.border}`}
              >
                <CardHeader className="pb-2">
                  <CardTitle className={`${color.text} flex items-center justify-between`}>
                    <Input
                      value={team.name}
                      onChange={(e) => updateTeamName(team.id, e.target.value)}
                      className={`bg-transparent border-none ${color.text} font-bold text-lg p-0 h-auto focus-visible:ring-0`}
                    />
                    <span className="text-sm font-normal opacity-80">
                      {team.players.length} joueur{team.players.length !== 1 ? 's' : ''}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {team.players.length === 0 ? (
                    <p className={`${color.text} opacity-60 text-sm text-center py-4`}>
                      Aucun joueur
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {team.players.map((player) => (
                        <li 
                          key={player.id} 
                          className={`flex items-center justify-between ${color.text} bg-white/20 rounded-lg px-3 py-2`}
                        >
                          <span className="font-medium">{player.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removePlayer(player.id)}
                            className={`${color.text} hover:bg-white/20 h-8 w-8 p-0`}
                          >
                            ×
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Footer Stats & Actions */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-gray-300">
                  <span className="text-2xl font-bold text-white">{getTotalPlayers()}</span> joueurs au total
                </p>
                {!canStartGame() && (
                  <p className="text-amber-400 text-sm">
                    ⚠️ Minimum 2 joueurs par équipe
                  </p>
                )}
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  Réinitialiser
                </Button>
                <Button
                  onClick={handleStartGame}
                  disabled={!canStartGame()}
                  className="bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-8 disabled:opacity-50"
                >
                  Continuer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
