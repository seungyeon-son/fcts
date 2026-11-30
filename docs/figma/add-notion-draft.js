// Figma use_figma 스크립트 — 노션 케이스 1건을 덱 파일의 NOTION DRAFTS 줄에 초안 대지로 추가한다.
// 사용법: 아래 CASE 값을 채우고(SLOT = 그 줄에서 몇 번째 칸인지, 0부터) use_figma로 실행.
// 파일: 9wS2TF5JYK2y5XdbwlDAUB (평생교육사업팀 디자인) / 페이지 "Page 35"(7878:56819)
// 템플릿: "35 Other Works 06 코스모스 LXP 스마트 출석부"(7878:58442)
// 주의: 템플릿 글꼴 "Pretendard Variable"은 원격 환경에서 로드되지 않아, 바꿀 텍스트는 같은 스타일의 "Pretendard"로 다시 만든다.
const SLOT = 0;
const CASE = {
  name: "[노션 초안] 2026-W00 프로젝트 · 케이스", // 대지 이름. 주차로 중복 여부를 판단한다
  week: "2026-W00",
  no: "10", title: "", eyebrow: "UBION · B2C UX Service · 2026",
  tagline: "", body: "",
  decisions: [], // 최대 4개
  client: "", role: "", keywords: "",
  check: "", // 노션 '확인 필요' 내용. 비어 있으면 "확인 필요 없음"으로 표시
};

const page = await figma.getNodeByIdAsync("7878:56819");
if (!page || page.type !== 'PAGE') return { pageNotFound: true };
await figma.setCurrentPageAsync(page);
const tpl = await figma.getNodeByIdAsync("7878:58442");
if (!tpl || tpl.type !== 'FRAME') return { tplNotFound: true };
if (page.children.some(n => n.name === CASE.name)) return { skipped: "already exists", name: CASE.name };
for (const s of ["Regular", "SemiBold", "ExtraBold", "Bold"]) await figma.loadFontAsync({ family: "Pretendard", style: s });

function rebuild(old, chars) {
  const seg = old.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'lineHeight', 'letterSpacing'])[0];
  const nt = figma.createText();
  nt.fontName = { family: "Pretendard", style: seg.fontName.style };
  nt.fontSize = seg.fontSize; nt.fills = seg.fills; nt.lineHeight = seg.lineHeight; nt.letterSpacing = seg.letterSpacing;
  nt.textAlignHorizontal = old.textAlignHorizontal; nt.textCase = old.textCase; nt.opacity = old.opacity; nt.name = old.name;
  nt.characters = chars;
  const parent = old.parent; parent.insertChild(parent.children.indexOf(old), nt);
  const auto = 'layoutMode' in parent && parent.layoutMode !== 'NONE';
  if (old.textAutoResize === 'WIDTH_AND_HEIGHT') nt.textAutoResize = 'WIDTH_AND_HEIGHT';
  else { nt.resize(Math.min(Math.max(old.width, 10), 760), old.height); nt.textAutoResize = 'HEIGHT'; }
  if (auto) {
    if (old.layoutPositioning === 'ABSOLUTE') { nt.layoutPositioning = 'ABSOLUTE'; nt.x = old.x; nt.y = old.y; }
    else { nt.layoutGrow = old.layoutGrow; nt.layoutAlign = old.layoutAlign; }
  } else { nt.x = old.x; nt.y = old.y; }
  old.remove();
  return nt;
}

const RED = [{ type: 'SOLID', color: { r: 0.91, g: 0.22, b: 0.12 } }];
const ROW_Y = 4400, X0 = -10141, STEP = 2040;
const tplTexts = tpl.findAllWithCriteria({ types: ['TEXT'] });
const f = tpl.clone(); page.appendChild(f);
f.x = X0 + SLOT * STEP; f.y = ROW_Y; f.name = CASE.name;
const cTexts = f.findAllWithCriteria({ types: ['TEXT'] });
const byId = {}; tplTexts.forEach((t, k) => { byId[t.id] = cTexts[k]; });
const put = (id, s) => { const n = byId[id]; if (n) byId[id] = rebuild(n, s); };
put("7885:52", "Notion Draft · " + CASE.week);
put("7878:58451", CASE.no);
put("7878:58455", CASE.title);
put("7878:58456", CASE.eyebrow);
put("7878:58458", CASE.tagline);
put("7878:58459", CASE.body);
[["7878:58466", "7878:58467"], ["7878:58470", "7878:58471"], ["7878:58474", "7878:58475"], ["7878:58478", "7878:58479"]].forEach(([nid, tid], k) => {
  const t = byId[tid];
  if (k < CASE.decisions.length) { put(nid, String(k + 1).padStart(2, '0')); put(tid, CASE.decisions[k]); }
  else if (t && t.parent) t.parent.visible = false;
});
put("7878:58488", CASE.client); put("7878:58492", CASE.role); put("7878:58496", CASE.keywords);
put("7885:37", "초안");
const created = [f.id];
const summary = f.findOne(n => n.name === 'Summary' && n.type === 'FRAME');
if (summary) {
  summary.children.forEach(ch => ch.visible = false);
  const ph = figma.createAutoLayout('VERTICAL', { name: "이미지 자리", primaryAxisAlignItems: 'CENTER', counterAxisAlignItems: 'CENTER' });
  summary.appendChild(ph);
  if ('layoutMode' in summary && summary.layoutMode !== 'NONE') ph.layoutPositioning = 'ABSOLUTE';
  ph.resize(873, 864); ph.x = 0; ph.y = 0; ph.cornerRadius = 16;
  ph.fills = [{ type: 'SOLID', color: { r: 0.965, g: 0.965, b: 0.96 } }];
  const pt = figma.createText(); pt.fontName = { family: "Pretendard", style: "SemiBold" };
  pt.characters = "화면 이미지 자리\n(노션 출처의 Figma 화면을 넣어 주세요)"; pt.fontSize = 22; pt.textAlignHorizontal = 'CENTER';
  pt.fills = [{ type: 'SOLID', color: { r: 0.54, g: 0.54, b: 0.52 } }];
  ph.appendChild(pt); created.push(ph.id);
}
const note = figma.createText(); note.fontName = { family: "Pretendard", style: "SemiBold" };
note.characters = CASE.check ? "확인 필요 (노션) — " + CASE.check : "확인 필요 없음 — 이미지를 넣고 덱 줄로 옮기면 됩니다.";
note.fontSize = 22; note.resize(1800, 40); note.textAutoResize = 'HEIGHT'; note.fills = RED;
page.appendChild(note); note.x = f.x; note.y = ROW_Y + 1112; note.name = "확인 필요 — " + CASE.name;
created.push(note.id);
return { created };
