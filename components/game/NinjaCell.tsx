'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { INinjaCell } from '@/types/game';
import { cn } from '@/lib/utils';
import { NinjaCharacter } from './NinjaCharacter';

/**
 * 닌자 셀 Props 인터페이스
 */
export interface NinjaCellProps {
  cell: INinjaCell;
  onClick: (cellId: number) => void;
  disabled: boolean;
  /** 애니메이션 속도 (ms) - 빠른 속도에서는 애니메이션 간소화 */
  animationSpeed?: number;
}

/**
 * Tant-R 스타일 닌자 셀 - 와일드하고 크게 (PRD 기준)
 */
export const NinjaCell = ({ cell, onClick, disabled, animationSpeed = 500 }: NinjaCellProps) => {
  const handleClick = () => {
    if (!disabled) {
      onClick(cell.id);
    }
  };

  // 빠른 속도에서는 애니메이션 간소화 (200ms 이하)
  const isHighSpeed = animationSpeed < 200;

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        'relative aspect-square rounded-3xl transition-all duration-200',
        'flex items-center justify-center overflow-hidden',
        'bg-gradient-to-br from-amber-800 via-amber-700 to-amber-900',
        'border-4 md:border-8 border-amber-900/80 shadow-2xl',
        'hover:scale-110 hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:border-accent',
        'focus:outline-none focus:ring-4 focus:ring-accent/50',
        'disabled:cursor-not-allowed disabled:hover:scale-100',
        'active:scale-95',
        'min-h-[110px] md:min-h-[180px]',
        'transform-gpu' // GPU 가속
      )}
      aria-label={`셀 ${cell.id + 1}`}
    >
      {/* 나무 텍스처 - 강화된 효과 */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-600/40 to-transparent" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(0,0,0,0.15)_18px,rgba(0,0,0,0.15)_20px)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_18px,rgba(0,0,0,0.1)_18px,rgba(0,0,0,0.1)_20px)]" />
      
      {/* 나무 그림자 - 깊이감 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,0,0,0.5),transparent_60%)]" />

      {/* 빛나는 하이라이트 */}
      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent" />

      {/* 닌자 표시 - 고속에서는 즉시 표시 */}
      <AnimatePresence>
        {cell.isVisible && cell.ninja && (
          <motion.div
            key={`ninja-${cell.id}`}
            initial={isHighSpeed ? { opacity: 1, scale: 1 } : { y: '150%', opacity: 0, scale: 0.3, rotate: -30 }}
            animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
            exit={isHighSpeed ? { opacity: 1, scale: 1 } : { y: '150%', opacity: 0, scale: 0.3, rotate: 30 }}
            transition={isHighSpeed 
              ? { duration: 0 } // 즉시 표시/숨김
              : {
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }
            }
            className="relative z-10"
          >
            <div className="w-28 h-28 md:w-40 md:h-40 flex items-center justify-center">
              <NinjaCharacter 
                color={cell.ninja} 
                animate={true}
                size={140}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 잎사귀 장식 - 역동적으로 */}
      {!cell.isVisible && (
        <motion.div
          animate={{
            rotate: [0, 8, -8, 0],
            scale: [1, 1.08, 1],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-7xl md:text-9xl opacity-35 drop-shadow-2xl"
        >
          🌿
        </motion.div>
      )}
    </button>
  );
};
