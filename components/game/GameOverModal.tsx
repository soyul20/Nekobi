'use client';

import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Trophy, RotateCcw, Home, Award } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * 게임 오버 모달 Props 인터페이스
 */
export interface GameOverModalProps {
  score: number;
  stage: number;
  highScore: number;
  isNewHighScore: boolean;
  onRestart: () => void;
  onGoHome: () => void;
}

/**
 * 게임 오버 모달 컴포넌트 (PRD 기준 - 라이프 없음)
 */
export const GameOverModal = ({
  score,
  stage,
  highScore,
  isNewHighScore,
  onRestart,
  onGoHome,
}: GameOverModalProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ 
          delay: 0.1, 
          type: 'spring',
          stiffness: 200,
          damping: 20
        }}
      >
        <Card className="max-w-lg w-full shadow-2xl border-4 border-accent/30">
          <CardHeader>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            >
              <CardTitle className="text-4xl text-center">
                {isNewHighScore ? '🎊 신기록! 🎊' : '😿 게임 오버'}
              </CardTitle>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* 최종 점수 */}
            <div className="text-center space-y-3 bg-gradient-to-br from-primary/20 to-secondary/20 p-6 rounded-xl border-2 border-accent/20">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground text-lg"
              >
                최종 점수
              </motion.div>
              <motion.div
                className="text-7xl font-bold text-accent"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 150 }}
              >
                {score.toLocaleString()}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center justify-center gap-2 text-lg text-muted-foreground"
              >
                <Award className="w-5 h-5 text-accent" />
                <span>Stage {stage}까지 도달</span>
              </motion.div>
            </div>

            {/* 신기록 메시지 */}
            {isNewHighScore && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
                className="bg-gradient-to-r from-accent/20 via-accent/30 to-accent/20 border-2 border-accent rounded-xl p-6 text-center relative overflow-hidden"
              >
                {/* 반짝이는 효과 */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <Trophy className="w-16 h-16 text-accent mx-auto mb-3" />
                <p className="font-bold text-xl text-accent relative z-10">
                  새로운 최고 기록 달성!
                </p>
                <p className="text-sm text-muted-foreground mt-2 relative z-10">
                  축하합니다! 🎉
                </p>
              </motion.div>
            )}

            {/* 최고 기록 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-between p-5 bg-muted rounded-xl border-2 border-border"
            >
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-accent" />
                <span className="font-semibold text-lg">최고 기록</span>
              </div>
              <span className="text-2xl font-bold text-accent">
                {highScore.toLocaleString()}
              </span>
            </motion.div>

            {/* 버튼 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="space-y-3 pt-2"
            >
              <Button
                onClick={onRestart}
                variant="accent"
                size="lg"
                className="w-full text-lg"
              >
                <RotateCcw className="w-6 h-6 mr-2" />
                다시 도전하기
              </Button>

              <Button
                onClick={onGoHome}
                variant="secondary"
                size="lg"
                className="w-full text-lg"
              >
                <Home className="w-6 h-6 mr-2" />
                시작 화면으로
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};
