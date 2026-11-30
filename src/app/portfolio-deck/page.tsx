"use client";

/**
 * PDF 포트폴리오 덱 (1920×1080 슬라이드)
 * - 콘텐츠는 projects.ts 단일 소스에서 가져온다 (사이트와 문구 불일치 방지)
 * - 대표작 6개는 케이스 스터디(표지·문제·접근·핵심 결정·하이라이트·회고), 나머지 4개는 1장 요약
 * - 개발 서버 전용 (layout.tsx에서 production 404)
 */

import React from "react";
import { useSearchParams } from "next/navigation";
import styled, { createGlobalStyle } from "styled-components";
import { projects, type Project } from "@/data/projects";
import { career, careerLabel, domain, headline, intro, skills } from "@/data/profile";

/* ════════════════ tokens ════════════════ */
const C = {
  ink: "#222222",
  body: "#4A4A47",
  muted: "#8A8A86",
  line: "#DEDEDA",
  paper: "#FFFFFF",
  gray: "#F3F3F1",
  gray2: "#E9E9E6",
  dark: "#3E3E3E",
  accent: "#E8381E",
};
const W = 1920;
const H = 1080;
const PX = 120; // 좌우 여백

// 대표작 4개는 케이스 스터디, 나머지는 1장 요약
const DEEP = ["lxp-mobile-login", "global-credit-bank", "dts-temperature-monitoring", "b2b-design-system"];
// PDF(2026.11) 기준 7개 작업. 사이트 /works에는 나머지 프로젝트도 계속 노출된다
const OTHER = ["cx-ai-chatbot", "lxp-smart-attendance", "mlops-b2b-dashboard"];

const bySlug = (s: string) => projects.find((p) => p.slug === s) as Project;
const deep = DEEP.map(bySlug);
const other = OTHER.map(bySlug);
const num = (n: number) => String(n).padStart(2, "0");
const clean = (s: string) => s.replace(/\s+/g, "");
// ?guide=1 - 아직 안 채운 기여·근거·결과 칸을 점선 자리표시로 보여준다 (기본은 숨김)
const GuideCtx = React.createContext(false);

/* ════════════════ frame ════════════════ */
// 사이트 GNB·푸터·Next 개발 배지는 덱에서 숨긴다
const HideSiteChrome = createGlobalStyle`
  body > * > header, header:not(#deck header), footer, nextjs-portal { display: none !important; }
  main { padding: 0 !important; margin: 0 !important; }
  body { background: #cfcfcb !important; }
`;
const Card = styled.div`
  background: ${C.gray};
  border-radius: 8px;
  padding: 40px 40px 36px;
  display: flex;
  flex-direction: column;
`;
const Deck = styled.div`
  width: ${W}px;
  margin: 0 auto;
  background: #cfcfcb;
  font-family: "Pretendard Variable", Pretendard, -apple-system, sans-serif;
  color: ${C.ink};
  -webkit-font-smoothing: antialiased;
  word-break: keep-all;
`;
const SlideBox = styled.section<{ $bg: string; $dark?: boolean }>`
  position: relative;
  width: ${W}px;
  height: ${H}px;
  overflow: hidden;
  background: ${({ $bg }) => $bg};
  color: ${({ $dark }) => ($dark ? "#F3F3F1" : C.ink)};
  & + & {
    margin-top: 0;
  }
`;
const Chrome = styled.div<{ $dark?: boolean }>`
  position: absolute;
  left: ${PX}px;
  right: ${PX}px;
  top: 44px;
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  letter-spacing: 0.04em;
  color: ${({ $dark }) => ($dark ? "rgba(255,255,255,0.55)" : C.muted)};
  b {
    font-weight: 600;
    color: ${({ $dark }) => ($dark ? "#fff" : C.ink)};
  }
`;
const PageNo = styled.div<{ $dark?: boolean }>`
  position: absolute;
  right: ${PX}px;
  bottom: 40px;
  font-size: 15px;
  letter-spacing: 0.06em;
  color: ${({ $dark }) => ($dark ? "rgba(255,255,255,0.55)" : C.muted)};
  font-variant-numeric: tabular-nums;
`;
const Body = styled.div`
  position: absolute;
  left: ${PX}px;
  right: ${PX}px;
  top: 120px;
  bottom: 96px;
  display: flex;
  flex-direction: column;
`;

/* ════════════════ type ════════════════ */
const Eyebrow = styled.div<{ $c?: string }>`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ $c }) => $c ?? C.accent};
  margin-bottom: 20px;
`;
const H1 = styled.h1`
  font-size: 64px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.03em;
  white-space: pre-line;
`;
const H2 = styled.h2`
  font-size: 44px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.025em;
  white-space: pre-line;
`;
const H3 = styled.h3`
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.02em;
`;
const P = styled.p<{ $size?: number }>`
  font-size: ${({ $size }) => $size ?? 19}px;
  line-height: 1.72;
  color: ${C.body};
  letter-spacing: -0.01em;
  white-space: pre-line;
`;
const Label = styled.div`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: ${C.muted};
  text-transform: uppercase;
  margin-bottom: 10px;
`;
const Rule = styled.div`
  height: 1px;
  background: ${C.line};
`;
const Chip = styled.span`
  display: inline-block;
  font-size: 15px;
  padding: 7px 14px;
  border: 1px solid ${C.line};
  border-radius: 999px;
  color: ${C.body};
  background: #fff;
`;
const Img = styled.div<{ $bg?: string }>`
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 6px;
  overflow: hidden;
  background: ${({ $bg }) => $bg ?? C.gray};
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  &.cover img {
    object-fit: cover;
  }
`;
const Caption = styled.div`
  margin-top: 14px;
  font-size: 15px;
  color: ${C.muted};
  line-height: 1.5;
`;

