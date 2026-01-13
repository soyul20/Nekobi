/**
 * Nekobi 게임 타입 정의 (Tant-R Edition - PRD 기준)
 */

/**
 * 닌자 컬러 타입 - 아카(빨강), 아오(파랑)
 */
export type NinjaColor = 'RED' | 'BLUE';

/**
 * 게임 상태 타입
 */
export type GameStatus = 'IDLE' | 'SHOWING' | 'PLAYING' | 'OVER';

/**
 * 타임 바 색상 타입
 */
export type TimeBarColor = 'BLUE' | 'YELLOW' | 'RED';

/**
 * 게임 상태 인터페이스 (PRD 기준)
 */
export interface GameState {
  stage: number;
  score: number;
  timeLeft: number; // 0.0 ~ 5.0 (초 단위)
  showingTimeLeft: number; // 닌자 보여주기 단계 남은 시간 (0.0 ~ 5.0)
  targetColor: NinjaColor;
  status: GameStatus;
  highScore: number;
}

/**
 * 닌자 셀 위치 인터페이스
 */
export interface INinjaCell {
  id: number;
  ninja: NinjaColor | null;
  isVisible: boolean;
}

/**
 * 게임 난이도 설정 인터페이스
 */
export interface IDifficultyConfig {
  visibilityDuration: number; // 닌자 노출 시간 (ms)
  hideDuration: number; // 닌자 숨김 시간 (ms)
  ninjaCount: number; // 닌자 개수
}

/**
 * 게임 결과 인터페이스
 */
export interface IGameResult {
  finalScore: number;
  stage: number;
  isNewHighScore: boolean;
}
