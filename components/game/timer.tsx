'use client';

import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface TimerProps {
  timeRemaining: number;
  totalTime: number;
  isRunning: boolean;
  className?: string;
}

export function Timer({ timeRemaining, totalTime, isRunning, className }: TimerProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const percentage = (timeRemaining / totalTime) * 100;

  // Animate when time is low
  useEffect(() => {
    if (timeRemaining <= 5 && isRunning) {
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
    }
  }, [timeRemaining, isRunning]);

  const getColor = () => {
    if (percentage > 50) return 'text-green-500';
    if (percentage > 25) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getBackgroundColor = () => {
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      {/* Circular timer */}
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="48"
            cy="48"
            r="42"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Progress circle */}
          <circle
            cx="48"
            cy="48"
            r="42"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 42}`}
            strokeDashoffset={`${2 * Math.PI * 42 * (1 - percentage / 100)}`}
            className={cn(
              'transition-all duration-1000',
              getColor(),
              isAnimating && 'animate-pulse'
            )}
          />
        </svg>
        {/* Time display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              'text-3xl font-bold tabular-nums',
              getColor(),
              isAnimating && 'animate-bounce'
            )}
          >
            {timeRemaining}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full transition-all duration-1000 rounded-full',
            getBackgroundColor()
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
