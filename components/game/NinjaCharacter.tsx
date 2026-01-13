import { motion } from 'framer-motion';

/**
 * 고양이 닌자 캐릭터 컴포넌트
 * 캐주얼한 느낌의 고양이 닌자 - 표창을 들고 매서운 눈빛
 */

interface NinjaCharacterProps {
  /** 닌자 색상 */
  color: 'RED' | 'BLUE';
  /** 애니메이션 여부 */
  animate?: boolean;
  /** 크기 (px) */
  size?: number;
}

export const NinjaCharacter = ({ color, animate = false, size = 120 }: NinjaCharacterProps) => {
  const isRed = color === 'RED';
  
  // 색상 팔레트
  const ninjaColor = isRed ? '#EF4444' : '#3B82F6'; // 빨강 or 파랑
  const darkNinjaColor = isRed ? '#DC2626' : '#2563EB';
  const accentColor = isRed ? '#FCA5A5' : '#93C5FD';

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={animate ? { scale: 0, rotate: -180 } : {}}
      animate={animate ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* 그림자 */}
      <ellipse cx="60" cy="110" rx="35" ry="8" fill="black" opacity="0.15" />

      {/* 몸통 */}
      <motion.g
        animate={animate ? { y: [0, -3, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* 닌자 복장 (몸) */}
        <rect x="45" y="70" width="30" height="35" rx="5" fill={darkNinjaColor} />
        
        {/* 팔 (왼쪽) */}
        <rect x="35" y="75" width="12" height="25" rx="6" fill={ninjaColor} />
        
        {/* 팔 (오른쪽) - 표창 든 팔 */}
        <motion.g
          animate={animate ? { rotate: [-5, 5, -5] } : {}}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '80px 80px' }}
        >
          <rect x="73" y="75" width="12" height="25" rx="6" fill={ninjaColor} />
          
          {/* 표창 (수리검) */}
          <g transform="translate(87, 82)">
            <motion.g
              animate={animate ? { rotate: 360 } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '8px 8px' }}
            >
              {/* 표창 별 모양 */}
              <path
                d="M 8 0 L 10 6 L 16 8 L 10 10 L 8 16 L 6 10 L 0 8 L 6 6 Z"
                fill="#94A3B8"
                stroke="#475569"
                strokeWidth="0.5"
              />
              <circle cx="8" cy="8" r="2.5" fill="#64748B" />
            </motion.g>
          </g>
        </motion.g>

        {/* 머리 (고양이 얼굴) */}
        <circle cx="60" cy="55" r="28" fill={accentColor} />
        
        {/* 고양이 귀 (왼쪽) */}
        <path d="M 40 45 L 35 30 L 48 40 Z" fill={accentColor} />
        <path d="M 40 45 L 37 35 L 45 42 Z" fill={ninjaColor} />
        
        {/* 고양이 귀 (오른쪽) */}
        <path d="M 80 45 L 85 30 L 72 40 Z" fill={accentColor} />
        <path d="M 80 45 L 83 35 L 75 42 Z" fill={ninjaColor} />

        {/* 닌자 두건 */}
        <ellipse cx="60" cy="45" rx="30" ry="18" fill={ninjaColor} />
        <rect x="30" y="45" width="60" height="12" fill={ninjaColor} />
        
        {/* 두건 띠 (이마) */}
        <rect x="35" y="48" width="50" height="6" fill={darkNinjaColor} />
        <circle cx="60" cy="51" r="3" fill="white" opacity="0.3" />

        {/* 매서운 눈 (왼쪽) */}
        <g>
          <ellipse cx="50" cy="58" rx="6" ry="8" fill="white" />
          <ellipse cx="51" cy="59" rx="3" ry="5" fill="#1F2937" />
          <ellipse cx="52" cy="58" rx="1.5" ry="2" fill="white" opacity="0.8" />
          {/* 눈썹 (매서운) */}
          <path d="M 43 52 L 56 54" stroke={darkNinjaColor} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* 매서운 눈 (오른쪽) */}
        <g>
          <ellipse cx="70" cy="58" rx="6" ry="8" fill="white" />
          <ellipse cx="69" cy="59" rx="3" ry="5" fill="#1F2937" />
          <ellipse cx="68" cy="58" rx="1.5" ry="2" fill="white" opacity="0.8" />
          {/* 눈썹 (매서운) */}
          <path d="M 77 52 L 64 54" stroke={darkNinjaColor} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* 코 */}
        <path d="M 60 63 L 58 66 L 62 66 Z" fill="#1F2937" />

        {/* 입 (매서운 표정) */}
        <path d="M 55 70 Q 60 68 65 70" stroke="#1F2937" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* 수염 */}
        <g stroke="#1F2937" strokeWidth="1" strokeLinecap="round" opacity="0.6">
          <line x1="38" y1="62" x2="28" y2="60" />
          <line x1="38" y1="66" x2="28" y2="66" />
          <line x1="82" y1="62" x2="92" y2="60" />
          <line x1="82" y1="66" x2="92" y2="66" />
        </g>
      </motion.g>

      {/* 반짝임 효과 */}
      {animate && (
        <motion.g
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <circle cx="30" cy="40" r="2" fill="white" opacity="0.8" />
          <circle cx="90" cy="35" r="1.5" fill="white" opacity="0.8" />
          <circle cx="40" cy="90" r="1" fill="white" opacity="0.8" />
        </motion.g>
      )}
    </motion.svg>
  );
};