/* ════════════════ slide shell ════════════════ */
type SlideDef = { key: string; section: string; bg?: string; dark?: boolean; bare?: boolean; node: React.ReactNode };

function Slide({ s, i, total }: { s: SlideDef; i: number; total: number }) {
  return (
    <SlideBox $bg={s.bg ?? C.paper} $dark={s.dark} data-slide={i + 1}>
      {!s.bare && (
        <Chrome $dark={s.dark}>
          <span>
            <b>SEUNGYEON SON</b>&nbsp;&nbsp;Product Designer Portfolio
          </span>
          <span>{s.section}</span>
        </Chrome>
      )}
      {s.node}
      {!s.bare && (
        <PageNo $dark={s.dark}>
          {num(i + 1)} / {num(total)}
        </PageNo>
      )}
    </SlideBox>
  );
}

/* ════════════════ 1. cover ════════════════ */
const CoverWrap = styled.div`
  position: absolute;
  inset: 0;
  padding: 110px ${PX}px 100px;
  display: flex;
  flex-direction: column;
`;
const CoverTitle = styled.div`
  margin-top: 110px;
  font-size: 150px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
  color: ${C.ink};
`;
function Cover() {
  return (
    <CoverWrap>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, color: C.muted, letterSpacing: "0.04em" }}>
        <span>
          <b style={{ color: C.ink, letterSpacing: "0.1em" }}>PRODUCT DESIGNER PORTFOLIO</b>&nbsp;&nbsp;2026
        </span>
        <span>B2B SaaS / B2C Service / Web Service</span>
      </div>
      <CoverTitle>
        From Complex
        <br />
        to Simple
      </CoverTitle>
      <div style={{ marginTop: "auto", fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.6, color: C.ink }}>
        복잡함을 단순함으로.
        <br />
        질서를 세우는 디자이너 손승연입니다.
      </div>
    </CoverWrap>
  );
}

/* ════════════════ 2. profile ════════════════ */
const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 146px 1fr;
  padding: 28px 0;
  border-top: 1px solid ${C.line};
  font-size: 21px;
  line-height: 1.6;
  color: ${C.ink};
  & > span:first-child {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${C.muted};
    padding-top: 3px;
  }
`;
function Profile() {
  return (
    <Body style={{ flexDirection: "row", gap: 120 }}>
      <div style={{ flex: "0 0 860px", display: "flex", flexDirection: "column" }}>
        <Eyebrow>About</Eyebrow>
        <H1>
          {headline[0]}
          <br />
          {headline[1]}
        </H1>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, margin: "150px 0 28px" }}>
          <span style={{ fontSize: 34, fontWeight: 700 }}>손승연</span>
          <span style={{ fontSize: 20, color: C.muted, fontWeight: 600 }}>Product Designer</span>
        </div>
        <P $size={20}>{intro.join("\n")}</P>
      </div>
      <div style={{ flex: 1, paddingTop: 48 }}>
        <InfoRow>
          <span>DOMAIN</span>
          <span>{domain}</span>
        </InfoRow>
        <InfoRow>
          <span>CAREER</span>
          <span>
            {careerLabel()} Product Designer
            <div style={{ marginTop: 18, background: "#F8F8F7", borderRadius: 16, padding: "28px 40px", display: "flex", flexDirection: "column", gap: 22 }}>
              {career.map((c) => (
                <div key={c.period} style={{ fontSize: 16, lineHeight: 1.6 }}>
                  <div style={{ color: C.muted }}>{c.period}</div>
                  <div>
                    <b style={{ fontWeight: 700 }}>{c.org}</b>&nbsp;&nbsp;{c.team}
                  </div>
                </div>
              ))}
            </div>
          </span>
        </InfoRow>
        <InfoRow>
          <span>SKILLS</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </span>
        </InfoRow>
        <InfoRow style={{ borderBottom: `1px solid ${C.line}` }}>
          <span>CONTACT</span>
          <span>
            au1gust8@gmail.com
            <br />
            010-4523-0029
          </span>
        </InfoRow>
      </div>
    </Body>
  );
}

/* ════════════════ 3. how I work (About 가치 + 프로세스를 한 장으로) ════════════════ */
const values = [
  [
    "문제부터 다시 정의합니다",
    "목적과 성공 기준이 흐릿해 결정이 자주 뒤집히는 걸 겪은 뒤로, 맡은 과제도 바로 그리지 않습니다. 쌓인 데이터와 실제 사용 경로로 진짜 문제가 무엇인지 먼저 확인합니다.",
    "코스모스 LXP 모바일 앱 · UBION 글로벌 학점은행제",
  ],
  [
    "근거를 남기며 결정합니다",
    "데이터·요구사항·비즈니스 맥락으로 판단하고, 고려한 대안과 고른 이유를 기록해 둡니다. 리뷰에서 다시 설명할 수 있고, 팀원이 언제든 이어받을 수 있게 합니다.",
    "코스모스 LXP 스마트 가이드 · UBION 글로벌 학점은행제",
  ],
  [
    "코드까지 이어지게 만듭니다",
    "퍼블리싱과 React 컴포넌트를 직접 작성한 경험으로 개발 제약 안에서 설계합니다. 토큰과 컴포넌트를 코드와 맞춰, 핸드오프에서 새는 비용을 줄입니다.",
    "SDT Design System · SDT CLOUD",
  ],
];
const steps = ["Overview", "Research & Strategy", "Concept", "Design", "Deliverables", "Guide & QA"];
function Values() {
  return (
    <Body>
      <Eyebrow>How I Work</Eyebrow>
      <H2>이렇게 일합니다</H2>
      <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {values.map(([t, d, ref], i) => (
          <div key={t} style={{ background: "#F8F8F7", border: `1px solid ${C.gray2}`, borderRadius: 8, padding: "48px 44px", minHeight: 480, display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.accent, letterSpacing: "0.1em" }}>{num(i + 1)}</div>
            <H3 style={{ margin: "32px 0 24px", fontSize: 32 }}>{t}</H3>
            <P $size={21}>{d}</P>
            <div style={{ marginTop: "auto", paddingTop: 24, fontSize: 15, color: C.muted, borderTop: `1px solid ${C.line}` }}>
              관련 사례&nbsp;&nbsp;<span style={{ color: C.body }}>{ref}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", paddingTop: 32, borderTop: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 28 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.accent, letterSpacing: "0.1em" }}>PROCESS</span>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, fontSize: 19, fontWeight: 600 }}>
          {steps.map((n, i) => (
            <span key={n} style={{ display: "contents" }}>
              {i > 0 && <span style={{ color: C.muted, fontWeight: 400 }}>→</span>}
              <span>{n}</span>
            </span>
          ))}
        </div>
      </div>
    </Body>
  );
}

/* ════════════════ 5. contents ════════════════ */
const ListRow = styled.div`
  display: grid;
  grid-template-columns: 70px 1fr 260px 90px;
  align-items: baseline;
  padding: 20px 0;
  border-top: 1px solid ${C.line};
  font-size: 22px;
  & > span:first-child {
    font-size: 16px;
    font-weight: 700;
    color: ${C.accent};
  }
  & > span:nth-child(3),
  & > span:nth-child(4) {
    font-size: 16px;
    color: ${C.muted};
  }
  & > span:nth-child(4) {
    text-align: right;
  }
