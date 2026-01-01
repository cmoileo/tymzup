'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { useGameStore } from '@/stores/game-store';
import { useCardDeck } from '@/hooks/use-game-logic';
import { ArrowLeft, ArrowRight, Plus, Shuffle, Check, Minus, Volume2, VolumeX } from 'lucide-react';

export default function CardsPage() {
  const router = useRouter();
  const { 
    allCards, 
    setPhase, 
    players,
    selectedCardCount,
    setSelectedCardCount,
    soundEnabled,
    setSoundEnabled
  } = useGameStore();
  const { loadPredefinedCards, addCard } = useCardDeck();
  const [customCardInput, setCustomCardInput] = useState('');
  const [selectedPlayer] = useState(players[0]?.id || '');
  const [hasLoadedCards, setHasLoadedCards] = useState(false);

  // Load predefined cards on mount
  useEffect(() => {
    if (!hasLoadedCards && allCards.length === 0) {
      loadPredefinedCards().then(() => setHasLoadedCards(true));
    }
  }, [hasLoadedCards, allCards.length, loadPredefinedCards]);

  const customCards = allCards.filter((c) => c.category === 'custom');
  const predefinedCards = allCards.filter((c) => c.category !== 'custom');

  const handleAddCustomCard = () => {
    if (customCardInput.trim() && selectedPlayer) {
      addCard(customCardInput.trim(), selectedPlayer);
      setCustomCardInput('');
    }
  };

  const handleContinue = () => {
    setPhase('ready');
    router.push('/game/ready');
  };

  const canContinue = allCards.length >= selectedCardCount;
  const maxCards = Math.min(allCards.length, 100);

  return (
    <main className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/game/create')}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">Préparation des cartes</h1>
            <p className="text-sm text-gray-300">
              {allCards.length} cartes disponibles
            </p>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white">
            {canContinue ? <Check className="w-3 h-3 mr-1" /> : null}
            {allCards.length}
          </Badge>
        </div>

        {/* Card Count Selector */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-lg">Nombre de cartes pour la partie</CardTitle>
            <CardDescription className="text-gray-300">
              Choisissez combien de cartes seront jouées
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setSelectedCardCount(Math.max(10, selectedCardCount - 5))}
                disabled={selectedCardCount <= 10}
                className="h-10 w-10 bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="flex-1">
                <Slider
                  value={[selectedCardCount]}
                  onValueChange={(v: number[]) => setSelectedCardCount(v[0])}
                  min={10}
                  max={Math.max(100, allCards.length)}
                  step={5}
                  className="w-full"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setSelectedCardCount(Math.min(maxCards, selectedCardCount + 5))}
                disabled={selectedCardCount >= maxCards}
                className="h-10 w-10 bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-center">
              <span className="text-4xl font-bold text-white">{selectedCardCount}</span>
              <span className="text-gray-300 ml-2">cartes</span>
            </div>
            {allCards.length < selectedCardCount && (
              <p className="text-amber-400 text-sm text-center">
                ⚠️ Seulement {allCards.length} cartes disponibles
              </p>
            )}
          </CardContent>
        </Card>

        {/* Sound Toggle */}
        <Card className="bg-white/10 border-white/20 backdrop-blur">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 className="h-5 w-5 text-green-400" />
                ) : (
                  <VolumeX className="h-5 w-5 text-gray-400" />
                )}
                <span className="text-white font-medium">Effets sonores</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`
                  ${soundEnabled 
                    ? 'bg-green-600/20 border-green-500 text-green-400 hover:bg-green-600/30' 
                    : 'bg-white/10 border-white/30 text-gray-400 hover:bg-white/20'
                  }
                `}
              >
                {soundEnabled ? 'Activé' : 'Désactivé'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${Math.min((allCards.length / selectedCardCount) * 100, 100)}%` }}
          />
        </div>

        <Tabs defaultValue="predefined" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/10">
            <TabsTrigger value="predefined" className="data-[state=active]:bg-white/20 text-white">
              <Shuffle className="w-4 h-4 mr-2" />
              Prédéfinies ({predefinedCards.length})
            </TabsTrigger>
            <TabsTrigger value="custom" className="data-[state=active]:bg-white/20 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Personnalisées ({customCards.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="predefined" className="space-y-4">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-lg text-white">Cartes prédéfinies</CardTitle>
                <CardDescription className="text-gray-300">
                  {predefinedCards.length} personnalités célèbres sont prêtes !
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                  {predefinedCards.slice(0, 20).map((card) => (
                    <Badge key={card.id} variant="outline" className="text-xs bg-white/10 text-white border-white/30">
                      {card.content}
                    </Badge>
                  ))}
                  {predefinedCards.length > 20 && (
                    <Badge className="bg-purple-600 text-white">
                      +{predefinedCards.length - 20} autres
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="custom" className="space-y-4">
            {/* Add custom card form */}
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-lg text-white">Ajouter une carte</CardTitle>
                <CardDescription className="text-gray-300">
                  Ajoutez vos propres personnalités !
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardContent" className="text-white">Nom du personnage</Label>
                  <div className="flex gap-2">
                    <Input
                      id="cardContent"
                      placeholder="Ex: Mon prof de maths..."
                      value={customCardInput}
                      onChange={(e) => setCustomCardInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCustomCard()}
                      className="bg-white/10 border-white/30 text-white placeholder:text-gray-400"
                    />
                    <Button 
                      onClick={handleAddCustomCard}
                      disabled={!customCardInput.trim() || !selectedPlayer}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Display custom cards */}
                {customCards.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-white">Vos cartes personnalisées</Label>
                    <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                      {customCards.map((card) => (
                        <Badge key={card.id} className="bg-amber-600/20 text-amber-300 border-amber-500/30">
                          {card.content}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Continue Button */}
        <Button
          className="w-full h-14 text-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold disabled:opacity-50"
          disabled={!canContinue}
          onClick={handleContinue}
        >
          Continuer
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>

        {!canContinue && (
          <p className="text-center text-amber-400 text-sm">
            Il manque {selectedCardCount - allCards.length} carte{selectedCardCount - allCards.length > 1 ? 's' : ''}
          </p>
        )}
      </div>
    </main>
  );
}
