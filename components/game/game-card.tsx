'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface GameCardProps {
  content: string;
  category?: string;
  isRevealed?: boolean;
  className?: string;
}

export function GameCard({
  content,
  category,
  isRevealed = true,
  className,
}: GameCardProps) {
  return (
    <Card
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        'min-h-[200px] flex items-center justify-center',
        isRevealed ? 'bg-white dark:bg-gray-900' : 'bg-primary',
        className
      )}
    >
      <CardContent className="p-6 text-center">
        {isRevealed ? (
          <>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {content}
            </p>
            {category && (
              <span className="text-sm text-muted-foreground capitalize">
                {category}
              </span>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center">
            <span className="text-6xl">🎴</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
