/**
 * 기본 점수 상수
 */
export const BASE_SCORE = 100;

/**
 * 스테이지별 보너스 점수 배수
 */
export const STAGE_BONUS_MULTIPLIER = 1.2;

/**
 * 시간 보너스 비율 (남은 시간 1초당)
 */
export const TIME_BONUS_PER_SECOND = 20;

/**
 * 게임 제한 시간 (초)
 */
export const GAME_TIME_LIMIT = 5.0;

/**
 * 스테이지와 남은 시간에 따른 점수 계산
 * @param stage - 현재 스테이지
 * @param timeRemaining - 남은 시간 (초)
 * @returns 계산된 점수
 */
export const calculateScore = (stage: number, timeRemaining: number): number => {
  const baseScore = BASE_SCORE * Math.pow(STAGE_BONUS_MULTIPLIER, stage - 1);
  const timeBonus = Math.max(0, timeRemaining) * TIME_BONUS_PER_SECOND * stage;
  
  return Math.round(baseScore + timeBonus);
};

/**
 * 타임 바 색상 결정
 * @param timePercent - 남은 시간 퍼센트 (0-100)
 * @returns 타임 바 색상
 */
export const getTimeBarColor = (timePercent: number): 'BLUE' | 'YELLOW' | 'RED' => {
  if (timePercent > 50) return 'BLUE';
  if (timePercent > 20) return 'YELLOW';
  return 'RED';
};

/**
 * LocalStorage 키 상수
 */
const HIGH_SCORE_KEY = 'nekobi-high-score';
const FIRST_PLAY_KEY = 'nekobi-first-play';

/**
 * 최고 점수 가져오기
 * @returns 저장된 최고 점수 (없으면 0)
 */
export const getHighScore = (): number => {
  if (typeof window === 'undefined') return 0;
  const stored = localStorage.getItem(HIGH_SCORE_KEY);
  return stored ? parseInt(stored, 10) : 0;
};

/**
 * 최고 점수 저장
 * @param score - 저장할 점수
 */
export const saveHighScore = (score: number): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(HIGH_SCORE_KEY, score.toString());
};

/**
 * 첫 플레이 여부 확인
 * @returns 첫 플레이면 true
 */
export const isFirstPlay = (): boolean => {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem(FIRST_PLAY_KEY) === null;
};

/**
 * 첫 플레이 완료 표시
 */
export const markFirstPlayComplete = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FIRST_PLAY_KEY, 'completed');
};
