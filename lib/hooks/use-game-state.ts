'use client';

import { useState, useCallback, useEffect } from 'react';
import { NinjaColor, INinjaCell } from '@/types/game';
import { getRandomTargetNinja, initializeCells, showNinjasAtIndices, hideAllNinjas, getRandomCellIndex } from '@/lib/game-logic/ninja';
import { calculateScore, getHighScore, saveHighScore, isFirstPlay as checkFirstPlay, markFirstPlayComplete } from '@/lib/game-logic/score';
import { calculateDifficulty } from '@/lib/game-logic/difficulty';

/**
 * 레거시 게임 상태 인터페이스 (use-game-state 훅용)
 */
interface LegacyGameState {
  level: number;
  score: number;
  highScore: number;
  targetNinja: NinjaColor;
  status: 'READY' | 'PLAYING' | 'GAMEOVER';
  isFirstPlay: boolean;
}

/**
 * 게임 상태 관리 커스텀 훅
 */
export const useGameState = () => {
  const [gameState, setGameState] = useState<LegacyGameState>({
    level: 1,
    score: 0,
    highScore: 0,
    targetNinja: 'RED',
    status: 'READY',
    isFirstPlay: true,
  });

  const [cells, setCells] = useState<INinjaCell[]>(initializeCells());

  /**
   * 게임 초기화
   */
  useEffect(() => {
    const highScore = getHighScore();
    const isFirst = checkFirstPlay();
    
    setGameState(prev => ({
      ...prev,
      highScore,
      isFirstPlay: isFirst,
    }));
  }, []);

  /**
   * 게임 시작
   */
  const startGame = useCallback(() => {
    const targetNinja = getRandomTargetNinja();
    
    setGameState({
      level: 1,
      score: 0,
      highScore: getHighScore(),
      targetNinja,
      status: 'PLAYING',
      isFirstPlay: false,
    });
    
    setCells(initializeCells());
    markFirstPlayComplete();
  }, []);

  /**
   * 닌자 표시
   */
  const showNinjas = useCallback(() => {
    const difficulty = calculateDifficulty(gameState.level);
    const indices: number[] = [];
    
    // 닌자 개수만큼 랜덤 위치 선택
    for (let i = 0; i < difficulty.ninjaCount; i++) {
      const index = getRandomCellIndex(indices);
      if (index !== -1) {
        indices.push(index);
      }
    }
    
    setCells(prev => showNinjasAtIndices(prev, indices, gameState.targetNinja));
  }, [gameState.level, gameState.targetNinja]);

  /**
   * 닌자 숨김
   */
  const hideNinjas = useCallback(() => {
    setCells(prev => hideAllNinjas(prev));
  }, []);

  /**
   * 셀 클릭 처리
   */
  const handleCellClick = useCallback((cellId: number, timeRemaining: number): boolean => {
    const cell = cells.find(c => c.id === cellId);
    
    if (!cell || !cell.isVisible || gameState.status !== 'PLAYING') {
      return false;
    }

    // 정답 체크
    if (cell.ninja === gameState.targetNinja) {
      const points = calculateScore(gameState.level, timeRemaining);
      
      setGameState(prev => ({
        ...prev,
        level: prev.level + 1,
        score: prev.score + points,
      }));
      
      return true;
    } else {
      // 오답 - 게임 오버
      gameOver();
      return false;
    }
  }, [cells, gameState.status, gameState.targetNinja, gameState.level]);

  /**
   * 게임 오버 처리
   */
  const gameOver = useCallback(() => {
    const finalScore = gameState.score;
    const currentHighScore = getHighScore();
    
    if (finalScore > currentHighScore) {
      saveHighScore(finalScore);
      setGameState(prev => ({ ...prev, highScore: finalScore }));
    }
    
    setGameState(prev => ({
      ...prev,
      status: 'GAMEOVER',
    }));
    
    setCells(hideAllNinjas(cells));
  }, [gameState.score, cells]);

  /**
   * 게임 리셋
   */
  const resetGame = useCallback(() => {
    setGameState(prev => ({
      level: 1,
      score: 0,
      highScore: getHighScore(),
      targetNinja: getRandomTargetNinja(),
      status: 'READY',
      isFirstPlay: false,
    }));
    
    setCells(initializeCells());
  }, []);

  return {
    gameState,
    cells,
    startGame,
    showNinjas,
    hideNinjas,
    handleCellClick,
    gameOver,
    resetGame,
  };
};
