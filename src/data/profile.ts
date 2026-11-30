// 이력·소개 단일 소스 — 사이트(/about, 홈)와 PDF 덱(/portfolio-deck)이 함께 쓴다.
// 문구 기준: 포트폴리오 PDF(2026.11, Figma 수정본)

/** 첫 경력 시작월. 연차 표기는 이 값으로 자동 계산된다 */
export const CAREER_START = { year: 2020, month: 12 };

/** "5년 11개월차" 형식 (PDF 표기). now를 넘기면 그 시점 기준 */
export function careerLabel(now: Date = new Date()) {
  const months = (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m === 0 ? `${y}년차` : `${y}년 ${m}개월차`;
}

export const career = [
  { period: "에듀테크 상장 기업 (2025.11 - 현재)", org: "유비온", team: "평생교육사업팀 | Product Designer" },
  { period: "프리랜서 (2025.08 - 2025.10)", org: "웹 구축(디자인, 퍼블리싱, 호스팅) 작업 2건", team: "Designer" },
  { period: "양자 기술 ODM기업 (2023.01 - 2025.08)", org: "에스디티 주식회사", team: "디자인팀 | UX/UI Designer" },
  { period: "웹에이전시 (2020.12 - 2022.12)", org: "카레나인터랙티브", team: "디자인개발팀 | Web Publisher & Web Designer" },
];

export const skills = ["Figma", "UI Design", "UX Research", "Adobe", "Design System", "Prototyping", "HTML/CSS", "React", "Git"];

export const domain = "B2B SaaS · B2B2C Service · Web Service";

export const headline = ["복잡함을 단순함으로.", "구조를 디자인합니다."];

export const intro = [
  "산업용 IoT 대시보드부터 글로벌 에듀테크 서비스까지.",
  "복잡한 정보를 사용자가 이해하는 순서로 재구성해 이해하기 쉽게 만드는 것에 집중해 왔습니다.",
  "디자인 시스템으로 같은 기준을 공유하는 환경을 만들어, 만든 화면이 개발과 운영에서도",
  "그대로 쓰이도록 시스템까지 함께 만듭니다.",
];
