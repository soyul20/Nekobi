'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { GameHeader } from '@/components/game/GameHeader';
import { GameBoard } from '@/components/game/GameBoard';
import { GameFooter } from '@/components/game/GameFooter';
import { GameOverModal } from '@/components/game/GameOverModal';
import { useGameStore } from '@/lib/stores/game-store';
import { initializeCells, hideAllNinjas } from '@/lib/game-logic/ninja';
import { calculateScore, GAME_TIME_LIMIT } from '@/lib/game-logic/score';
import { INinjaCell, NinjaColor } from '@/types/game';

/**
 * 스테이지별 닌자 이동 속도 계산 (점진적 난이도 상승)
 * 스테이지가 높아질수록 지수적으로 빨라짐
 */
const getNinjaAnimationSpeed = (stage: number): number => {
  // 세밀한 난이도 조정
  if (stage <= 2) return 500;   // Stage 1-2: 매우 느림 (입문)
  if (stage <= 4) return 400;   // Stage 3-4: 느림
  if (stage <= 6) return 320;   // Stage 5-6: 보통
  if (stage <= 8) return 250;   // Stage 7-8: 빠름
  if (stage <= 10) return 200;  // Stage 9-10: 매우 빠름
  if (stage <= 12) return 160;  // Stage 11-12: 극한
  if (stage <= 15) return 130;  // Stage 13-15: 광속
  if (stage <= 20) return 100;  // Stage 16-20: 초광속
  return 80;                     // Stage 21+: 신의 영역
};

/**
 * 게임 페이지 - Tant-R Edition (PRD 기준 개선)
 * Phase 1 (SHOWING - 5초): 닌자 위치 기억 (타이머 없음)
 * Phase 2 (PLAYING - 5초): 닌자 찾기 (타이머 동작)
 */
