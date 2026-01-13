'use client';

import { motion } from 'framer-motion';
import { getTimeBarColor } from '@/lib/game-logic/score';
import { cn } from '@/lib/utils';

/**
 * 타임 바 Props 인터페이스
 */
export interface TimeBarProps {
  timeLeft: number;
  maxTime: number;
}

/**
 * Tant-R 스타일 타임 게이지 바 컴포넌트
 */
export const TimeBar = ({ timeLeft, maxTime }: TimeBarProps) => {
  const timePercent = (timeLeft / maxTime) * 100;
  const barColor = getTimeBarColor(timePercent);

  // 색상 클래스 맵핑
  const colorClasses = {
    BLUE: 'bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500',
    YELLOW: 'bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500',
    RED: 'bg-gradient-to-r from-red-500 via-red-400 to-red-500',
  };

  // 외곽 색상
  const borderColorClasses = {
    BLUE: 'border-blue-600',
    YELLOW: 'border-yellow-600',
    RED: 'border-red-600',
  };

  return (
    <div className="w-full h-8 bg-gradient-to-b from-gray-800 to-gray-900 border-b-4 border-gray-700 relative overflow-hidden">
      {/* 배경 격자 패턴 */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(255,255,255,0.1) 19px, rgba(255,255,255,0.1) 20px)',
        }} />
      </div>

      {/* 게이지 바 */}
      <motion.div
        className={cn(
          'h-full relative',
          colorClasses[barColor],
          'border-r-2',
          borderColorClasses[barColor]
        )}
        initial={{ width: '100%' }}
        animate={{
          width: `${timePercent}%`,
          opacity: barColor === 'RED' && timePercent < 20 ? [1, 0.7, 1] : 1,
        }}
        transition={{
          width: { duration: 0.1, ease: 'linear' },
          opacity: { duration: 0.3, repeat: barColor === 'RED' && timePercent < 20 ? Infinity : 0 },
        }}
      >
        {/* 빛나는 효과 */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent" />
        
        {/* 움직이는 하이라이트 */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </motion.div>

      {/* 시간 텍스트 (중앙) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-white font-bold text-sm tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {Math.ceil(timeLeft * 10) / 10}s
        </div>
      </div>
    </div>
  );
};
