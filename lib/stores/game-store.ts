/**
 * Zustand 게임 상태 관리 스토어 (PRD 기준)
 */
import { create } from 'zustand';
import { GameState, NinjaColor } from '@/types/game';

/**
 * 게임 스토어 액션 인터페이스
 */
interface GameActions {
  startGame: () => void;
  nextStage: (points: number) => void;
  gameOver: () => void;
  resetGame: () => void;
  setTimeLeft: (time: number) => void;
  setShowingTimeLeft: (time: number) => void;
  setStatus: (status: GameState['status']) => void;
  setTargetColor: (color: NinjaColor) => void;
  updateHighScore: (score: number) => void;
}

/**
 * 게임 스토어 타입
 */
type GameStore = GameState & GameActions;

/**
 * 초기 게임 상태
 */
const INITIAL_STATE: GameState = {
  stage: 1,
  score: 0,
  timeLeft: 5.0,
  showingTimeLeft: 5.0,
  targetColor: 'RED',
  status: 'IDLE',
  highScore: 0,
};

/**
 * 최고 점수 로드
 */
const loadHighScore = (): number => {
  if (typeof window === 'undefined') return 0;
  const saved = localStorage.getItem('nekobi-high-score');
  return saved ? parseInt(saved, 10) : 0;
};

/**
 * 최고 점수 저장
 */
const saveHighScore = (score: number): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('nekobi-high-score', score.toString());
};

/**
 * 게임 스토어
 */
export const useGameStore = create<GameStore>((set, get) => ({
  ...INITIAL_STATE,
  highScore: loadHighScore(),

  /**
   * 게임 시작
   */
  startGame: () => {
    const randomTarget: NinjaColor = Math.random() < 0.5 ? 'RED' : 'BLUE';
    set({
      stage: 1,
      score: 0,
      timeLeft: 5.0,
      showingTimeLeft: 5.0,
      targetColor: randomTarget,
      status: 'SHOWING', // 먼저 닌자들을 보여주는 단계
    });
  },

  /**
   * 다음 스테이지로 진행 (타겟 색상은 게임 시작 시 결정된 것을 유지)
   */
  nextStage: (points: number) => {
    const state = get();
    set({
      stage: state.stage + 1,
      score: state.score + points,
      timeLeft: 5.0,
      showingTimeLeft: 5.0,
      // targetColor는 변경하지 않음 (게임 시작 시 결정된 것을 유지)
      status: 'SHOWING', // 다음 스테이지도 보여주기부터 시작
    });
  },

  /**
   * 게임 오버 (라이프 시스템 없음 - PRD 기준)
   */
  gameOver: () => {
    const state = get();
    if (state.score > state.highScore) {
      saveHighScore(state.score);
      set({ highScore: state.score });
    }
    set({
      status: 'OVER',
    });
  },

  /**
   * 게임 리셋
   */
  resetGame: () => {
    set({
      ...INITIAL_STATE,
      highScore: get().highScore,
    });
  },

  /**
   * 남은 시간 설정
   */
  setTimeLeft: (time: number) => {
    set({ timeLeft: Math.max(0, time) });
  },

  /**
   * 보여주기 단계 남은 시간 설정
   */
  setShowingTimeLeft: (time: number) => {
    set({ showingTimeLeft: Math.max(0, time) });
  },

  /**
   * 게임 상태 설정
   */
  setStatus: (status: GameState['status']) => {
    set({ status });
  },

  /**
   * 타겟 컬러 설정
   */
  setTargetColor: (color: NinjaColor) => {
    set({ targetColor: color });
  },

  /**
   * 최고 점수 업데이트
   */
  updateHighScore: (score: number) => {
    const state = get();
    if (score > state.highScore) {
      saveHighScore(score);
      set({ highScore: score });
    }
  },
}));
