'use client';

import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { X } from 'lucide-react';

/**
 * 게임 가이드 Props 인터페이스
 */
export interface GameGuideProps {
  onClose: () => void;
}

/**
 * 게임 가이드 오버레이 컴포넌트 - 첫 플레이 시 표시 (라이프 제거)
 */
export const GameGuide = ({ onClose }: GameGuideProps) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <Card className="max-w-2xl w-full relative">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="닫기"
        >
          <X className="w-6 h-6" />
        </button>
        
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            🐱 Nekobi 게임 방법 🥷
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* 게임 목표 */}
          <div>
            <h3 className="text-xl font-bold mb-2 text-secondary">🎯 게임 목표</h3>
            <p className="text-muted-foreground">
              2단계로 진행되는 게임입니다. <span className="font-bold text-accent">빨강 닌자</span>와 <span className="font-bold text-accent">파랑 닌자</span>의 위치를 기억하고 타겟을 찾으세요!
            </p>
          </div>
          
          {/* 닌자 소개 */}
          <div>
            <h3 className="text-xl font-bold mb-3 text-secondary">🐱 닌자 소개</h3>
            <div className="flex gap-4 justify-center">
              <div className="flex flex-col items-center gap-2 p-4 bg-ninja-red/10 rounded-lg border-2 border-ninja-red">
                <div className="w-16 h-16 bg-ninja-red rounded-full flex items-center justify-center text-3xl border-4 border-ninja-red">
                  🐱
                </div>
                <div className="text-center">
                  <div className="font-bold text-ninja-red">아카 (Aka)</div>
                  <div className="text-xs text-muted-foreground">정열적인 레드 닌자</div>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2 p-4 bg-ninja-blue/10 rounded-lg border-2 border-ninja-blue">
                <div className="w-16 h-16 bg-ninja-blue rounded-full flex items-center justify-center text-3xl border-4 border-ninja-blue">
                  🐱
                </div>
                <div className="text-center">
                  <div className="font-bold text-ninja-blue">아오 (Ao)</div>
                  <div className="text-xs text-muted-foreground">침착한 블루 닌자</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 게임 규칙 */}
          <div>
            <h3 className="text-xl font-bold mb-2 text-secondary">📜 게임 규칙</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-accent font-bold">1️⃣</span>
                <span><span className="font-bold text-accent">Phase 1 (5초)</span> - 빨강과 파랑 닌자가 나타났다 사라집니다. 위치를 기억하세요!</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">2️⃣</span>
                <span><span className="font-bold text-accent">Phase 2 (5초)</span> - 닌자들이 숨으면, 화면 하단의 타겟 닌자를 5초 안에 클릭!</span>
              </li>
              <li className="flex gap-2">
                <span className="text-success font-bold">✓</span>
                <span>정답을 맞추면 <span className="font-bold text-accent">다음 레벨</span>로 진행</span>
              </li>
              <li className="flex gap-2">
                <span className="text-error font-bold">✗</span>
                <span>오답 클릭, 빈 공간 클릭, 시간 초과 시 <span className="font-bold text-error">즉시 게임 종료</span></span>
              </li>
              <li className="flex gap-2">
                <span className="text-warning font-bold">!</span>
                <span>레벨이 올라갈수록 <span className="font-bold text-warning">닌자의 속도가 빨라집니다</span></span>
              </li>
            </ul>
          </div>
          
          {/* 시작 버튼 */}
          <div className="pt-4">
            <Button
              onClick={onClose}
              variant="accent"
              size="lg"
              className="w-full"
            >
              게임 시작하기! 🚀
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
