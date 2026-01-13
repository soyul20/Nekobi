'use client';

import { TimeBar } from './TimeBar';
import { GAME_TIME_LIMIT } from '@/lib/game-logic/score';

/**
 * 게임 헤더 Props 인터페이스
 */
export interface GameHeaderProps {
  stage: number;
  timeLeft: number;
  isPlaying: boolean; // PLAYING 단계인지 여부
}

/**
 * Tant-R 스타일 게임 헤더 - 스테이지와 타임 바 (PLAYING 단계에서만 타임바 동작)
 */
export const GameHeader = ({ stage, timeLeft, isPlaying }: GameHeaderProps) => {
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      {/* 스테이지 정보 */}
      <div className="px-4 py-2 flex items-center justify-center bg-gradient-to-b from-primary to-primary/90">
        <div className="text-center">
          <div className="text-xs text-primary-foreground/70 tracking-wider">STAGE</div>
          <div className="text-2xl font-bold text-accent">{stage}</div>
        </div>
      </div>

      {/* 타임 바 - PLAYING 단계에서만 표시 */}
      {isPlaying && <TimeBar timeLeft={timeLeft} maxTime={GAME_TIME_LIMIT} />}
    </header>
  );
};