`;
function Contents({ pages }: { pages: Record<string, number> }) {
  return (
    <Body style={{ flexDirection: "row", gap: 120 }}>
      <div style={{ flex: "0 0 520px" }}>
        <Eyebrow>Contents</Eyebrow>
        <H2>
          복잡함을 단순하게 푼
          <br />
          {deep.length + other.length}개의 작업
        </H2>
        <P $size={19} style={{ marginTop: 24 }}>
          대표작 {deep.length}개는 문제 정의부터 핵심 결정, 최종 화면, 회고까지 케이스 스터디로 정리했고, 나머지 {other.length}개는 한 장으로
          요약했습니다.
        </P>
      </div>
      <div style={{ flex: 1 }}>
        <Label>Selected Works · Case Study</Label>
        {deep.map((p, i) => (
          <ListRow key={p.slug}>
            <span>{num(i + 1)}</span>
            <span style={{ fontWeight: 600 }}>{p.subtitle}</span>
            <span>{p.category}</span>
            <span>p.{num(pages[p.slug])}</span>
          </ListRow>
        ))}
        <div style={{ height: 40 }} />
        <Label>Other Works · Summary</Label>
        {other.map((p, i) => (
          <ListRow key={p.slug}>
            <span>{num(deep.length + i + 1)}</span>
            <span style={{ fontWeight: 600 }}>{p.subtitle}</span>
            <span>{p.category}</span>
            <span>p.{num(pages[p.slug])}</span>
          </ListRow>
        ))}
      </div>
    </Body>
  );
}

/* ════════════════ project: title ════════════════ */
/* ════════════════ evidence blocks: 기여 · 근거 · 결과 ════════════════ */
const Slot = styled.div`
  border: 1.5px dashed ${C.line};
  border-radius: 8px;
  padding: 22px 26px;
  font-size: 16px;
  line-height: 1.6;
  color: ${C.muted};
  & b {
    display: block;
    font-size: 13px;
    letter-spacing: 0.08em;
    color: ${C.body};
    margin-bottom: 6px;
  }
`;
const LEVEL_COLOR = { 주도: C.accent, 공동: C.dark, 참여: C.muted } as const;
function Contribution({ p }: { p: Project }) {
  const guide = React.useContext(GuideCtx);
  const c = p.contribution;
  if (!c?.stages.length)
    return guide ? (
      <Slot style={{ marginTop: 22 }}>
        <b>CONTRIBUTION</b>단계별 내 몫(주도 · 공동 · 참여)과 함께한 사람 구성
      </Slot>
    ) : null;
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${c.stages.length}, 1fr)`, gap: 8 }}>
        {c.stages.map((st) => (
          <div key={st.stage} style={{ background: C.paper, borderRadius: 6, padding: "14px 16px", borderTop: `3px solid ${LEVEL_COLOR[st.level]}` }}>
            <div style={{ fontSize: 14, color: C.muted, fontWeight: 600 }}>{st.stage}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginTop: 4 }}>{st.level}</div>
            {st.note && <div style={{ fontSize: 13, color: C.muted, marginTop: 4, lineHeight: 1.4 }}>{st.note}</div>}
          </div>
        ))}
      </div>
      {c.team && <div style={{ fontSize: 15, color: C.muted, marginTop: 12 }}>함께한 사람 · {c.team}</div>}
    </div>
  );
}
function Evidence({ p }: { p: Project }) {
  const guide = React.useContext(GuideCtx);
  const ev = p.evidence ?? [];
  if (!ev.length)
    return guide ? (
      <Slot style={{ marginTop: 36 }}>
        <b>EVIDENCE</b>출처 · 규모 · 알게 된 것 · 이어진 결정 - 예) VOC 분석 · 3개월 문의 N건 · 로그인 문의 1위 → 간편 로그인을 첫 화면으로
      </Slot>
    ) : null;
  return (
    <div style={{ marginTop: 36 }}>
      <Label>근거</Label>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${ev.length}, 1fr)`, gap: 20 }}>
        {ev.map((e) => (
          <div key={e.source + e.finding} style={{ background: C.gray, borderRadius: 6, padding: "20px 24px" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>
              {e.source}
              {e.scale && <span style={{ fontWeight: 500, color: C.muted }}>{`  ·  ${e.scale}`}</span>}
            </div>
            <div style={{ fontSize: 16, color: C.body, lineHeight: 1.55, marginTop: 8 }}>{e.finding}</div>
            <div style={{ fontSize: 16, color: C.ink, fontWeight: 600, lineHeight: 1.55, marginTop: 8 }}>→ {e.decision}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
const OUTCOME_LABEL = { measured: "측정값", qualitative: "정성 결과", plan: "측정 계획" } as const;
function Outcome({ p }: { p: Project }) {
  const guide = React.useContext(GuideCtx);
  const oc = p.outcome ?? [];
  if (!oc.length)
    return guide ? (
      <Slot style={{ marginBottom: 28 }}>
        <b>OUTCOME</b>측정값 / 정성 결과(도입 범위·현업 반응) / 측정 계획(지표·목표·방법) 중 해당하는 것
      </Slot>
    ) : null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${oc.length}, 1fr)`, gap: 16, marginBottom: 28 }}>
      {oc.map((o) => (
        <div key={o.title} style={{ background: C.gray, borderRadius: 6, padding: "22px 26px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", color: o.kind === "plan" ? C.accent : C.muted }}>{OUTCOME_LABEL[o.kind]}</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, marginTop: 8, letterSpacing: "-0.02em" }}>{o.title}</div>
          <div style={{ fontSize: 16, color: C.body, lineHeight: 1.6, marginTop: 8 }}>{o.body}</div>
        </div>
      ))}
    </div>
  );
}

