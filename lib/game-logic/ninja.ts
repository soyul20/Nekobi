import { NinjaColor, INinjaCell } from '@/types/game';

/**
 * 그리드 크기 상수
 */
export const GRID_SIZE = 9; // 3x3

/**
 * 랜덤 타겟 닌자 선택
 * @returns 랜덤으로 선택된 닌자 컬러
 */
export const getRandomTargetNinja = (): NinjaColor => {
  return Math.random() < 0.5 ? 'RED' : 'BLUE';
};

/**
 * 랜덤 닌자 컬러 선택 (타겟 포함)
 * @returns 랜덤으로 선택된 닌자 컬러
 */
export const getRandomNinjaColor = (): NinjaColor => {
  return Math.random() < 0.5 ? 'RED' : 'BLUE';
};

/**
 * 랜덤 셀 위치 선택
 * @param excludeIndices - 제외할 인덱스 배열
 * @returns 선택된 셀 인덱스
 */
export const getRandomCellIndex = (excludeIndices: number[] = []): number => {
  const availableIndices = Array.from({ length: GRID_SIZE }, (_, i) => i)
    .filter(i => !excludeIndices.includes(i));
  
  if (availableIndices.length === 0) return -1;
  
  const randomIndex = Math.floor(Math.random() * availableIndices.length);
  return availableIndices[randomIndex];
};

/**
 * 초기 셀 배열 생성
 * @returns 초기화된 닌자 셀 배열
 */
export const initializeCells = (): INinjaCell[] => {
  return Array.from({ length: GRID_SIZE }, (_, i) => ({
    id: i,
    ninja: null,
    isVisible: false,
  }));
};

/**
 * 지정된 위치에 닌자 표시
 * @param cells - 현재 셀 배열
 * @param indices - 닌자를 표시할 인덱스 배열
 * @param targetNinja - 타겟 닌자 컬러
 * @returns 업데이트된 셀 배열
 */
export const showNinjasAtIndices = (
  cells: INinjaCell[],
  indices: number[],
  targetNinja: NinjaColor
): INinjaCell[] => {
  return cells.map((cell, index) => {
    if (indices.includes(index)) {
      // 타겟 닌자와 다른 닌자를 랜덤하게 배치
      const ninjaColor = Math.random() < 0.5 ? targetNinja : (targetNinja === 'RED' ? 'BLUE' : 'RED');
      return {
        ...cell,
        ninja: ninjaColor,
        isVisible: true,
      };
    }
    return cell;
  });
};

/**
 * 모든 닌자 숨김
 * @param cells - 현재 셀 배열
 * @returns 업데이트된 셀 배열
 */
export const hideAllNinjas = (cells: INinjaCell[]): INinjaCell[] => {
  return cells.map(cell => ({
    ...cell,
    ninja: null,
    isVisible: false,
  }));
};
