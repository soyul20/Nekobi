'use client';

import { INinjaCell } from '@/types/game';
import { NinjaCell } from './NinjaCell';

/**
 * 게임 보드 Props 인터페이스
 */
export interface GameBoardProps {
  cells: INinjaCell[];
  onCellClick: (cellId: number) => void;
  disabled: boolean;
  /** 애니메이션 속도 (ms) - NinjaCell에 전달 */
  animationSpeed?: number;
}

/**
 * 게임 보드 컴포넌트 - 와일드하고 크게 (PRD 기준)
 */
export const GameBoard = ({ cells, onCellClick, disabled, animationSpeed = 500 }: GameBoardProps) => {
  return (
    <div className="w-full relative">
      {/* 와일드한 배경 효과 */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/40 via-orange-900/30 to-red-900/40 blur-3xl animate-pulse" />
      
      {/* 메인 게임 보드 */}
      <div className="relative grid grid-cols-3 gap-4 md:gap-8 bg-gradient-to-br from-red-900/90 via-red-800/80 to-red-900/90 p-6 md:p-12 rounded-3xl shadow-[0_0_80px_rgba(220,38,38,0.5)] border-8 border-amber-900/60">
        {/* 불타는 효과 */}
        <div className="absolute -top-4 -left-4 w-32 h-32 bg-orange-500/30 rounded-full blur-2xl animate-pulse" />
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-red-500/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {cells.map((cell) => (
          <NinjaCell
            key={cell.id}
            cell={cell}
            onClick={onCellClick}
            disabled={disabled}
            animationSpeed={animationSpeed}
          />
        ))}
      </div>
    </div>
  );
};