const Meta = styled.div`
  display: grid;
  grid-template-columns: 110px 1fr;
  row-gap: 14px;
  font-size: 18px;
  line-height: 1.5;
  color: ${C.ink};
  & > span:nth-child(odd) {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${C.muted};
    padding-top: 3px;
  }
`;
/* ════════════════ deck config (대표작) ════════════════ */
// PDF(Figma 2026.11 수정본)에서 덱 구성이 바뀐 부분. 사이트(/works)용 데이터는 지우지 않고 덱에서만 고르거나 숨긴다.
type DeckCfg = {
  /** 표지 큰 제목 (없으면 subtitle) */
  coverTitle?: string;
  /** 표지 첫 줄에 title을 한 줄로 (둘째 줄은 굵게) */
  coverLead?: boolean;
  /** 어떻게 풀었나: 별도 장(slide) · 문제 장 하단(onProblem) · 생략(none) */
  approach?: "slide" | "onProblem" | "none";
  /** Key Decision 01 아래 안내문 덮어쓰기 */
  kdIntro?: string;
  /** "Key Decision 01 / 02"처럼 총수까지 표기 */
  kdTotal?: boolean;
  /** 덱에 넣을 keyDecisions 인덱스 (없으면 전부) */
  kd?: number[];
  /** 핵심 결정 두 개를 한 장에 */
  kdPair?: boolean;
  /** 덱에 넣을 designHighlights 인덱스 (없으면 전부) */
  hl?: number[];
  /** 최종 화면 두 개를 한 장에 */
  hlPair?: boolean;
  /** 최종 화면 위에 얹는 설명 카드: designHighlights 인덱스 → keyDecisions[kd].items 중 icon이 일치하는 본문 */
  callouts?: Record<number, { kd: number; icons: string[] }>;
  /** 결과 카드 중 덱에 넣을 종류 (없으면 전부) */
  outcomeKinds?: NonNullable<Project["outcome"]>[number]["kind"][];
  /** 문제 장 하단 "효과" 카드 [위 문장, 아래 문장] - 덱 전용 */
  effects?: [string, string][];
};
const DECK: Record<string, DeckCfg> = {
  "lxp-mobile-login": { outcomeKinds: ["plan"] },
  "global-credit-bank": {
    kdTotal: true,
    kdIntro: "아래는 이 서비스를 설계하며 내린 핵심 판단들입니다. 일부는 확정한 결정이고, 일부는 더 나은 방향을 탐색하며 검토한 설계안입니다.",
    hl: [1, 2],
    hlPair: true,
  },
  "dts-temperature-monitoring": {
    coverTitle: "DTS Dashboard",
    approach: "onProblem",
    kd: [],
    callouts: { 0: { kd: 1, icons: ["목표", "UX"] } },
  },
  "b2b-design-system": {
    coverTitle: "Design System",
    coverLead: true,
    approach: "none",
    kd: [1, 2],
    kdPair: true,
    effects: [
      ["반복 작업 30% 이상 단축 (팀 피드백 기준)", "단축되는 시간을 중요도 높은 업무에 사용"],
      ["신규 기능 대응 속도 개선", "개발팀의 수정 의뢰 빈도 감소"],
      ["디자인-개발 협업 시 불필요한 QA 수정 30% 이상 감소", "협업 효율성 향상"],
      ["신규 기능 UI 제작 리드타임 단축", "실제 배포 일정 안정화"],
    ],
  },
};
const cfgOf = (p: Project): DeckCfg => DECK[p.slug] ?? {};
const LIGHT = "#F8F8F7";

