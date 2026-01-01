'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Check, Send } from 'lucide-react';

export default function AddCardPage() {
  const params = useParams();
  const gameId = params.gameId as string;
  
  const [playerName, setPlayerName] = useState('');
  const [cardContent, setCardContent] = useState('');
  const [submittedCards, setSubmittedCards] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  const handleJoin = () => {
    if (playerName.trim()) {
      setHasJoined(true);
    }
  };

  const handleSubmitCard = async () => {
    if (!cardContent.trim()) return;

    setIsSubmitting(true);
    
    try {
      // In a real implementation, this would call an API
      // For now, we'll just add locally
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
      
      setSubmittedCards((prev) => [...prev, cardContent.trim()]);
      setCardContent('');
    } catch (error) {
      console.error('Failed to submit card:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!hasJoined) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-linear-to-b from-purple-50 to-white dark:from-gray-900 dark:to-gray-800">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="text-5xl mb-4">🎴</div>
            <CardTitle className="text-2xl">Time&apos;s Up!</CardTitle>
            <CardDescription>
              Ajoutez vos cartes à la partie
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="playerName">Votre prénom</Label>
              <Input
                id="playerName"
                placeholder="Entrez votre prénom..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
              />
            </div>
            <Button
              className="w-full"
              onClick={handleJoin}
              disabled={!playerName.trim()}
            >
              Rejoindre
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Code de partie : {gameId}
            </p>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 bg-linear-to-b from-purple-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold">Bonjour {playerName} !</h1>
          <p className="text-muted-foreground">
            Ajoutez des personnages célèbres
          </p>
        </div>

        {/* Add Card Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Nouvelle carte
            </CardTitle>
            <CardDescription>
              Pensez à des célébrités, personnages fictifs, etc.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardContent">Nom du personnage</Label>
              <div className="flex gap-2">
                <Input
                  id="cardContent"
                  placeholder="Ex: Albert Einstein, Batman..."
                  value={cardContent}
                  onChange={(e) => setCardContent(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmitCard()}
                  disabled={isSubmitting}
                />
                <Button
                  onClick={handleSubmitCard}
                  disabled={!cardContent.trim() || isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submitted Cards */}
        {submittedCards.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                Vos cartes ({submittedCards.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {submittedCards.map((card, index) => (
                  <Badge key={index} className="bg-purple-500">
                    {card}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tips */}
        <Card className="bg-gray-50 dark:bg-gray-800/50">
          <CardContent className="pt-4">
            <h3 className="font-medium mb-2">💡 Conseils</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Choisissez des personnages connus de tous</li>
              <li>• Mélangez célébrités, personnages fictifs, historiques</li>
              <li>• Évitez les personnages trop obscurs</li>
              <li>• Vous pouvez ajouter autant de cartes que vous voulez !</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
