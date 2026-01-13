# 🐱 Nekobi (네코비) - Tant-R Edition 🥷

> **Neko (고양이) + Shinobi (닌자) = Nekobi**  
> 클래식 아케이드 게임 Tant-R(탄트알)에서 영감을 받은 고양이 닌자 찾기 게임

![Version](https://img.shields.io/badge/version-1.2.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

---

## 🎮 게임 소개

3x3 나무 그리드에서 무작위로 나타나는 고양이 닌자 중, 지정된 타겟을 빠르게 찾아내는 순발력 기반 액션 퍼즐 게임입니다.

### 🎯 게임 특징

- **⏱️ 2단계 타임 시스템**: Phase 1(기억) + Phase 2(찾기) 각 5초
- **🐱 두 닌자 시스템**: 항상 정확히 빨강 1개 + 파랑 1개
- **💥 즉시 게임오버**: 오답 클릭 시 즉시 종료 (긴장감 UP!)
- **📈 레벨 시스템**: 스테이지가 올라갈수록 닌자 속도 증가
- **🏆 최고 기록**: LocalStorage로 최고 점수 저장
- **🎨 와일드한 비주얼**: 불타는 듯한 배경과 역동적인 애니메이션

---

## 🛠️ 기술 스택

### Core
- **Next.js 16.x** - App Router
- **React 19.x** - 최신 버전
- **TypeScript 5.x** - Strict Mode

### Styling & Animation
- **Tailwind CSS 4.x** - 유틸리티 우선 스타일링
- **Framer Motion** - 부드러운 애니메이션 (닌자 출현, UI 전환)
- **tw-animate-css** - 커스텀 CSS 애니메이션

### State Management
- **Zustand** - 가볍고 빠른 상태 관리

### UI Components
- **Lucide React** - 아이콘 라이브러리
- **Custom UI Components** - 재사용 가능한 컴포넌트 시스템

---

## 📦 설치 및 실행

### 1. 클론
\`\`\`bash
git clone <repository-url>
cd nekobi
\`\`\`

### 2. 패키지 설치
\`\`\`bash
npm install
\`\`\`

### 3. 개발 서버 실행
\`\`\`bash
npm run dev
\`\`\`

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 4. 프로덕션 빌드
\`\`\`bash
npm run build
npm start
\`\`\`

---

## 🎲 게임 플레이 방법

### 📋 게임 규칙

#### Phase 1: 기억하기 (5초)
- 🐱 **빨강 닌자 1개** + **파랑 닌자 1개**가 랜덤하게 나타났다 사라짐
- 📍 닌자들이 어디에 나타나는지 **기억**하세요!
- ⏰ 상단 타임 바로 남은 시간 확인

#### Phase 2: 찾기 (5초)
- 🙈 모든 닌자가 숨음
- 🎯 화면 하단의 **타겟 닌자** 확인
- 👆 기억한 위치를 클릭하여 타겟 닌자 찾기
- ⏰ 5초 안에 찾아야 함!

### ✅ 성공 조건
- ✓ 타겟 닌자를 정확히 클릭 → 다음 스테이지 + 점수 획득

### ❌ 실패 조건 (즉시 게임오버)
- ✗ 타겟이 아닌 닌자 클릭
- ✗ 닌자가 없는 곳 클릭
- ✗ 5초 시간 초과

### 타임 바 색상
- 🔵 **파란색** (100% ~ 50%): 안정
- 🟡 **노란색** (50% ~ 20%): 주의
- 🔴 **빨간색** (20% ~ 0%): 긴박 (깜빡임 효과)

### 점수 시스템
- 기본 점수: 100점
- 스테이지 보너스: 1.2배씩 증가
- 시간 보너스: 남은 시간 × 20점 × 스테이지

---

## 📂 프로젝트 구조

\`\`\`
nekobi/
├── app/                    # Next.js App Router 페이지
│   ├── page.tsx           # 시작 화면
│   └── game/
│       └── page.tsx       # 게임 화면
├── components/            # React 컴포넌트
│   ├── ui/               # 공통 UI 컴포넌트
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   └── game/             # 게임 전용 컴포넌트
│       ├── TimeBar.tsx          # 타임 게이지 바
│       ├── GameHeader.tsx       # 게임 헤더
│       ├── GameFooter.tsx       # 게임 푸터 (점수+타겟)
│       ├── GameBoard.tsx        # 3x3 게임 보드
│       ├── NinjaCell.tsx        # 닌자 셀
│       └── GameOverModal.tsx    # 게임 오버 모달
├── lib/                   # 유틸리티 및 로직
│   ├── stores/           # Zustand 스토어
│   │   └── game-store.ts
│   ├── game-logic/       # 게임 로직 (순수 함수)
│   │   ├── difficulty.ts # 난이도 계산
│   │   ├── score.ts      # 점수 계산
│   │   └── ninja.ts      # 닌자 생성 로직
│   └── utils.ts          # 공통 유틸리티
├── types/                 # TypeScript 타입 정의
│   └── game.ts
└── public/               # 정적 파일
\`\`\`

---

## 🎨 브랜드 컬러

### Primary Colors
- **Primary** (Deep Navy): `#2D2D3A` - 닌자의 밤
- **Secondary** (Purple): `#7C3AED` - 신비로운 마법
- **Accent** (Golden): `#F59E0B` - 고양이 눈빛

### Game Colors
- **Ninja Red** (아카): `#FF4B4B`
- **Ninja Blue** (아오): `#3D85C6`
- **Wood**: `#8B6F47`
- **Leaf**: `#4ADE80`

---

## 🧮 게임 로직

### 난이도 공식 (Tant-R 공식)
\`\`\`typescript
T = Max(400ms, 1500ms × 0.9^(L-1))
\`\`\`

- **L**: 현재 스테이지
- **T**: 닌자 노출 시간 (ms)
- **최소값**: 400ms

### 스테이지별 노출 시간
| Stage | 노출 시간 |
|-------|----------|
| 1     | 1500ms   |
| 5     | 984ms    |
| 10    | 523ms    |
| 15+   | 400ms    |

---

## 🎯 주요 특징

### 1️⃣ 정확히 두 닌자 (PRD 기준)
Phase 1에서 항상 **빨강 닌자 1개 + 파랑 닌자 1개**만 나타남

### 2️⃣ 즉시 게임오버
오답 클릭 시 즉시 게임 종료 (라이프 시스템 없음) → 긴장감 최대화

### 3️⃣ 2단계 게임플로우
- **Phase 1 (SHOWING)**: 5초간 닌자 출현 → 기억
- **Phase 2 (PLAYING)**: 5초간 찾기 → 클릭

### 4️⃣ 와일드한 비주얼
- 불타는 듯한 빨간 배경
- 큰 그림자와 빛 효과
- Framer Motion 역동적 애니메이션

---

## 📝 개발 규칙

### 코딩 스타일
- ✅ 모든 함수는 **화살표 함수**로 작성
- ✅ **한글 JSDoc 주석** 필수
- ✅ **TypeScript Strict Mode** 타입 정의
- ✅ 컴포넌트는 **PascalCase**, 파일은 **kebab-case**
- ✅ **'use client'** 지시어 적절히 사용

### 커밋 컨벤션
- `feat`: 새로운 기능
- `fix`: 버그 수정
- `style`: 스타일 변경
- `refactor`: 리팩토링
- `docs`: 문서 수정

---

## 🎉 버전 1.2.0 - PRD 기준 고퀄리티 구현

### ✨ 새로운 기능
- ✅ PRD 기준 게임 로직 구현
- ✅ 정확히 두 닌자 시스템 (빨강 1 + 파랑 1)
- ✅ 즉시 게임오버 (라이프 제거)
- ✅ 와일드한 비주얼 (불타는 배경)
- ✅ 대형 게임 보드 (최대 화면 활용)

### 🔧 개선 사항
- 🎯 Tant-R 스타일 타임 게이지 바
- 🎨 그라디언트 + 그림자 효과 강화
- ⚡ Framer Motion 애니메이션 최적화
- 🎮 GPU 가속 (`transform-gpu`)

---

## 🚀 향후 계획

- [ ] 사운드 효과 (닌자 출현음, 정답/오답음)
- [ ] 배경음악 (아케이드 스타일)
- [ ] 스테이지별 특수 효과
- [ ] 랭킹 시스템
- [ ] 모바일 터치 최적화

---

## 📄 라이선스

MIT License

---

## 🙏 감사의 말

이 프로젝트는 클래식 아케이드 게임 **Tant-R (탄트알)**에서 영감을 받았습니다.  
고전 게임의 긴장감과 재미를 현대적인 웹 기술로 재해석했습니다.

---

Made with 💜 for Nekobi Players  
🐱 **Neko** (고양이) + 🥷 **Shinobi** (닌자) = **Nekobi**
