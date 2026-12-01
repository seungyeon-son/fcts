# 포트폴리오 PDF ↔ 사이트 동기화

_최종 업데이트: 2026-11-30_

포트폴리오 PDF와 사이트(seungyeondesign.vercel.app)를 **같은 데이터**로 최신 상태로 유지하기 위한 규칙이다.

## 1. 단일 소스

| 내용 | 파일 | 쓰는 곳 |
|---|---|---|
| 이력·연차·스킬·소개 문구 | `src/data/profile.ts` | `/about`, 홈 소개, 덱 About 슬라이드 |
| 작업(케이스 스터디·요약) | `src/data/projects.ts` | `/works`, `/works/[slug]`, 덱 |
| 덱 구성(대표작·요약 순서) | `src/app/portfolio-deck/page.tsx`의 `DEEP`, `OTHER` | 덱 |

- 연차는 `CAREER_START`(2020.12)로 자동 계산된다 (`careerLabel()` → "5년 11개월차").
- Other Works 요약 슬라이드는 `summary`, `summaryDecisions`, `summaryImage`, `keywords` 필드를 쓴다. 없으면 상세 데이터에서 가져온다.

## 2. PDF 만들기

1. `npm run dev` → `http://localhost:3000/portfolio-deck` (개발 서버 전용, production은 404)
2. Figma로 캡처 → PDF 내보내기. 용량이 크면 `?from=1&to=20`, 특정 장만 `?only=7,23`.
3. Figma에서 문구를 고쳤다면 **같은 수정을 `projects.ts`/`profile.ts`에도 반영**한다. 안 그러면 다음 내보내기에서 되돌아간다.
   (2026-11-30: 11/18 Figma 수정본 PDF를 기준으로 저장소를 다시 맞춤)

## 3. 노션 「포트폴리오 케이스 로그」 → Figma 초안 대지 → 사이트·PDF

노션 DB는 매주 금요일 그 주 작업 중 케이스가 될 만한 것을 `초안`으로 쌓는다.
예약 작업(매주 금요일 13:30 KST)이 두 단계로 처리한다.

**① Figma 초안 대지 (상태와 관계없이 새 행 전부)**
- 파일: [평생교육사업팀 디자인](https://www.figma.com/design/9wS2TF5JYK2y5XdbwlDAUB/?node-id=7878-56819) → 페이지 `Page 35`(포트폴리오 덱 37장)
- 덱 아래 `NOTION DRAFTS` 줄(y=4400)에 Other Works 한 장 양식으로 대지를 추가한다. 오른쪽 이미지는 자리만 두고, 대지 아래에 노션 `확인 필요`를 빨간 메모로 단다.
- 대지 이름 `[노션 초안] {주차} {프로젝트} · {케이스}` 로 이미 추가했는지 판단한다 (같은 이름이 있으면 건너뜀).
- 스크립트: `docs/figma/add-notion-draft.js` (CASE·SLOT만 채워 use_figma로 실행). 완성된 덱 대지는 건드리지 않는다.
- 사용자가 Figma에서 다듬고 덱 줄로 옮기는 것이 PDF 반영이다.
- 분량이 많은 케이스는 사용자가 요청하면 서술형(SDT Design System 케이스 27~33 대지를 복제한 6장: 표지·Problem·Key Decision·Final UI 2장·Outcome)으로 만든다. 예: `NOTION DRAFTS · 서술형` 줄(y=5800)의 LXP 앱 디자인 시스템 초안.

**② 사이트 데이터 (아래 반영 조건을 만족한 행만)**

**반영 조건** — 아래를 모두 만족한 행만 옮긴다.
- `상태` = `포트폴리오 반영` (본인이 검토를 마친 것)
- `확인 필요`가 비어 있음 (수치·판단 근거를 본인이 확인함)

**필드 매핑**

| 노션 | `projects.ts` |
|---|---|
| 케이스명 / 프로젝트 | `subtitle`, 기존 프로젝트면 해당 항목에 추가 |
| 문제 상황 | `problemContext.coreChallengeDetail` |
| 판단과 근거 | `keyDecisions[]` (현황·목표·UX·설계), `evidence[]` |
| 내 역할 · 기여 정도 · 기여 근거 | `role`, `contribution` |
| 협업 내용 | `contribution.team` |
| 결과 | `outcome[]` — 측정값은 `measured`, 진행 중·출시 전은 `plan`/`qualitative` |
| 개선사항 | `reflection[]` (해결하지 못한 것 · 다음 ITERATION) |
| 단계 | `approach[]` |

## 4. 문체·양식 (PDF 기준)

- `~했습니다` 체. 짧은 문장, 숫자는 출처가 있는 것만.
- 측정하지 않은 수치는 결과처럼 쓰지 않는다 (`metrics.kind: "goal"`, `outcome.kind: "plan"`).
- 기여 범위를 분명히: 다른 사람이 한 일(개발사 조율 등)은 내 성과로 쓰지 않는다.
- 섹션 순서: 표지 → Problem(무엇이 문제였나) → My Approach(어떻게 풀었나) → Key Decision(현황·목표·UX·설계) → Final UI(AS-IS/TO-BE) → Outcome & Reflection.
- 대표작이 늘어나면 `DEEP`/`OTHER` 구성과 목차 문구("N개의 작업")가 자동으로 따라간다.
