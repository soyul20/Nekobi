import { IDifficultyConfig } from '@/types/game';

/**
 * 최소 노출 시간 (ms) - Tant-R 공식
 */
export const MIN_VISIBILITY_DURATION = 400;

/**
 * 기본 노출 시간 (ms)
 */
export const BASE_VISIBILITY_DURATION = 1500;

/**
 * 난이도 감소율
 */
export const DIFFICULTY_RATE = 0.9;

/**
 * 기본 숨김 시간 (ms)
 */
export const BASE_HIDE_DURATION = 500;

/**
 * 레벨에 따른 난이도 설정 계산 (Tant-R 공식)
 * 공식: T = Max(400ms, 1500ms × 0.9^(L-1))
 * @param stage - 현재 스테이지
 * @returns 난이도 설정 객체
 */
export const calculateDifficulty = (stage: number): IDifficultyConfig => {
  // Tant-R 공식 적용
  const calculatedDuration = BASE_VISIBILITY_DURATION * Math.pow(DIFFICULTY_RATE, stage - 1);
  const visibilityDuration = Math.max(MIN_VISIBILITY_DURATION, calculatedDuration);

  // 숨김 시간도 단계별로 감소
  const hideDuration = Math.max(
    200,
    BASE_HIDE_DURATION * Math.pow(DIFFICULTY_RATE, stage - 1)
  );

  return {
    visibilityDuration: Math.round(visibilityDuration),
    hideDuration: Math.round(hideDuration),
    ninjaCount: 2, // 항상 2개의 닌자 (빨강, 파랑)
  };
};

/**
 * 스테이지별 예상 노출 시간 계산
 * @param stage - 스테이지 번호
 * @returns 노출 시간 (초)
 */
export const getStageVisibilityTime = (stage: number): number => {
  const config = calculateDifficulty(stage);
  return config.visibilityDuration / 1000;
};