export default function GamePage() {
  const router = useRouter();
  
  // Zustand 스토어
  const {
    stage,
    score,
    timeLeft,
    targetColor,
    status,
    highScore,
    startGame,
    nextStage,
    gameOver,
    resetGame,
    setTimeLeft,
    setStatus,
  } = useGameStore();

  const [cells, setCells] = useState<INinjaCell[]>(initializeCells());
  
  // useRef로 인터벌 관리 (React state보다 확실한 정리를 위해)
  const showingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Phase 1의 마지막 닌자 위치를 useRef로 저장
  const lastNinjaPositionsRef = useRef<{ red: number; blue: number } | null>(null);
  
  // 첫 마운트 여부를 추적 (Stage 1 안내 화면용)
  const isFirstMountRef = useRef<boolean>(true);
  
  // 컴포넌트 언마운트 시 모든 인터벌 정리
  useEffect(() => {
    return () => {
      if (showingIntervalRef.current) {
        clearInterval(showingIntervalRef.current);
        showingIntervalRef.current = null;
      }
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, []);

  /**
   * Phase 1: 닌자 위치 기억 단계 (5초, 타이머 없음)
   */
  const startShowingPhase = useCallback(() => {
    // 중요: Zustand store에서 최신 stage 값을 직접 읽음 (클로저 이슈 방지)
    const currentStage = useGameStore.getState().stage;
    
    // 기존 인터벌 완전히 클리어
    if (showingIntervalRef.current) {
      clearInterval(showingIntervalRef.current);
      showingIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    // 닌자 애니메이션 속도 (스테이지에 따라 조정)
    const animationSpeed = getNinjaAnimationSpeed(currentStage);

    // 닌자 애니메이션: 항상 정확히 2개 (빨강 1개 + 파랑 1개)
    const ninjaAnimation = () => {
      const availableIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      
      // 빨강 닌자 위치 랜덤 선택
      const redIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      availableIndices.splice(availableIndices.indexOf(redIndex), 1);
      
      // 파랑 닌자 위치 랜덤 선택 (빨강과 다른 위치)
      const blueIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      
      // 마지막 닌자 위치 저장 (Phase 2에서 사용) - useRef 사용!
      lastNinjaPositionsRef.current = { red: redIndex, blue: blueIndex };
      console.log('✅ Phase 1 닌자 위치 저장:', { 빨강: redIndex, 파랑: blueIndex });
      
      // 두 닌자 표시
      setCells(prev => prev.map((cell, idx) => {
        if (idx === redIndex) {
          return { ...cell, ninja: 'RED', isVisible: true };
        }
        if (idx === blueIndex) {
          return { ...cell, ninja: 'BLUE', isVisible: true };
        }
        return { ...cell, ninja: null, isVisible: false };
      }));
      
      // 애니메이션 속도의 70% 후 숨김 (최소 120ms, 최대 300ms)
      // 난이도는 유지하되 닌자를 충분히 볼 수 있도록 표시 시간 증가
      const hideDelay = Math.min(300, Math.max(120, Math.floor(animationSpeed * 0.7)));
      setTimeout(() => {
        setCells(prev => hideAllNinjas(prev));
      }, hideDelay);
    };

    // 첫 출현
    ninjaAnimation();

    // 반복 출현 (스테이지별 속도)
    showingIntervalRef.current = setInterval(ninjaAnimation, animationSpeed);

    // 5초 후 자동으로 PLAYING 단계로
    // 중요: interval을 먼저 클리어하고 전환
    setTimeout(() => {
      if (showingIntervalRef.current) {
        clearInterval(showingIntervalRef.current);
        showingIntervalRef.current = null;
      }
      // 잠시 대기 후 Phase 2 시작 (애니메이션 완전히 종료 보장)
      setTimeout(() => {
        startPlayingPhase();
      }, 300);
    }, 5000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Phase 2: 찾기 단계 시작 (5초, 타이머 동작)
   * 중요: Phase 1의 마지막 닌자 위치를 그대로 사용!
   */
  const startPlayingPhase = useCallback(() => {
    // 인터벌 완전히 클리어
    if (showingIntervalRef.current) {
      clearInterval(showingIntervalRef.current);
      showingIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    // Phase 1에서 저장된 마지막 닌자 위치 사용 (useRef로 접근)
    const lastPositions = lastNinjaPositionsRef.current;
    
    if (!lastPositions) {
      console.error('❌ Phase 1의 닌자 위치가 없습니다!');
      return;
    }

    const { red: redIndex, blue: blueIndex } = lastPositions;
    
    console.log('✅ Phase 2 시작 - 마지막 닌자 위치 사용:', { 
      빨강: redIndex, 
      파랑: blueIndex, 
      타겟색상: targetColor 
    });
    
    // 모든 셀 초기화 후 Phase 1의 마지막 위치에 닌자 배치 (isVisible: false)
    setCells(Array.from({ length: 9 }, (_, idx) => {
      if (idx === redIndex) {
        return { id: idx, ninja: 'RED', isVisible: false };
      }
      if (idx === blueIndex) {
        return { id: idx, ninja: 'BLUE', isVisible: false };
      }
      return { id: idx, ninja: null, isVisible: false };
    }));

    // 상태 변경
    setStatus('PLAYING');
    setTimeLeft(GAME_TIME_LIMIT);

    // 타이머 시작 (이제부터 타임바 동작)
    timerIntervalRef.current = setInterval(() => {
      const newTime = useGameStore.getState().timeLeft - 0.1;
      setTimeLeft(newTime);
      
      // 시간 초과 → 게임오버
      if (newTime <= 0) {
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
        gameOver();
      }
    }, 100);
  }, [targetColor, setStatus, setTimeLeft, gameOver]);

  /**
   * 셀 클릭 처리 (PLAYING 단계에서만)
   */
  const handleCellClick = useCallback((cellId: number) => {
    if (status !== 'PLAYING') return;

    const cell = cells.find(c => c.id === cellId);
    if (!cell || !cell.ninja) {
      // 닌자가 없는 곳 클릭 → 즉시 게임오버
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      gameOver();
      return;
    }

    // 클릭한 셀의 닌자 보여주기
    setCells(prev => prev.map(c => 
      c.id === cellId ? { ...c, isVisible: true } : c
    ));

    // 잠시 후 판정
    setTimeout(() => {
      // 정답 체크
      if (cell.ninja === targetColor) {
        // 정답!
        const points = calculateScore(stage, timeLeft);
        
        // 모든 인터벌 완전히 클리어
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
        if (showingIntervalRef.current) {
          clearInterval(showingIntervalRef.current);
          showingIntervalRef.current = null;
        }
        
        // 다음 스테이지
        nextStage(points);
        
        // 잠시 후 재시작
        setTimeout(() => {
          setCells(initializeCells());
          startShowingPhase();
        }, 800);
      } else {
        // 오답 → 즉시 게임오버 (PRD 기준)
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
        if (showingIntervalRef.current) {
          clearInterval(showingIntervalRef.current);
          showingIntervalRef.current = null;
        }
        gameOver();
      }
    }, 500);
  }, [cells, status, targetColor, stage, timeLeft, nextStage, gameOver, startShowingPhase]);

  /**
   * 게임 시작
   */
  const handleStartGame = useCallback(() => {
    startGame();
    setCells(initializeCells());
    setTimeout(() => {
      startShowingPhase();
    }, 100);
  }, [startGame, startShowingPhase]);

  /**
   * 게임 재시작
   */
  const handleRestart = useCallback(() => {
    if (showingIntervalRef.current) {
      clearInterval(showingIntervalRef.current);
      showingIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    resetGame();
    setCells(initializeCells());
    setTimeout(() => {
      handleStartGame();
    }, 100);
  }, [resetGame, handleStartGame]);

  /**
   * 홈으로 이동
   */
  const handleGoHome = useCallback(() => {
    if (showingIntervalRef.current) {
      clearInterval(showingIntervalRef.current);
      showingIntervalRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    router.push('/');
  }, [router]);

  /**
   * 컴포넌트 마운트 시 게임 시작 (첫 마운트에서만 3초 대기)
   */
  useEffect(() => {
    // 첫 마운트일 때만 3초 대기, 이후에는 즉시 시작
    const delay = isFirstMountRef.current ? 3000 : 0;
    
    const startTimer = setTimeout(() => {
      handleStartGame();
      isFirstMountRef.current = false; // 첫 마운트 완료
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (showingIntervalRef.current) {
        clearInterval(showingIntervalRef.current);
        showingIntervalRef.current = null;
      }
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [handleStartGame]);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-800 to-black flex flex-col">
      {/* 게임 헤더 - PLAYING 단계에서만 타임바 동작 */}
      {(status === 'SHOWING' || status === 'PLAYING') && (
        <GameHeader 
          stage={stage} 
          timeLeft={timeLeft}
          isPlaying={status === 'PLAYING'}
        />
      )}

      {/* 게임 보드 - 크고 와일드하게 */}
      <main className="flex-1 flex items-center justify-center p-2 md:p-4">
        <div className="w-full max-w-5xl">
          <GameBoard
            cells={cells}
            onCellClick={handleCellClick}
            disabled={status !== 'PLAYING'}
            animationSpeed={getNinjaAnimationSpeed(stage)}
          />
        </div>
      </main>

      {/* 게임 푸터 - 점수와 타겟 */}
      {(status === 'SHOWING' || status === 'PLAYING') && (
        <GameFooter score={score} targetColor={targetColor} />
      )}

      {/* Stage 1 시작 전 타겟 안내 */}
      {status === 'IDLE' && stage === 1 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-primary to-primary/90 text-white p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-accent max-w-md mx-4 animate-in fade-in zoom-in duration-500">
            <div className="text-center space-y-6">
              <div className="text-4xl md:text-5xl font-bold text-accent">🎯 게임 시작!</div>
              <div className="text-xl md:text-2xl font-semibold">
                찾아야 할 닌자:
              </div>
              <div className="flex items-center justify-center gap-4 p-6 bg-black/30 rounded-2xl border-2 border-accent/50">
                {targetColor === 'RED' ? (
                  <>
                    <div className="text-6xl">🔴</div>
                    <div className="text-3xl font-bold text-ninja-red">아카 (빨강)</div>
                  </>
                ) : (
                  <>
                    <div className="text-6xl">🔵</div>
                    <div className="text-3xl font-bold text-ninja-blue">아오 (파랑)</div>
                  </>
                )}
              </div>
              <div className="text-base md:text-lg text-white/80 space-y-2">
                <p>💡 5초간 닌자들의 위치를 기억하세요</p>
                <p>⏱️ 그 다음 5초 안에 찾으세요!</p>
              </div>
              <div className="text-sm text-accent/70 animate-pulse">
                잠시 후 자동으로 시작됩니다...
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 게임 오버 모달 */}
      {status === 'OVER' && (
        <GameOverModal
          score={score}
          stage={stage}
          highScore={highScore}
          isNewHighScore={score > highScore}
          onRestart={handleRestart}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
