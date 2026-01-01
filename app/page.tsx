'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGameStore } from '@/stores/game-store';
import { Zap, Clock, Users, Trophy } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { initGame, resetGame } = useGameStore();

  const handleNewGame = (mode: 'classic' | 'quick') => {
    resetGame();
    initGame(mode);
    router.push('/game/create');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Time&apos;s Up!
          </h1>
          <p className="text-muted-foreground">
            Le jeu de devinettes en équipe
          </p>
        </div>

        {/* Game Mode Selection */}
        <div className="space-y-4">
          <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-2 hover:border-blue-500"
            onClick={() => handleNewGame('classic')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                Mode Classique
              </CardTitle>
              <CardDescription>
                30 secondes par tour, parfait pour une partie complète
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> 4+ joueurs en 2 équipes
                </li>
                <li className="flex items-center gap-2">
                  <Trophy className="w-4 h-4" /> 3 manches différentes
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-2 hover:border-orange-500"
            onClick={() => handleNewGame('quick')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-orange-100 dark:bg-orange-900">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                Mode Rapide
              </CardTitle>
              <CardDescription>
                20 secondes par tour, pour une partie express
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> 4+ joueurs en 2 équipes
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Rythme intense !
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Rules Summary */}
        <Card className="bg-gray-50 dark:bg-gray-800/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Comment jouer ?</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              <strong>Round 1 💬</strong> - Décrivez avec tous les mots
            </p>
            <p>
              <strong>Round 2 ☝️</strong> - Un seul mot !
            </p>
            <p>
              <strong>Round 3 🎭</strong> - Mimez en silence
            </p>
            <p className="pt-2 text-xs italic">
              ⚠️ Pas de droit de passer au Round 1 !
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Un seul téléphone suffit pour jouer ! 📱
        </p>
      </div>
    </main>
  );
}