function ProjectTitle({ p, no }: { p: Project; no: number }) {
  const guide = React.useContext(GuideCtx);
  const cfg = cfgOf(p);
  const [lead1, lead2] = p.title.split("\n");
  return (
    <Body style={{ flexDirection: "row", gap: 90, top: 110 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, color: C.gray2, letterSpacing: "-0.04em" }}>{num(no)}</div>
        <H1 style={{ fontSize: 76, margin: "56px 0 28px", whiteSpace: "nowrap" }}>{cfg.coverTitle ?? p.subtitle}</H1>
        <Eyebrow>
          {p.client.split(" (")[0]} · {p.category} · {p.year}
        </Eyebrow>
        {cfg.coverLead && (
          <P $size={19}>
            {lead1} {lead2 && <b style={{ color: C.ink }}>{lead2}</b>}
          </P>
        )}
        {p.heroContext?.split("\n\n").map((para) => (
          <P key={para} $size={19} style={{ marginTop: 14 }}>
            {para}
          </P>
        ))}
        <div style={{ marginTop: "auto" }}>
          <Rule style={{ marginBottom: 24 }} />
          <Meta>
            <span>CLIENT</span>
            <span>{p.client}</span>
            <span>ROLE</span>
            <span>{p.role}</span>
            <span>KEYWORDS</span>
            <span>{p.keywords ?? p.tags.join(" · ")}</span>
          </Meta>
          {guide && <Contribution p={p} />}
        </div>
      </div>
      <div style={{ flex: "0 0 800px", height: "100%" }}>
        <Img className="cover" $bg={C.gray2}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.coverImage} alt="" />
        </Img>
      </div>
    </Body>
  );
}

