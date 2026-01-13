'use client';

import { useState, useEffect, useCallback } from 'react';

/**
 * 타이머 커스텀 훅
 * @param initialTime - 초기 시간 (초)
 * @param onTimeUp - 시간 종료 시 콜백 함수
 * @returns 타이머 상태와 제어 함수들
 */
export const useTimer = (initialTime: number, onTimeUp?: () => void) => {
  const [timeRemaining, setTimeRemaining] = useState<number>(initialTime);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  /**
   * 타이머 시작
   */
  const start = useCallback(() => {
    setIsRunning(true);
    setTimeRemaining(initialTime);
  }, [initialTime]);

  /**
   * 타이머 정지
   */
  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  /**
   * 타이머 리셋
   */
  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeRemaining(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (!isRunning) return;

    if (timeRemaining <= 0) {
      setIsRunning(false);
      onTimeUp?.();
      return;
    }

    const intervalId = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0.1) {
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(intervalId);
  }, [isRunning, timeRemaining, onTimeUp]);

  return {
    timeRemaining: Math.max(0, timeRemaining),
    isRunning,
    start,
    stop,
    reset,
  };
};
