# 모바일 청첩장 — 작업 현황 & 업그레이드 플랜

> 신랑 **배동연** ♥ 신부 **주수민** · 결혼식 2027년 5월 1일
> 배포: https://skipjack-orpin.vercel.app
> 최종 정리: 2026-12-28

---

## 1. 기술 스택

| 영역 | 사용 |
|------|------|
| 프레임워크 | Next.js 14.2 (App Router) + TypeScript |
| 스타일 | Tailwind CSS (CSS 변수 기반 테마 토큰) |
| 애니메이션 | GSAP(인트로), Framer Motion(섹션·갤러리) |
| 백엔드 | Supabase (방명록·RSVP·사진 업로드) — *연결 전* |
| 지도 | Kakao Maps SDK — *API 키 입력 시 활성* |
| 배포 | Vercel |
| 기타 | PWA manifest, JSZip(사진 일괄 다운로드) |

모든 개인정보는 `src/config.ts` 한 곳에서 관리.

---

## 2. 완료된 작업

### 인트로 (EnvelopeIntro)
- GSAP 타임라인 기반 봉투 연출: 닫힌 봉투 → 플랩 열림 → 편지지가 봉투에서 솟아올라 **그대로 이어서 확대**되어 중앙 안착 → 화살표
- 레이어 클리핑(뒷판/편지지/앞주머니/플랩)으로 "봉투 안에서 빠져나오는" 착시
- 종이 소리: 파일 없으면 Web Audio API로 합성음 fallback
- 시작 0.5초간 닫힌 봉투만 노출(편지지 숨김), 가로 정중앙 정렬
- 종료: 화살표 클릭 / 휠 / 스와이프 / 방향키 모두 지원, sessionStorage로 1회만 표시

### 디자인 시스템
- 공통 컴포넌트: `SectionHeader`, `SectionDivider`, `RevealWrapper`(스크롤 진입 fade)
- 4개 테마 실시간 전환(ThemePicker): 웜페이퍼 / 다크로맨틱 / **모던에디토리얼(기본)** / 보태니컬
- 종이 질감 noise overlay, 상단 스크롤 진행 바(ScrollProgress)

### 배경 꽃잎 (PetalBackground)
- 원형 → **벚꽃잎 SVG** + 핑크 그라데이션 6종, 팔랑거림(rotate + scaleX)
- 성능 최적화: drop-shadow 제거, GPU 레이어 승격, 리페인트 격리, 모바일 13개로 축소, `prefers-reduced-motion` 대응

### 섹션 (총 12개)
커버 · 인사말 · 갤러리 · 날짜(D-day + .ics) · 오시는 길(지도) · 교통안내 · RSVP(참석/미정/불참) · 방명록 · 추억 남기기(하객 사진 업로드) · 축의금(계좌 복사) · 연락처(전화·vCard) · 공유하기

### 갤러리
- 3열 그리드 → 풀스크린 뷰어(좌우 스와이프 이동 / 상하 스와이프 닫기 / 데스크톱 화살표 / 도트 인디케이터)

### 기타
- 하객 사진 업로드 + `/admin` 비밀번호 보호 열람·일괄 다운로드
- BGM 토글, PWA manifest, OG 태그

---

## 3. 업그레이드 플랜

### 🔴 높은 가치 (에셋 없이 즉시 가능)

| # | 항목 | 설명 |
|---|------|------|
| 1 | **카카오톡 공유** | 현재 Web Share/링크복사만. 카카오 SDK로 공유 시 **썸네일 카드(사진+이름+날짜)** 노출 — 한국 모청 핵심. 키 없으면 기존 공유로 fallback |
| 2 | **D-day 라이브 카운트다운** | 현재 "D-492" 숫자만 → **일:시:분:초** 실시간 카운트다운 |
| 3 | **월 달력 뷰** | 결혼식 날짜에 ♥ 표시된 달력 그리드 (한국 모청 단골 요소, 현재 없음) |

### 🟡 중간 가치

| # | 항목 | 설명 |
|---|------|------|
| 4 | **계좌 아코디언** | 신랑측/신부측 접고 펴기 |
| 5 | **커버 사진 Ken Burns** | 커버 배경이 천천히 확대되는 고급 효과 |
| 6 | **방명록 삭제 기능** | 비밀번호로 본인 메시지 삭제 |

### 🟢 나중에 (에셋·연동 필요)

| # | 항목 | 설명 |
|---|------|------|
| 7 | **실제 웨딩 사진 + OG 이미지** | 현재 placeholder SVG. 실제 사진 교체 + 카톡 공유 썸네일 연결 |
| 8 | **Supabase 연결** | 방명록·RSVP·사진 업로드 실제 작동 (현재 "준비 중" 안내) |
| 9 | **BGM 파일** | `public/bgm.mp3` 추가 시 음악 버튼 활성 |
| 10 | **커스텀 도메인** | Vercel 기본 URL → 개인 도메인 |

---

## 4. 배포 전 체크리스트 (오픈 직전)

- [ ] `src/config.ts` 실제 정보 입력 (이름·전화·혼주·식장·주소·좌표·계좌)
- [ ] 실제 웨딩 사진 업로드 (`public/images/`, `config.galleryImages`)
- [ ] OG 이미지(`public/og-image`)를 실제 대표 사진으로 교체
- [ ] Supabase 프로젝트 생성 + 환경변수(`NEXT_PUBLIC_SUPABASE_*`) 설정 + 스키마 적용
- [ ] Kakao JS 키(`NEXT_PUBLIC_KAKAO_API_KEY`) 설정 → 지도·카톡 공유 활성
- [ ] `NEXT_PUBLIC_ADMIN_PASSWORD` 설정 (사진 열람용)
- [ ] `NEXT_PUBLIC_BASE_URL` 를 실제 배포 URL로 설정
- [ ] (선택) BGM 파일, 커스텀 도메인

---

## 5. 환경변수 (`.env.example`)

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_KAKAO_API_KEY=your-kakao-api-key
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_ADMIN_PASSWORD=your_admin_password
```