/* ════════════════ project: problem ════════════════ */
// 설계 산출물·목표를 번호 매긴 카드로. 종류가 바뀌는 카드 위에만 "설계 산출물" / "목표" 라벨을 단다
function Outputs({ p }: { p: Project }) {
  const ms = p.metrics;
  if (!ms.length) return null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${ms.length}, 1fr)`, gap: 20 }}>
      {ms.map((m, i) => (
        <div key={m.label}>
          <div style={{ fontSize: 14, color: C.muted, height: 22, marginBottom: 12 }}>
            {i === 0 || ms[i - 1].kind !== m.kind ? (m.kind === "goal" ? "목표" : "설계 산출물") : ""}
          </div>
          <div style={{ background: LIGHT, borderRadius: 8, padding: "28px 30px", minHeight: 140 }}>
            <div style={{ fontSize: 19, fontWeight: 700, color: C.ink }}>
              {i + 1}. {m.label}
            </div>
            {m.sub && <P $size={15.5} style={{ marginTop: 8, paddingLeft: 22, color: C.muted, lineHeight: 1.75 }}>{m.sub}</P>}
          </div>
        </div>
      ))}
    </div>
  );
}
function Effects({ list }: { list: [string, string][] }) {
  return (
    <div>
      <div style={{ fontSize: 14, color: C.muted, marginBottom: 16 }}>효과</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${list.length}, 1fr)`, gap: 20 }}>
        {list.map(([top, bottom]) => (
          <div key={top} style={{ background: C.dark, borderRadius: 8, color: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: 15, padding: "26px 16px", borderBottom: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.85)" }}>{top}</div>
            <div style={{ fontSize: 19, fontWeight: 600, padding: "24px 16px" }}>{bottom}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ApproachCards({ p }: { p: Project }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${p.approach.length}, 1fr)`, gap: 28 }}>
      {p.approach.map((a) => (
        <div key={a.step} style={{ background: C.gray, borderRadius: 8, padding: "30px 26px", minHeight: 150 }}>
          <div style={{ fontSize: 19, fontWeight: 700 }}>
            <span style={{ color: C.line, fontWeight: 500, marginRight: 10 }}>{num(a.step)}</span>
            {a.title}
          </div>
          <P $size={16} style={{ marginTop: 18 }}>
            {a.desc}
          </P>
        </div>
      ))}
    </div>
  );
}
function ProjectProblem({ p }: { p: Project }) {
  const pc = p.problemContext;
  const cfg = cfgOf(p);
  return (
    <Body>
      <Eyebrow>Problem</Eyebrow>
      <H2 style={{ marginBottom: 40 }}>무엇이 문제였나</H2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        <div>
          <Label>{pc.domain}</Label>
          <P $size={20}>{pc.domainDetail}</P>
          {pc.domainContextExtra && (
            <P $size={20} style={{ marginTop: 14 }}>
              {pc.domainContextExtra}
            </P>
          )}
        </div>
        <div>
          <Label style={{ color: C.accent }}>{pc.coreChallenge}</Label>
          <P $size={20} style={{ color: C.ink }}>
            {pc.coreChallengeDetail}
          </P>
        </div>
      </div>
      <Evidence p={p} />
      <div style={{ marginTop: "auto" }}>
        {cfg.approach === "onProblem" ? (
          <>
            <Eyebrow>My Approach</Eyebrow>
            <H2 style={{ marginBottom: 32 }}>어떻게 풀었나</H2>
            <ApproachCards p={p} />
          </>
        ) : cfg.effects ? (
          <Effects list={cfg.effects} />
        ) : (
          <Outputs p={p} />
        )}
      </div>
    </Body>
  );
}

/* ════════════════ project: approach ════════════════ */
// 왼쪽 큰 그림(유저 저니·VoC 그래프), 오른쪽 STEP 2열
function ProjectApproach({ p }: { p: Project }) {
  const img = p.journeyImage?.image;
  if (!img) {
    return (
      <Body>
        <Eyebrow>My Approach</Eyebrow>
        <H2>어떻게 풀었나</H2>
        <div style={{ margin: "auto 0" }}>
          <ApproachCards p={p} />
        </div>
      </Body>
    );
  }
  return (
    <Body>
      <Eyebrow>My Approach</Eyebrow>
      <H2>어떻게 풀었나</H2>
      <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 60, alignItems: "center", marginTop: 40 }}>
        <div style={{ flex: "0 0 950px", height: 600 }}>
          <Img>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" />
          </Img>
        </div>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 34, rowGap: 40 }}>
          {p.approach.map((a) => (
            <div key={a.step} style={{ borderTop: `2px solid ${C.dark}`, paddingTop: 22 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.muted, letterSpacing: "0.08em" }}>STEP {num(a.step)}</div>
              <H3 style={{ fontSize: 24, margin: "10px 0 12px" }}>{a.title}</H3>
              <P $size={16}>{a.desc}</P>
            </div>
          ))}
        </div>
      </div>
    </Body>
  );
}

/* ════════════════ project: key decision ════════════════ */
const ItemRow = styled.div`
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 16px;
  padding: 18px 0;
  border-top: 1px solid ${C.line};
  & > span:first-child {
    font-size: 15px;
    font-weight: 700;
    color: ${C.muted};
    letter-spacing: 0.04em;
    padding-top: 4px;
  }
`;
type KD = Project["keyDecisions"][number];
const kdLabel = (idx: number, total?: number) => `Key Decision ${num(idx + 1)}${total ? ` / ${num(total)}` : ""}`;
function KDCards({ k, size = 20.5 }: { k: KD; size?: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {k.items.map((it, j) => (
        <Card key={it.icon} style={{ minHeight: 216, padding: "34px 22px 28px" }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", color: j === 2 ? C.accent : C.muted }}>
            {num(j + 1)}&nbsp;&nbsp;{clean(it.icon)}
          </div>
          <Rule style={{ margin: "18px 0 22px" }} />
          <P $size={size} style={{ color: C.ink }}>
            {it.title && <b>{it.title} </b>}
            {it.body}
          </P>
        </Card>
      ))}
    </div>
  );
}
// "고려한 대안과 판단"(tradeoff)은 사이트 상세에만 두고 덱에서는 뺀다 (PDF 기준)
function KeyDecision({ k, idx, total, intro }: { k: KD; idx: number; total?: number; intro?: string }) {
  const head = (
    <>
      <Eyebrow>{kdLabel(idx, total)}</Eyebrow>
      <H2 style={{ marginBottom: intro ? 12 : 28 }}>{k.areaTitle}</H2>
      {intro && (
        <P $size={17} style={{ color: C.muted, maxWidth: 900, marginBottom: 20 }}>
          {intro}
        </P>
      )}
    </>
  );
  if (!k.image) {
    return (
      <Body>
        {head}
        <div style={{ margin: "auto 0", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {k.items.map((it, j) => (
            <Card key={it.icon} style={{ minHeight: 340 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", color: j === 2 ? C.accent : C.muted }}>
                {num(j + 1)}&nbsp;&nbsp;{clean(it.icon)}
              </div>
              <Rule style={{ margin: "18px 0 22px" }} />
              <P $size={20.5} style={{ color: C.ink }}>
                {it.title && <b>{it.title} </b>}
                {it.body}
              </P>
            </Card>
          ))}
        </div>
      </Body>
    );
  }
  return (
    <Body>
      {head}
      <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 90, marginTop: 20 }}>
        <div style={{ flex: "0 0 890px", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <Img>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k.image} alt="" />
            </Img>
          </div>
          {k.imageCaption && <Caption>{k.imageCaption}</Caption>}
        </div>
        <div style={{ flex: 1 }}>
          {k.items.map((it) => (
            <ItemRow key={it.icon}>
              <span>{clean(it.icon)}</span>
              <P $size={17.5} style={{ color: C.ink }}>
                {it.title && <b>{it.title} </b>}
                {it.body}
              </P>
            </ItemRow>
          ))}
        </div>
      </div>
    </Body>
  );
}
// 그림 없는 핵심 결정 두 개를 반씩 - 오른쪽 반은 바탕을 한 톤 밝게
function KeyDecisionPair({ ks, start }: { ks: KD[]; start: number }) {
  return (
    <>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: W / 2, right: 0, background: LIGHT }} />
      <Body style={{ flexDirection: "row", gap: 40, right: PX - 20 }}>
        {ks.map((k, j) => (
          <div key={k.areaTitle} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <Eyebrow>{kdLabel(start + j)}</Eyebrow>
            <H2 style={{ fontSize: 40, height: 150 }}>{k.areaTitle}</H2>
            <div style={{ marginTop: 40 }}>
              <KDCards k={k} size={16} />
            </div>
          </div>
        ))}
      </Body>
    </>
  );
}

/* ════════════════ project: highlight ════════════════ */
type HL = Project["designHighlights"][number];
const Callout = styled.div`
  position: absolute;
  width: 384px;
  background: ${C.gray};
  border-radius: 8px;
  padding: 30px 26px 34px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  & > div:first-child {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: ${C.accent};
    padding-bottom: 18px;
    margin-bottom: 22px;
    border-bottom: 1px solid ${C.line};
  }
`;
// 최종 화면을 크게 - 이미지가 슬라이드의 주인공, 설명은 위 한 줄
function Highlight({ h, idx, notes }: { h: HL; idx: number; notes?: string[] }) {
  return (
    <>
      <Body style={{ top: 104, bottom: 84 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "end", marginBottom: 28 }}>
          <div>
            <Eyebrow>
              Final UI {num(idx + 1)} · {h.zone}
            </Eyebrow>
            <H2 style={{ fontSize: 38 }}>{h.title}</H2>
          </div>
          <P $size={18}>{h.desc}</P>
        </div>
        <div style={{ flex: 1, minHeight: 0 }}>
          <Img $bg={C.gray2}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.image} alt="" />
          </Img>
        </div>
      </Body>
      {notes?.map((n, j) => (
        <Callout key={n} style={j === 0 ? { left: 52, bottom: 190 } : { right: 60, top: 380 }}>
          <div>UX</div>
          <P $size={20} style={{ color: C.ink }}>
            {n}
          </P>
        </Callout>
      ))}
    </>
  );
}
function HighlightPair({ list, start }: { list: HL[]; start: number }) {
  return (
    <Body style={{ top: 104, bottom: 40, flexDirection: "row", gap: 160 }}>
      {list.map((h, j) => (
        <div key={h.title} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Eyebrow>
            Final UI {num(start + j + 1)} · {h.zone}
          </Eyebrow>
          <H2 style={{ fontSize: 40, whiteSpace: "nowrap" }}>{h.title}</H2>
          <P $size={18} style={{ marginTop: 18, minHeight: 62 }}>
            {h.desc}
          </P>
          <div style={{ flex: 1, minHeight: 0, marginTop: 40 }}>
            <Img $bg={C.gray2}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.image} alt="" />
            </Img>
          </div>
        </div>
      ))}
    </Body>
  );
}
function HighlightsText({ list }: { list: HL[] }) {
  return (
    <Body>
      <Eyebrow>Design Highlights</Eyebrow>
      <H2 style={{ marginBottom: 48 }}>화면에서 이렇게 풀었습니다</H2>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${list.length}, 1fr)`, gap: 32 }}>
        {list.map((h) => (
          <div key={h.title} style={{ background: C.gray, borderRadius: 6, padding: "32px 30px" }}>
            <Label>{h.zone}</Label>
            <H3 style={{ marginBottom: 14 }}>{h.title}</H3>
            <P $size={17.5}>{h.desc}</P>
          </div>
        ))}
      </div>
    </Body>
  );
}

