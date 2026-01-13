'use client';

import { NinjaColor } from '@/types/game';
import { Target } from 'lucide-react';
import { NinjaCharacter } from './NinjaCharacter';

/**
 * 게임 푸터 Props 인터페이스
 */
export interface GameFooterProps {
  score: number;
  targetColor: NinjaColor;
}

/**
 * Tant-R 스타일 게임 푸터 - 점수와 타겟만 (PRD 기준)
 */
export const GameFooter = ({ score, targetColor }: GameFooterProps) => {
  const ninjaName = targetColor === 'RED' ? '아카 (Aka)' : '아오 (Ao)';
  const ninjaColorClass = targetColor === 'RED' 
    ? 'bg-ninja-red text-white border-red-700' 
    : 'bg-ninja-blue text-white border-blue-700';

  return (
    <footer className="bg-primary text-primary-foreground px-4 py-4 shadow-lg border-t-2 border-primary/50">
      <div className="max-w-4xl mx-auto grid grid-cols-2 items-center gap-4">
        {/* 중앙: 점수 */}
        <div className="text-center">
          <div className="text-xs text-primary-foreground/70 font-semibold">SCORE</div>
          <div className="text-3xl font-bold text-accent tabular-nums">
            {score.toLocaleString()}
          </div>
        </div>

        {/* 우측: 타겟 인디케이터 */}
        <div className="flex items-center justify-end gap-2">
          <Target className="w-5 h-5 text-accent" />
          <div className={`flex items-center gap-3 px-4 py-2 rounded-lg ${ninjaColorClass} border-2 shadow-lg font-bold`}>
            <div className="w-10 h-10">
              <NinjaCharacter 
                color={targetColor} 
                animate={false}
                size={40}
              />
            </div>
            <span>{ninjaName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
