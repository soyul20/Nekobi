# 🐾 Product Requirement Document: Nekobi (Tant-R Edition)

**Version:** 1.2.0  
**Project Name:** Nekobi (네코비)  
**Inspiration:** Tant-R (Ninja Seek Stage)  
**Status:** Development Ready

---

## 1. 프로젝트 개요 (Project Overview)

- **개요**: 3x3 나무 그리드에서 무작위로 나타나는 고양이 닌자 중, 지정된 타겟을 빠르게 찾아내는 순발력 기반 액션 퍼즐 게임.
- **핵심 컨셉**: 고전 아케이드 게임 '탄트알'의 직관적인 UI와 긴박한 게임 시스템을 현대적인 웹 환경으로 재해석.

---

## 2. 주요 게임 로직 (Core Mechanics)

### 2.1 타임 시스템 (Tant-R Style Timer)

- **상단 게이지**: 화면 상단에 게이지바 또는 타임 바로 배치.
- **동적 변화**: 스테이지 시작 시 게이지가 줄어들며, 남은 시간에 따라 색상이 변경됨.
  - **100% ~ 50%**: Blue (안정)
  - **50% ~ 20%**: Yellow (주의)
  - **20% ~ 0%**: Red (긴박) + 애니메이션 깜빡임 효과.
- **초기화**: 타겟을 맞추면 즉시 다음 스테이지로 넘어가며 타임 바가 재충전됨.

### 2.2 판정 시스템

- **게임 성공 조건**:
  - 5초안에 찾아야 할 닌자를 찾으면 스코어 점수가 올라가고 다음 레벨로 진행
- **게임 종료 조건**:
  - 타겟이 아닌 닌자 클릭 시 종료
  - 시간 제한 종료 시 하트 종료
- **종료 조건**: 감정 조건이면 게임 오버 및 결과 화면 노출.

### 2.3 닌자 스폰 엔진

- **동작-1**: 게임 진행 시 5초동안 닌자들이 마구잡이로 나타났다/ 사라졌다 하면 반드시 두 닌자들만 보이도록 해야함
- **동작-2**: 동작-1이 끝나면 닌자들은 모두 없어지고 최종적으로 사라진 닌자를 찾으면 된다.(5초안에)
- **난이도 가속**: 스테이지 레벨($L$)이 올라갈수록 닌자가 노출되는 대기 시간($T$)이 단축됨.
  - 공식: $T = Max(400ms, 1500ms \times 0.9^{L-1})$

---

## 3. 화면 구성 및 UI (UI/UX)

### 3.1 레이아웃 구조

- **Top Section (Header)**: 현재 STAGE 레벨과 **수평 타임 게이지 바**.
- **Main Section (Field)**: 3x3 격자 형태의 나무 배경과 화면을 와일드하게 하고 각 나무는 닌자가 등장하는 독립적인 컨테이너.
- **Bottom Section (Status)**:
  - **중앙**: 실시간 누적 스코어.
  - **우측**: **Target Indicator** (찾아야 할 닌자 색상 상시 표시).

### 3.2 캐릭터 컬러 가이드

- **아카 (Aka)**: `#FF4B4B` (비비드 레드) - 날카로운 눈매의 레드 닌자.
- **아오 (Ao)**: `#3D85C6` (오션 블루) - 동그란 눈매의 블루 닌자.

---

## 4. 기술 스택 (Technical Stack)

- **Framework**: Next.js 16.x (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **Animation**:
  - `framer-motion` (타임 바 게이지 및 닌자 움직임 구현)
  - `tw-animate-css` (UI 전환 및 강조 효과)
- **State Management**: Zustand (점수, 라이프, 게임 상태 관리)

---

## 5. 데이터 구조 (Data Structure)

```typescript
type NinjaColor = 'RED' | 'BLUE';
type GameStatus = 'IDLE' | 'STARTING' | 'PLAYING' | 'OVER';

interface GameState {
  stage: number;
  score: number;
  timeLeft: number; // 0.0 ~ 5.0 (초 단위)
  targetColor: NinjaColor;
  status: GameStatus;
  highScore: number;
}
```