/* ════════════════ project: reflection ════════════════ */
// 결과 카드가 하나면 배운 것·해결하지 못한 것과 한 줄(3칸), 둘 이상이면 2줄(2칸씩). "다음 ITERATION"은 덱에서 뺀다 (사이트에는 유지)
function Reflection({ p }: { p: Project }) {
  const guide = React.useContext(GuideCtx);
  const cfg = cfgOf(p);
  const oc = (p.outcome ?? []).filter((o) => !cfg.outcomeKinds || cfg.outcomeKinds.includes(o.kind));
  const refl = p.reflection.filter((r) => !/iteration/i.test(r.title));
  const hasOutcome = oc.length > 0 || guide;
  const ocCards = oc.map((o) => (
    <div key={o.title} style={{ background: LIGHT, borderRadius: 8, padding: "34px 30px" }}>
      <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.06em", color: o.kind === "plan" ? C.accent : C.muted }}>{OUTCOME_LABEL[o.kind]}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.ink, marginTop: 10, letterSpacing: "-0.02em" }}>{o.title}</div>
      <P $size={19} style={{ marginTop: 22 }}>
        {o.body}
      </P>
    </div>
  ));
  const reflCards = refl.map((r) => (
    <div key={r.title} style={{ background: /해결하지/.test(r.title) ? C.gray2 : LIGHT, borderRadius: 8, padding: "50px 40px 40px" }}>
      <H3 style={{ fontSize: 26, marginBottom: 26 }}>{r.title}</H3>
      <P $size={19}>{r.body}</P>
    </div>
  ));
  const oneRow = oc.length <= 1;
  return (
    <Body>
      <Eyebrow>{hasOutcome ? "Outcome & Reflection" : "Reflection"}</Eyebrow>
      <H2 style={{ marginBottom: 32 }}>{hasOutcome ? "결과와 회고" : "돌아보며"}</H2>
      {p.cardDesc && (
        <P $size={21} style={{ color: C.ink, maxWidth: 1400, marginBottom: 56 }}>
          {p.cardDesc}
        </P>
      )}
      {!oc.length && guide && <Outcome p={p} />}
      {oneRow ? (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${oc.length + refl.length}, 1fr)`, gap: 20 }}>
          {ocCards}
          {reflCards}
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${oc.length}, 1fr)`, gap: 20, marginBottom: 24 }}>{ocCards}</div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${refl.length}, 1fr)`, gap: 20 }}>{reflCards}</div>
        </>
      )}
    </Body>
  );
}

/* ════════════════ other works: summary ════════════════ */
function Summary({ p, no }: { p: Project; no: number }) {
  const shot = p.summaryImage ?? p.designHighlights.find((h) => h.image)?.image ?? p.coverImage;
  const decisions = p.summaryDecisions ?? p.keyDecisions.map((k) => k.areaTitle);
  return (
    <>
      <div style={{ position: "absolute", top: 120, bottom: 56, left: 1000, right: 0, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", objectPosition: "right center" }} />
      </div>
      <Body style={{ right: 960, bottom: 80 }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: C.gray2, letterSpacing: "-0.04em", lineHeight: 1 }}>{num(no)}</div>
        <H1 style={{ fontSize: 64, margin: "28px 0 22px", whiteSpace: "nowrap" }}>{p.subtitle}</H1>
        <Eyebrow>
          {p.client.split(" (")[0]} · {p.category} · {p.year}
        </Eyebrow>
        <div style={{ fontSize: 20, fontWeight: 600, color: C.ink, marginBottom: 16 }}>{p.title.replace(/\n/g, " ")}</div>
        <P $size={18}>{p.summary ?? p.problemContext.coreChallengeDetail}</P>
        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: 15, color: C.muted, marginBottom: 10 }}>핵심 결정</div>
          {decisions.map((d, i) => (
            <div key={d} style={{ display: "flex", gap: 14, padding: "11px 0", borderTop: `1px solid ${C.line}`, fontSize: 18, fontWeight: 600 }}>
              <span style={{ color: C.accent, fontSize: 16, paddingTop: 2 }}>{num(i + 1)}</span>
              {d}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", paddingTop: 22, borderTop: `1px solid ${C.line}` }}>
          <Meta style={{ fontSize: 18, rowGap: 10 }}>
            <span>CLIENT</span>
            <span>{p.client}</span>
            <span>ROLE</span>
            <span>{p.role}</span>
            {p.keywords && (
              <>
                <span>KEYWORDS</span>
                <span>{p.keywords}</span>
              </>
            )}
          </Meta>
        </div>
      </Body>
    </>
  );
}

/* ════════════════ closing ════════════════ */
function Closing() {
  return (
    <div style={{ position: "absolute", inset: 0, padding: `0 ${PX}px 96px`, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ marginBottom: "auto", marginTop: 410 }}>
        <Eyebrow $c={C.accent}>Thank you</Eyebrow>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.35, letterSpacing: "-0.03em", color: "#fff" }}>읽어 주셔서 감사합니다.</div>
      </div>
      <div
        style={{
          paddingTop: 44,
          borderTop: "1px solid rgba(255,255,255,0.12)",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          fontSize: 21,
          color: "#fff",
        }}
      >
        <div>
          <Label style={{ color: "rgba(255,255,255,0.5)" }}>Name</Label>손승연&nbsp;&nbsp;<span style={{ color: "rgba(255,255,255,0.55)" }}>Product Designer</span>
        </div>
        <div>
          <Label style={{ color: "rgba(255,255,255,0.5)" }}>E-mail</Label>au1gust8@gmail.com
        </div>
        <div>
          <Label style={{ color: "rgba(255,255,255,0.5)" }}>Phone</Label>010-4523-0029
        </div>
      </div>
    </div>
  );
}

/* ════════════════ assemble ════════════════ */
function buildSlides(): SlideDef[] {
  const pages: Record<string, number> = {};
  const list: SlideDef[] = [];
  list.push({ key: "cover", section: "", bg: C.gray, bare: true, node: <Cover /> });
  list.push({ key: "profile", section: "About", node: <Profile /> });
  list.push({ key: "values", section: "How I Work", node: <Values /> });
  const contentsIdx = list.length;
  list.push({ key: "contents", section: "Contents", node: null });

  deep.forEach((p, i) => {
    const sec = `${num(i + 1)}  ${p.subtitle}`;
    const cfg = cfgOf(p);
    pages[p.slug] = list.length + 1;
    list.push({ key: `${p.slug}-t`, section: sec, bg: C.gray, node: <ProjectTitle p={p} no={i + 1} /> });
    list.push({ key: `${p.slug}-p`, section: sec, node: <ProjectProblem p={p} /> });
    if ((cfg.approach ?? "slide") === "slide") list.push({ key: `${p.slug}-a`, section: sec, node: <ProjectApproach p={p} /> });
    const kds = (cfg.kd ?? p.keyDecisions.map((_, j) => j)).map((j) => p.keyDecisions[j]);
    if (cfg.kdPair) {
      for (let j = 0; j < kds.length; j += 2)
        list.push({ key: `${p.slug}-k${j}`, section: sec, node: <KeyDecisionPair ks={kds.slice(j, j + 2)} start={j} /> });
    } else {
      kds.forEach((k, j) =>
        list.push({
          key: `${p.slug}-k${j}`,
          section: sec,
          node: <KeyDecision k={k} idx={j} total={cfg.kdTotal ? kds.length : undefined} intro={j === 0 ? cfg.kdIntro ?? p.keyDecisionsIntro : undefined} />,
        })
      );
    }
    const hls = (cfg.hl ?? p.designHighlights.map((_, j) => j)).map((j) => p.designHighlights[j]);
    const withImg = hls.filter((h) => h.image);
    const noImg = hls.filter((h) => !h.image);
    if (cfg.hlPair) {
      for (let j = 0; j < withImg.length; j += 2)
        list.push({ key: `${p.slug}-h${j}`, section: sec, bg: C.gray, node: <HighlightPair list={withImg.slice(j, j + 2)} start={j} /> });
    } else {
      withImg.forEach((h, j) => {
        const co = cfg.callouts?.[j];
        const notes = co && p.keyDecisions[co.kd]?.items.filter((it) => co.icons.includes(clean(it.icon))).map((it) => it.body);
        list.push({ key: `${p.slug}-h${j}`, section: sec, bg: C.gray, node: <Highlight h={h} idx={j} notes={notes} /> });
      });
    }
    if (noImg.length) list.push({ key: `${p.slug}-ht`, section: sec, node: <HighlightsText list={noImg} /> });
    list.push({ key: `${p.slug}-r`, section: sec, node: <Reflection p={p} /> });
  });

  other.forEach((p, i) => {
    pages[p.slug] = list.length + 1;
    const no = deep.length + i + 1;
    list.push({ key: `${p.slug}-s`, section: `Other Works  ${num(no)}  ${p.subtitle}`, node: <Summary p={p} no={no} /> });
  });

  list.push({ key: "closing", section: "", bg: C.dark, dark: true, bare: true, node: <Closing /> });
  list[contentsIdx].node = <Contents pages={pages} />;
  return list;
}

export default function PortfolioDeckPage() {
  return (
    <React.Suspense>
      <DeckSlides />
    </React.Suspense>
  );
}

function DeckSlides() {
  const slides = buildSlides();
  // ?from=1&to=20 - 캡처 용량을 나누기 위해 일부 슬라이드만 렌더 (번호는 전체 기준 유지)
  const q = useSearchParams();
  const range = [Number(q.get("from") ?? 1), Number(q.get("to") ?? 999)];
  // ?only=7,23 - 특정 슬라이드만 다시 캡처할 때
  const only = q.get("only")?.split(",").map(Number);
  const guide = q.get("guide") === "1";
  return (
    <GuideCtx.Provider value={guide}>
    <Deck id="deck">
      <HideSiteChrome />
      {slides.map((s, i) =>
        (only ? only.includes(i + 1) : i + 1 >= range[0] && i + 1 <= range[1]) ? <Slide key={s.key} s={s} i={i} total={slides.length} /> : null
      )}
    </Deck>
    </GuideCtx.Provider>
  );
}
