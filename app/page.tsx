'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/Card';
import { Play, Trophy, Info, Timer, Target } from 'lucide-react';
import { useGameStore } from '@/lib/stores/game-store';

/**
 * 메인 페이지 - 게임 시작 화면 (PRD 기준)
 */
export default function Home() {
  const router = useRouter();
  const highScore = useGameStore((state) => state.highScore);
  const [isMounted, setIsMounted] = useState(false);

  // Hydration 에러 방지: 클라이언트에서만 highScore 표시
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleStartGame = () => {
    router.push('/game');
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        {/* 타이틀 */}
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-7xl font-bold text-primary animate-bounce-in">
            🐱 Nekobi 🥷
          </h1>
          <p className="text-2xl text-muted-foreground font-semibold">
            고양이 닌자를 찾아라!
          </p>
          <p className="text-sm text-accent font-bold">
            Tant-R Edition - 클래식 아케이드 스타일
          </p>
        </div>

        {/* 메인 카드 */}
        <Card className="animate-slide-up">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">게임 시작</CardTitle>
            <CardDescription className="text-base">
              5초간 닌자를 기억하고, 5초 안에 타겟을 찾으세요!
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* 최고 기록 - Hydration 에러 방지 */}
            {isMounted && highScore > 0 && (
              <div className="flex items-center justify-center gap-3 p-4 bg-accent/10 border-2 border-accent rounded-lg">
                <Trophy className="w-6 h-6 text-accent" />
                <div>
                  <div className="text-sm text-muted-foreground">최고 기록</div>
                  <div className="text-2xl font-bold text-accent">
                    {highScore.toLocaleString()}
                  </div>
                </div>
              </div>
            )}

            {/* 게임 특징 */}
            <div className="grid gap-4">
              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <div className="text-2xl">1️⃣</div>
                <div>
                  <div className="font-semibold">Phase 1: 기억하기 (5초)</div>
                  <div className="text-sm text-muted-foreground">
                    빨강🐱 + 파랑🐱 닌자가 나타났다 사라집니다
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <div className="text-2xl">2️⃣</div>
                <div>
                  <div className="font-semibold">Phase 2: 찾기 (5초)</div>
                  <div className="text-sm text-muted-foreground">
                    타이머 시작! 타겟 닌자를 5초 안에 찾으세요
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <div className="text-2xl">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <div className="font-semibold">두 종류의 닌자</div>
                  <div className="text-sm text-muted-foreground">
                    아카(빨강)와 아오(파랑) 중 타겟을 찾으세요
                  </div>
                </div>
              </div>
            </div>

            {/* 게임 규칙 */}
            <div className="p-4 bg-primary/10 border-2 border-primary/20 rounded-lg space-y-2">
              <h3 className="font-bold text-primary flex items-center gap-2">
                <Info className="w-5 h-5" />
                게임 규칙
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-success">✓</span>
                  <span>
                    타겟 닌자 정답 → 다음 스테이지 + 점수 획득
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-error">✗</span>
                  <span>오답 또는 시간 초과 → 즉시 게임오버</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-warning">!</span>
                  <span>
                    레벨이 올라갈수록 닌자가 더 빨라져요!
                  </span>
                </li>
              </ul>
            </div>

            {/* 시작 버튼 */}
            <div className="pt-4">
              <Button
                onClick={handleStartGame}
                variant="accent"
                size="lg"
                className="w-full text-xl"
              >
                <Play className="w-6 h-6 mr-2" />
                게임 시작
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 푸터 */}
        <div className="text-center text-sm text-muted-foreground">
          <p>🎮 Inspired by Tant-R (탄트알) - Classic Arcade Game</p>
          <p className="mt-1">Made with 💜 for Nekobi Players</p>
        </div>
      </div>
    </div>
  );
}
