export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  cardDesc?: string;
  category: "B2B UX Service" | "B2C UX Service" | "Web Service" | "UX Planning/Branding";
  client: string;
  tags: string[];
  year: string;
  role: string;
  /** 덱 표지·요약 슬라이드의 KEYWORDS 줄 (예: "UX · Mobile App · VoC 수집 도구") */
  keywords?: string;
  /** Other Works 한 장 요약 본문. 없으면 problemContext.coreChallengeDetail을 쓴다 */
  summary?: string;
  /** Other Works 요약의 '핵심 결정' 목록. 없으면 keyDecisions[].areaTitle을 쓴다 */
  summaryDecisions?: string[];
  /** Other Works 요약 슬라이드 오른쪽 목업 이미지 */
  summaryImage?: string;
  /** kind: "result"=실제 설계 산출물, "goal"=목표치(아직 측정 전) */
  metrics: { value: string; label: string; sub?: string; kind?: "result" | "goal" }[];
  coverImage?: string;
  /** 상세페이지 히어로 전용 3:4 소개 이미지 (목록 썸네일은 coverImage 사용) */
  heroImage?: string;
  images?: string[];
  heroContext?: string;
  /** 라이브 사이트 URL. 비공개/내부 제품이면 생략 */
  website?: string;
  problemContext: {
    domain: string;
    domainDetail: string;
    domainContextExtra?: string;
    coreChallenge: string;
    coreChallengeDetail: string;
  };
  approach: { step: number; title: string; desc: string }[];
  /** Approach 아래 들어가는 큰 비주얼(유저 저니 맵 등). image 없으면 placeholder + direction 노출 */
  journeyImage?: { image?: string; caption: string; direction: string };
  /** Key Decisions 섹션 도입부. 확정된 결론이 아니라 "고려 중인 방향"임을 알리는 리프레이밍 문구 */
  keyDecisionsIntro?: string;
  keyDecisions: {
    area: string;
    areaTitle: string;
    items: { icon: string; title: string; body: string }[];
    /** 영역별 비포/애프터 또는 화면 이미지. 없으면 placeholder + direction */
    image?: string;
    imageCaption?: string;
    imageDirection?: string;
    /** 선택하지 않은 대안 + 그 이유 (디자인 판단·설득 근거) */
    tradeoff?: string;
    /** 이 방향을 고려하며 아이데이션한 Notes 글 slug 목록 (리스트 링크로 노출) */
    relatedNoteSlugs?: string[];
  }[];
  designHighlights: { zone: string; title: string; desc: string; image?: string; imageDirection?: string }[];
  reflection: { title: string; body: string }[];
  /** 내 기여 범위. 단계별로 주도·공동·참여를 적고, team에 함께한 사람 구성을 한 줄로 */
  contribution?: {
    team?: string;
    stages: { stage: string; level: "주도" | "공동" | "참여"; note?: string }[];
  };
  /** 문제 정의 근거. 출처 · 규모 · 알게 된 것 · 이어진 결정 (최대 3개 권장) */
  evidence?: { source: string; scale?: string; finding: string; decision: string }[];
  /**
   * 결과. measured=실제 측정값, qualitative=도입 범위·현업 반응 등 정성 결과,
   * plan=출시 전이거나 데이터가 없을 때의 측정 계획(지표·목표·측정 방법)
   */
  outcome?: { kind: "measured" | "qualitative" | "plan"; title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "lxp-mobile-login",
    title: "로그인 화면이 아니라\n로그아웃 경로를 다시 설계한 학습 앱",
    subtitle: "코스모스 LXP 모바일 앱",
    cardDesc: "흩어진 피드백 815건을 모아 맡은 로그인 개선의 진짜 문제를 다시 찾고, 원치 않는 로그아웃 뒤의 재진입을 다시 설계한 운영 중 서비스 개선",
    coverImage: "/img/works/covers/lxp.jpg",
    heroImage: "/img/works/lxp-intro.svg",
    category: "B2C UX Service",
    client: "UBION (코스모스 LXP)",
    tags: ["UX", "Mobile App", "VoC", "Auth"],
    year: "2026",
    role: "Designer (개선 건 화면 플로우 기획, UI 디자인)",
    keywords: "UX · Mobile App · VoC 수집 도구",
    // 아래 세 칸은 채우면 덱에 나타나고, 비어 있으면 숨겨집니다 (/portfolio-deck?guide=1 로 자리 미리보기)
    contribution: {
      team: "단독 진행 · 개발자에게 이관 (출시 전)",
      stages: [
        { stage: "피드백 수집 도구", level: "주도" },
        { stage: "과제 검증·문제 재정의", level: "주도", note: "과제는 배정" },
        { stage: "플로우 기획", level: "주도" },
        { stage: "UI 디자인", level: "주도" },
        { stage: "개발 핸드오프", level: "주도", note: "출시 전" },
      ],
    },
    // 본문에 이미 있는 로그인 피드백 46건 분류는 반복하지 않고, 본문에 없는 근거만 둔다
    evidence: [
      {
        source: "통합 피드백 DB",
        finding: "가장 많은 로딩·파일 문제(222건)는 서버 영역이었고, 스토어 리뷰 71건 중 13건(18%)이 로그인·학교 선택 문제였습니다.",
        decision: "맡은 로그인 개선이 디자인으로 풀 수 있는 가장 큰 문제임을 확인",
      },
      {
        source: "실제 앱으로 경로 재현",
        finding: "원인과 상관없이 로그인이 풀리면, 로그아웃 · 계정 추가 · 세션 만료 모두 학교부터 다시 고르는 첫 화면으로 돌아갔습니다.",
        decision: "원인은 개발에 맡기고, 풀린 뒤 다시 들어오는 비용을 플로우로 줄이기",
      },
      {
        source: "실제 앱으로 로그인 재현",
        finding: "학교가 자유 입력이라, 없는 학교명을 넣어도 로그인 버튼을 누르기 전까지 알 수 없었습니다.",
        decision: "학교 선택을 별도 단계로 떼고 검색 목록에서 고른 것만 확정",
      },
    ],
    outcome: [
      {
        kind: "plan",
        title: "출시 후 2개 학기, 로그인 불만 변화",
        body: "문제를 찾을 때 쓴 같은 피드백 DB로 로그인 관련 불만을 학기당 건수로 출시 전과 비교합니다.",
      },
      {
        kind: "qualitative",
        title: "개발 이관 완료, 루프는 다음 개선으로",
        body: "로그인 설계는 개발자에게 넘겼고, 같은 수집·재정의 루프로 스마트출석부(진행 중)와 시간표(예정)를 이어 갑니다.",
      },
    ],
    heroContext:
      "학습 경험 플랫폼 LXP(Learning Experience Platform)의 모바일 앱을 운영하면서 개선했습니다.\n\nLXP는 학교나 회사에서 온라인 강의, 과제, 시험을 한 번에 해결할 수 있도록 만든 AI 기반 스마트 교육 플랫폼으로, 학생이나 직원이 각자에게 필요한 강의를 쉽게 추천받고, 모르는 내용은 AI 튜터에게 물어보며 공부할 수 있도록 도와주는 서비스입니다.\n\n지난 2개 학기 동안 쌓인 VoC를 분석하여 무엇이 문제인지, 어떤 우선 순위로 개선해야 하는지를 결정하여 화면 개선을 진행했습니다.",
    metrics: [
      {
        value: "815건",
        kind: "result",
        label: "흩어진 피드백 815건을 하나의 DB로 수집",
        sub: "앱 내 문의·구글플레이·App Store·슬랙 4개 채널 통합 (2026.10 기준)",
      },
      {
        value: "3가지",
        kind: "result",
        label: "로그아웃 경로별 재진입 설계",
        sub: "로그아웃되는 경로를 분리\n1. 의도된 로그아웃   2. 계정 추가 시 로그아웃   3. 세션 만료로 인한 로그아웃",
      },
      { value: "3단계", kind: "result", label: "개인정보 저장 동의 절차 추가", sub: "저장 없음 · 자동 로그인 · 생체인증" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "코스모스 LXP는 대학이 쓰는 학습 경험 플랫폼입니다. 웹이 기본이고 모바일 앱을 함께 운영합니다. 웹과 앱 담당 디자이너가 각각 따로 있고, 저는 2026년 8월부터 앱 개선 건의 화면 플로우 기획과 UI 디자인을 맡고 있습니다.",
      domainContextExtra:
        "앱스토어와 구글플레이, PM이 전달해주는 현장목소리, 앱내 리뷰에는 불만이 쌓이고 있었지만, 피드백이 네 곳에 흩어져 있어 무엇을 먼저 고칠지 판단할 근거가 없었습니다. 그래서 흩어진 피드백을 같은 형식으로 정리하고 분석하고자, 하나의 노션 DB에 모으는 수집 도구부터 만들었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "\"로그인을 새로운 시선으로 개선해 달라\"는 요청을 받았지만, 오래 그대로 있던 화면이라 어디가 문제인지 아무도 정하지 못한 상태였습니다. 로그인 관련 피드백 46건을 다시 나눠 보니 로그인이 안 되는 경우가 24건으로 가장 많았지만, 서버 오류·캐시 삭제 같은 개발 쪽 원인이라 화면으로 없앨 수는 없었습니다. 그 다음은 원하지 않을 때 로그인이 풀리는 경우 9건, 과제를 처리하지 못하는 경우가 6건이었는데, 알고 보니 이 두가지 원인은 이어져 있었습니다. 서버오류로 로그인이 풀리면 학교부터 다시 골라야 했고 처리 중이던 과제 화면 진입부터 다시 돌아가야 했습니다.",
    },
    approach: [
      {
        step: 1,
        title: "피드백 수집",
        desc: "앱 내 문의·스토어 리뷰 등을 하나의 노션 DB로 수집해 가공하는 봇 제작 (CLAUDE)\n(흩어진 피드백 815건: 앱 내 문의 · 구글플레이 · App Store · PM이 전달하는 대학 현장 의견)",
      },
      { step: 2, title: "개선 요청 건 검증", desc: "맡은 로그인 개선이 맞는 순서인지 확인. 서버 영역(개발이슈)을 빼면 디자인으로 풀 수 있는 1순위가 맞다는 판단." },
      { step: 3, title: "문제 재정의", desc: "로그인 화면 개선이 아니라 '어떤 경로로 로그아웃되어 로그인 화면으로 오는가'를 기준으로 분기" },
      { step: 4, title: "디자인", desc: "경로별 재진입 · 학교 선택 A/B안 · 정보 수집 동의 추가" },
      { step: 5, title: "재확인 계획", desc: "출시 후 같은 피드백 DB로 로그인 관련 불만 변화 확인" },
    ],
    journeyImage: {
      image: "/img/works/lxp-voc.svg",
      caption: "피드백 815건에서 반복된 불만과, 그 위에서 도는 개선 루프",
      direction: "VoC 반복 불만 막대그래프 + 수집→재정의→설계→출시→재확인 루프 도식",
    },
    keyDecisionsIntro:
      "아래는 첫 개선 건인 로그인을 설계하며 내린 판단입니다. 디자인은 마쳤고 출시 전이라, 결과 수치 대신 판단의 근거를 남겼습니다.",
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "같은 첫 화면으로 가던 세 경로를 분리했다",
        items: [
          {
            icon: "현황",
            title: "",
            body: "직접 로그아웃, 계정 추가, 세션 만료가 모두 학교부터 다시 고르는 첫 화면으로 이어졌습니다. 특히 의도하지 않은 세션 만료가 처음 가입하는 사람과 같은 과정을 밟게 했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "로그아웃 원인(캐시 삭제)은 디자인으로 없앨 수 없었습니다. 풀리는 상황을 전제로, 다시 들어오는 비용을 줄이는 쪽을 택했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "세션 만료 시 저장된 계정 카드로 바로 재로그인하고 보던 화면으로 돌아갑니다. 계정 추가는 새 계정 홈으로 튀지 않고 계정 목록으로 돌아오며 뒤로가기를 둡니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "사용자의 의도(나가려 함 / 더하려 함 / 의도하지 않음)를 기준으로 세 흐름의 도착 화면을 따로 정의했습니다.",
          },
        ],
        image: "/img/works/lxp-kd1.svg",
        imageCaption: "로그아웃 · 계정 추가 · 세션 만료 - 같은 화면으로 가던 세 경로를 나눈 흐름",
        tradeoff:
          "세션이 만료된 뒤 다시 들어오는 방법으로 자동 재로그인과 저장된 계정 카드를 비교했습니다. 자동 재로그인은 사용자가 아무것도 하지 않아도 되는 가장 짧은 길이지만, 어느 쪽이든 기기에 로그인 정보를 저장하려면 사용자의 동의를 받아야 했습니다. 어차피 동의를 받아야 한다면, 어떤 계정이 저장돼 있는지 눈으로 보고 고르는 계정 카드가 낫다고 보고 계정 카드로 정했습니다.",
      },
      {
        area: "영역 2",
        areaTitle: "학교는 한 번만 묻고, 로그인 플로우와 나눴다",
        items: [
          {
            icon: "현황",
            title: "",
            body: "처음 한 번만 고르면 되는 학교를 로그인할 때마다 다시 물었고, 자유 입력이라 없는 학교명을 넣어도 로그인 버튼을 누르기 전까지 알 수 없었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "없는 학교명은 아예 입력되지 않게 하고, 한 번 고른 학교는 다시 묻지 않기.",
          },
          {
            icon: "UX",
            title: "",
            body: "검색 목록에서 고른 것만 확정(초성·약칭 검색). 검색 전에는 다른 학교를 노출하지 않고, 한 번 고른 학교는 기억해 다음부터는 로그인 화면으로 바로. 바꿀 때만 다시 고름.",
          },
          {
            icon: "설 계",
            title: "",
            body: "학교 선택(1단계)과 로그인(2단계)을 분리. 아이디 입력 시 영문 키보드 우선, 아이디·비밀번호 입력란은 막지 않고 버튼 활성화 조건으로만 유도, 오류를 학교·아이디·비밀번호로 구분해 안내.",
          },
        ],
        image: "/img/works/lxp-kd2.svg",
        imageCaption: "B안(2단계 분리) 최종 플로우 - 학교 검색 · 초성 검색 · 선택 확인 · 로그인 · 입력 완료",
        tradeoff:
          "처음에는 재방문 속도와 구현 단순성을 근거로 A안(한 화면)을 잠정 채택했습니다. 그런데 세션 만료와 로그아웃을 저장된 계정으로 돌아오게 바꾸자, 다시 들어오는 사람은 학교 선택을 거치지 않게 되어 A안의 근거가 사라졌습니다. 진입 경로 4개(첫 로그인·세션 만료·계정 추가·로그아웃)를 두 안 모두 같은 완성도로 다시 만들어 비교했고, 정말 처음 한 번만 남은 학교 선택은 검색 목록이 키보드에 가리지 않는 별도 단계에서 하는 편이 낫다고 보고 B안으로 바꿨습니다.",
        relatedNoteSlugs: ["lxp-reopening-a-decision"],
      },
      {
        area: "영역 3",
        areaTitle: "자동 로그인과 생체인증을 위한 권한 설정 팝업 추가",
        items: [
          {
            icon: "현황",
            title: "",
            body: "자동 로그인과 생체인증은 편하지만, 기기에 무엇이 저장되는지 사용자가 알 수 없었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "저장 범위에 따라 동의를 나눠, 사용자가 무엇을 맡기는지 알고 켜게 하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "0단계(마지막 학교·가려진 아이디, 동의 불필요) → 1단계 자동 로그인(기기 보안 저장소에 저장, 처음 켤 때 동의) → 2단계 생체인증(1단계가 켜져 있을 때만 별도 동의).",
          },
          {
            icon: "설 계",
            title: "",
            body: "'로그아웃'(세션만 종료)과 '이 기기에서 계정 삭제'(저장 정보 완전 삭제)를 구분하고, 자동 로그인을 끄면 저장 정보를 즉시 삭제하도록 정의했습니다.",
          },
        ],
        image: "/img/works/lxp-kd3.svg",
        imageCaption: "생체인증 권한 안내 · 허용 · 기기 설정 이동",
        tradeoff:
          "동의 3단계는 이번 최종 출시 범위 밖에 둔 설계안입니다. 다만 자동 로그인 유지와 저장된 계정 카드가 무엇을 기기에 남기는지는 먼저 정의해 두어야 해서, AI UX 에이전트로 시안을 점검하며 보안·개인정보 관점의 빈틈을 확인하고 처리방침 문구 초안까지 정리했습니다.",
      },
    ],
    designHighlights: [
      {
        zone: "Login",
        title: "학교 선택과 로그인을 분리",
        desc: "학교·아이디·비밀번호가 한 덩어리였던 화면을, 한 번 고른 학교는 위에 고정하고 아래에서 로그인만 하도록 나눴습니다.",
        image: "/img/works/lxp1.svg",
      },
      {
        zone: "Re-entry",
        title: "재 로그인 시에 선택한 학교 유지",
        desc: "처음엔 학교부터 고르고, 세션이 만료되면 저장된 계정 카드로, 다시 로그인할 땐 학교를 유지한 채 들어옵니다.",
        image: "/img/works/lxp2.svg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "오래 그대로 있던 화면일수록 팀 안에서는 문제가 보이지 않습니다. 화면보다 데이터와 상황을 먼저 다시 보며 '로그인 화면'이라는 질문이 '로그아웃 경로'라는 질문으로 바뀌었습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "사용자 테스트 시나리오(며칠 뒤 앱을 열었더니 로그아웃되어 있습니다. 다시 로그인해 보세요)는 설계했지만 실제 테스트는 하지 못했고, 개선 전후를 비교할 이벤트 계측도 이번 우선순위에서 빠졌습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "출시 후 문제를 찾을 때 쓴 같은 피드백 DB로 로그인 관련 불만이 줄었는지 확인합니다. 같은 루프로 스마트출석부(진행 중)와 시간표(예정) 개선을 이어 갑니다.",
      },
    ],
  },
  {
    slug: "cx-ai-chatbot",
    title: "매뉴얼을 고르게 하지 않고\n질문부터 하게 한 AI 도움말",
    subtitle: "코스모스 LXP 스마트 가이드",
    cardDesc: "챗봇과 매뉴얼 바로가기가 섞인 프로토타입을 대화 중심으로 다시 짜고, 답할 수 없는 질문은 사람에게 넘긴 AI 도움말 챗봇",
    coverImage: "/img/works/covers/cx.jpg",
    heroImage: "/img/works/cx-intro.svg",
    category: "B2C UX Service",
    client: "UBION (코스모스 LXP)",
    tags: ["UX", "AI", "Chatbot", "CSS"],
    year: "2026",
    role: "Designer (화면 재기획 · UI 디자인 · 스타일 구현)",
    keywords: "Design System · Design · Publishing · Figma",
    summary:
      "CX팀에서는 사용자가 자주 묻는 질문의 데이터를 기반으로 챗봇을 만들고자 하는 니즈가 있었고, 내부적으로 프로토타입을 제작했습니다. 프로토타입에는 '매뉴얼을 담은 챗봇'과 '매뉴얼 바로가기 모음'이 섞여 있었습니다. 사용자가 매뉴얼을 직접 읽기보다 채팅창에서 해당 메뉴로 가는 바로가기를 제시하거나 매뉴얼을 줄글이 아닌 이미지로 제공해야 하고, 장기적으로는 AI 챗봇의 기능이 고도화되어야 한다는 내부 판단에 따라 채팅 기능을 중심으로 화면을 재구성했습니다.",
    summaryImage: "/img/works/cx-summary.jpg",
    summaryDecisions: ["첫 시선을 매뉴얼 메뉴에서 질문으로", "대화는 앞으로, 답할 수 없는 질문은 사람(CX팀 소통창구)에게"],
    heroContext:
      "코스모스 LXP 안에서 동작하는 AI 도움말 챗봇입니다. CX팀의 기획안과 프로토타입을 받아 첫 화면을 다시 구성했고, 기존 React 소스에 스타일(CSS)을 직접 입혀 출시했습니다. 지금은 2개 학교에서 시범 운영 중입니다.",
    metrics: [
      { value: "17% → 24%", kind: "result", label: "첫 화면에서 질문 영역 비율", sub: "화면 높이 기준, 두 캡처에서 잰 값" },
      { value: "32% → 19%", kind: "result", label: "첫 화면에서 매뉴얼 메뉴 비율", sub: "큰 메뉴 네 줄 → 작은 2×2 빠른 가이드" },
      { value: "2개 학교", kind: "goal", label: "시범 운영 피드백 수집 중", sub: "질문부터 하는지, 사용법 문의가 줄었는지는 아직 데이터 없음" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "코스모스 LXP는 대학이 쓰는 학습 경험 플랫폼입니다. 스마트 가이드는 사용자가 머무는 화면을 알고, 투어·FAQ·매뉴얼 중 맞는 방법을 골라 답하는 AI 도움말입니다. CX팀이 기획과 프로토타입을 맡았고, 저는 2026년 9월 첫 화면 재기획과 UI 디자인, 스타일 구현을 맡았습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "프로토타입에는 '매뉴얼을 담은 챗봇'과 '매뉴얼 바로가기 모음'이 섞여 있었습니다. 처음 요청은 챗봇이었고, 사용자가 매뉴얼을 직접 읽지 않는다는 내부 판단도 있었지만, 첫 화면 아래 절반은 설명이 붙은 큰 매뉴얼 메뉴 네 줄이 차지하고 있었습니다. 또 AI가 고른 답이 맞는지, 답할 수 없는 질문인지 사용자가 알 방법이 없었습니다.",
    },
    approach: [
      { step: 1, title: "프로토타입 검토", desc: "CX팀 기획안·프로토타입에서 챗봇과 매뉴얼 모음이 경쟁하는 지점 확인" },
      { step: 2, title: "면적 재배분", desc: "질문 입력창과 많이 묻는 질문을 첫 시선에, 매뉴얼은 아래 작은 가이드로" },
      { step: 3, title: "대화 흐름", desc: "이전 대화는 아래로, 투어·매뉴얼·FAQ도 같은 채팅 패널 안에서" },
      { step: 4, title: "경계 설계", desc: "답할 수 없는 질문은 '지원하지 않는 답변'으로 밝히고 CX팀 문의로" },
      { step: 5, title: "스타일 구현", desc: "기존 React 소스에 CSS를 직접 입혀 시안과 실제 화면을 맞춤" },
    ],
    keyDecisionsIntro:
      "출시는 했지만 시범 운영 중이라, 아래 판단이 맞았는지는 아직 확인 전입니다. 결과 대신 판단의 근거를 남겼습니다.",
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "첫 시선을 매뉴얼 메뉴에서 질문으로",
        items: [
          {
            icon: "현황",
            title: "",
            body: "질문 입력창은 위에 있었지만, 그 아래 '방금 대화 이어보기'와 많이 찾는 질문, 그리고 설명이 붙은 큰 매뉴얼 메뉴 네 줄(자주 묻는 질문·화면 기능 안내·사용 매뉴얼·영상 매뉴얼)이 화면을 나눠 갖고 있었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "이 챗봇의 강점은 사용자가 머무는 화면을 알고 맞는 방법으로 답한다는 점입니다. 매뉴얼 메뉴가 챗봇과 같은 무게로 경쟁할 이유가 없었습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "질문 입력창과 '지금 많이 묻는 질문'을 위쪽 한 영역으로 묶고, 매뉴얼 메뉴는 맨 아래 2×2의 작은 '빠른 가이드 보기'로 줄였습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "화면 높이 기준으로 질문 영역은 17%에서 24%로, 매뉴얼 메뉴는 32%에서 19%로 바뀌었습니다. (프로토타입과 구현을 확인한 Figma 화면에서 잰 값)",
          },
        ],
        image: "/img/works/cx-kd1.svg",
        imageCaption: "CX팀 프로토타입과 바꾼 첫 화면 - 질문 영역과 매뉴얼 메뉴 영역의 면적 비교",
      },
      {
        area: "영역 2",
        areaTitle: "대화는 앞으로, 답할 수 없는 질문은 사람에게",
        items: [
          {
            icon: "현황",
            title: "",
            body: "'이어보기' 버튼이 위쪽에 있었고, 투어·매뉴얼·FAQ는 챗봇 밖으로 나가는 링크에 가까웠습니다. AI가 답하지 못하는 경우의 처리도 정해져 있지 않았습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "새 질문을 먼저 하게 하고, 어떤 답이든 챗봇 안에서 끝나게 하며, AI가 답할 수 없을 때는 그 사실을 숨기지 않기.",
          },
          {
            icon: "UX",
            title: "",
            body: "지난 대화를 다시 찾아볼 수는 있어도 이어서 대화할 가능성은 낮다고 보고, 이어보기 버튼 대신 아래쪽 최근 목록과 헤더의 기록 아이콘으로 옮겼습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "AI가 답할 수 없는 질문은 '지원하지 않는 답변'으로 밝히고 CX팀 문의로 넘깁니다. 투어·매뉴얼·FAQ도 모두 같은 채팅 패널 안에서 열립니다.",
          },
        ],
        imageDirection: "'지원하지 않는 답변' 안내와 CX팀 문의로 넘기는 채팅 화면 (자료 확보 후 교체)",
        tradeoff:
          "시안을 개발에 넘기는 대신, 기존 React 소스에 스타일(CSS)을 직접 입혀 구현했습니다. 시안과 실제 화면이 어긋나지 않게 하려는 선택이었습니다.",
      },
    ],
    designHighlights: [
      {
        zone: "Ask first",
        title: "질문이 첫 시선에",
        desc: "질문 입력창과 지금 많이 묻는 질문을 위쪽 파란 영역에 함께 두어, 매뉴얼을 고르기 전에 질문부터 하게 했습니다.",
        image: "/img/works/cx-intro.svg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "AI 기능의 강점이 분명할수록, 같은 화면에 그 강점과 경쟁하는 길을 두지 않는 것이 설계의 몫이었습니다. 동시에 AI가 할 수 없는 것을 밝히고 사람에게 넘기는 길도 같은 무게로 설계해야 했습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "사용자가 실제로 질문부터 하는지, 사용법 문의가 줄었는지는 아직 데이터가 없습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "2개 학교의 시범 운영 피드백을 받으면, 질문 비중과 '지원하지 않는 답변'으로 넘어간 질문을 함께 보고 이 자리에 결과를 더합니다.",
      },
    ],
  },
  {
    slug: "lxp-smart-attendance",
    title: "데스크톱 표를 그대로 줄여 쓰던 스마트출석부를,\n모바일에서 실제로 하는 일만 남긴 화면 개선안",
    subtitle: "코스모스 LXP 스마트 출석부",
    cardDesc: "데스크톱 표를 그대로 줄여 쓰던 모바일 출석부를, 교강사가 실제로 하는 일(오늘 출결 확인·수정, 학습자 현황 조회) 중심으로 다시 짠 화면 개선안",
    coverImage: "/img/works/attendance-summary.jpg",
    category: "B2C UX Service",
    client: "UBION (코스모스 LXP)",
    tags: ["UX", "Mobile App", "Redesign"],
    year: "2026",
    role: "Designer (화면 재기획 · UI 디자인 · 스타일 구현)",
    keywords: "Design System · Design · Figma",
    summaryImage: "/img/works/attendance-summary.jpg",
    summary:
      "기존 모바일 화면은 검색·버튼·설명이 첫 화면의 절반 이상을 차지해, 출결 데이터를 한눈에 파악하기 어려웠습니다. 14건의 문제를 세 원인(표를 그대로 축소, 도구가 데이터보다 먼저 노출, 모바일 주 과업 미정)으로 묶고, 교강사의 주 과업을 \"오늘 출결 확인/수정\"과 \"학습자 현황 조회\"로 정의했습니다. 이 기준으로 화면 개선안 3종(학습자 카드형, 차시 중심형, 압축 테이블형)을 만들어 비교했고, 내부 비교 리뷰를 거쳐 학습자 카드형으로 적용되게 했습니다.",
    metrics: [
      { value: "14건", kind: "result", label: "기존 화면의 문제 정리", sub: "세 가지 원인으로 묶음" },
      { value: "3종", kind: "result", label: "화면 개선안 비교", sub: "학습자 카드형 · 차시 중심형 · 압축 테이블형" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "스마트 출석부는 코스모스 LXP에서 교강사가 출결을 확인하고 처리하는 화면입니다. 모바일에서는 데스크톱 표를 그대로 줄여 쓰고 있었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "기존 모바일 화면은 검색·버튼·설명이 첫 화면의 절반 이상을 차지해, 출결 데이터를 한눈에 파악하기 어려웠습니다.",
    },
    approach: [
      { step: 1, title: "문제 정리", desc: "기존 모바일 화면의 문제 14건을 정리" },
      { step: 2, title: "원인 묶기", desc: "표를 그대로 축소 · 도구가 데이터보다 먼저 노출 · 모바일 주 과업 미정" },
      { step: 3, title: "주 과업 정의", desc: "교강사의 주 과업을 '오늘 출결 확인/수정'과 '학습자 현황 조회'로" },
      { step: 4, title: "개선안 비교", desc: "학습자 카드형 · 차시 중심형 · 압축 테이블형 3종을 만들어 비교" },
      { step: 5, title: "리뷰·적용", desc: "내부 비교 리뷰를 거쳐 학습자 카드형으로 적용" },
    ],
    keyDecisions: [
      { area: "영역 1", areaTitle: "모바일에서의 주 과업 중심으로 기능 축소하기", items: [] },
      { area: "영역 2", areaTitle: "데이터를 먼저 보이게 하기", items: [] },
      { area: "영역 3", areaTitle: "간편 출결 처리를 위해 일괄 처리 기능 및 미처리만 보기 필터 추가", items: [] },
      { area: "영역 4", areaTitle: "교수자 편의를 위해 출석처리 현황과 세부 리스트 제공하기", items: [] },
    ],
    designHighlights: [
      {
        zone: "AS-IS / TO-BE",
        title: "표 대신 학습자 카드로",
        desc: "검색·버튼이 먼저 보이던 표 화면을, 날짜와 출결 현황을 위에 두고 학습자별로 바로 처리하는 카드형으로 바꿨습니다.",
        image: "/img/works/attendance-summary.jpg",
      },
    ],
    reflection: [],
  },
  {
    slug: "global-credit-bank",
    title: "언어·결제 장벽을 넘도록 설계한\n외국인 학습자 학위 취득 플랫폼",
    subtitle: "UBION 글로벌 학점은행제",
    cardDesc: "한국어·결제 장벽 때문에 열려 있지 않던 외국인 학습자의 학위 여정을 9단계 End-to-End로 설계한 프로젝트",
    coverImage: "/img/works/covers/gcb.jpg",
    heroImage: "/img/works/gcb-intro.svg",
    category: "B2C UX Service",
    client: "UBION (글로벌 학점은행제)",
    tags: ["UX", "B2C", "i18n", "Web"],
    year: "2026",
    role: "Designer (디자인 기획·UX·디자인 시스템·퍼블리싱)",
    keywords: "UX · B2C · IA · User Journey Map · Web",
    // 아래 세 칸은 채우면 덱에 나타나고, 비어 있으면 숨겨집니다 (/portfolio-deck?guide=1 로 자리 미리보기)
    contribution: {
      team: "기획자 · 개발자 · 나(디자인 · 디자인 기획 · 퍼블리싱)",
      stages: [
        { stage: "리서치·페르소나", level: "주도" },
        { stage: "유저 저니·IA", level: "주도" },
        { stage: "권한 구조", level: "공동", note: "기획·개발과 합의" },
        { stage: "UI·디자인 시스템", level: "주도" },
        { stage: "퍼블리싱", level: "주도" },
      ],
    },
    evidence: [
      {
        source: "UBION 국내 학점은행제 운영 데이터",
        scale: "누적 수강생 15,000+",
        finding: "학위 취득 비중 70.7%, 평균 18개월로 학위 과정 자체는 이미 검증돼 있었습니다.",
        decision: "과정이 아니라 외국인에게 여는 입구(가입·결제)를 설계 대상으로",
      },
      {
        source: "국내·해외 로우 데이터 + 인터뷰",
        scale: "K-MOOC · 해외사업부 · 유학생",
        finding: "경쟁 서비스 분석과 데스크 리서치를 더해 보니 언어 · 입학 절차 · 결제 · 수료 인증 네 곳에서 반복해 막혔습니다.",
        decision: "5개 페르소나와 4대 장벽으로 정리하고, 전환을 직접 막는 언어·결제를 먼저",
      },
      {
        source: "직접 유지보수하는 국내 서비스",
        scale: "K-MOOC",
        finding: "화면은 한국어 전용이고 결제는 원화·국내 카드만 지원해, 그대로 열면 해외 학습자는 결제에서 멈출 구조였습니다.",
        decision: "거주국 기준으로 언어·결제 수단을 바꿔 보여주는 흐름 설계",
      },
    ],
    outcome: [
      {
        kind: "qualitative",
        title: "설계·핸드오프 완료, 출시는 보류",
        body: "교육부 예산 문제로 출시 일정이 미정이 되었습니다. 리서치부터 IA·디자인 시스템·퍼블리싱까지 개발에 넘길 수 있는 상태로 마쳤습니다.",
      },
      {
        kind: "plan",
        title: "출시되면 퍼널로 두 목표 확인",
        body: "가입→결제 전환율 40%, 결제 성공률 95% 목표를 단계별 퍼널로 측정해, 언어·결제 장벽을 푼 효과를 확인합니다.",
      },
    ],
    heroContext:
      "유비온 글로벌 학점은행제는 학점은행제 이수 과정과 학점 인정 절차를 한 곳에서 안내하고 신청까지 이어 주는 외국인 학습자 학위 취득 플랫폼입니다. 복잡한 학점 인정 흐름을 학습자가 헷갈리지 않고 따라갈 수 있도록 준비, 학습, 안내의 세 단계로 정보 체계를 나누고, 디자인 시스템으로 화면 전반에 일관성을 주었습니다.\n\n외국인 학습자는 서비스를 처음 알게 된 순간부터 학위를 받을 때까지 9단계를 거칩니다. 그중 어디서도 한국어나 결제 때문에 멈추지 않도록 흐름을 설계했습니다.",
    metrics: [
      {
        value: "9단계",
        kind: "result",
        label: "인지→학위 End-to-End 여정 설계",
        sub: "5개 언어 · 5종 결제수단 · 4개 사용자 티어를 하나의 흐름으로 통합 설계",
      },
      { value: "≥40%", kind: "goal", label: "가입 → 결제 전환율 증대", sub: "언어·결제 장벽 해소 기준 · 출시 후 측정 예정" },
      {
        value: "≥95%",
        kind: "goal",
        label: "글로벌 결제 성공률",
        sub: "Visa·PayPal·Alipay·WeChat·Wise 5종 연동, 거주국별 노출 · 측정 예정",
      },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "한국의 학점은행제는 국내 학습자 중심으로 운영되어, 글로벌 K-Education 수요가 급증하는데도 외국인이 온라인으로 한국 학위·학점을 취득할 경로가 사실상 없었습니다. UBION 글로벌 학점은행제는 이 공백을 채우기 위한 외국인 전용 End-to-End 학위 취득 서비스입니다.",
      domainContextExtra:
        "학위 과정 자체는 국내에서 이미 검증돼 있었습니다 - UBION 국내 학점은행제 누적 수강생 15,000+, 한국 학위 취득 비중 70.7%, 평균 취득 기간 18개월. 과제는 이 과정을 외국인에게 여는 '입구'를 새로 만드는 일이었고, 그 입구에서 가장 먼저 막힐 곳은 가입과 결제였습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "국내 서비스 구조를 그대로 열면 외국인 학습자는 네 가지 구조적 장벽에 부딪힙니다.\n\n① 언어 장벽(플랫폼이 한국어 전용이라 가입~수료 전 과정을 읽을 수 없음)\n② 입학 절차의 불투명성(학력 인정 기준·서류·기간 미명시)\n③ 결제 장벽(원화·국내 카드만 지원해 해외 결제 불가)\n④ 수료 후 인증 불확실성. 그중 ‘언어·결제’는 가입→결제 전환을 직접 가로막을 가장 큰 손실 구간으로 판단",
    },
    approach: [
      {
        step: 1,
        title: "리서치",
        desc: "국내·해외 로우 데이터, 유학생 인터뷰, 경쟁 서비스 분석으로 5개 페르소나와 4대 장벽 도출",
      },
      {
        step: 2,
        title: "유저 저니",
        desc: "인지 → 가입 → 학력 인증 → 결제 → 수강 → 학점 신청 → 학위까지 9단계 End-to-End 설계",
      },
      { step: 3, title: "IA·권한", desc: "4개 사용자 티어 권한 매트릭스 설계, 개인(B2C)·기관(B2B) 분기" },
      { step: 4, title: "기능 정의", desc: "화면별 상태(Variants)와 예외(Edge) 케이스까지 명세" },
      { step: 5, title: "i18n", desc: "다국어 설계 원칙 정립" },
    ],
    journeyImage: {
      image: "/img/works/gcb-ujm.jpg",
      caption: "9단계 End-to-End 유저 저니 맵 - 이탈 위험 구간(언어·결제) 표시",
      direction:
        "들어갈 이미지: 인지→가입→학력인증→결제→수강→학점신청→학위 9단계를 가로 타임라인으로 그린 유저 저니 맵. 단계별 사용자 감정 곡선과 이탈 위험 구간(언어·결제)을 빨강으로 강조한 Figma 보드 캡처.",
    },
    keyDecisionsIntro:
      "아래는 이 서비스를 설계하며 내린 핵심 판단들입니다. 일부는 확정한 결정이고, 일부는 더 나은 방향을 탐색하며 검토한 설계안입니다. 각 판단을 더 깊이 풀어둔 노트도 함께 연결해 두었습니다.",
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "거주국에서 쓸 수 있는 결제수단만 보여주기",
        relatedNoteSlugs: ["gcb-global-checkout-dropout"],
        items: [
          {
            icon: "현황",
            title: "",
            body: "기존 국내 서비스는 원화·국내 카드만 지원해, 해외 사용자는 마지막 결제 단계에서 막히는 구조 - 가장 큰 손실이 예상되는 구간.",
          },
          {
            icon: "목표",
            title: "",
            body: "Visa·PayPal·Alipay·WeChat·Wise 5종을 연동하되, 화면에는 거주국에서 쓸 수 있는 수단만 노출. 결제 성공률 95%+ 목표.",
          },
          {
            icon: "UX",
            title: "",
            body: "다통화 표시 + USD 환산 병기, 거주국에서 못 쓰는 수단은 숨기고 대체 수단을 강조.",
          },
          {
            icon: "설 계",
            title: "",
            body: "토큰화·3D Secure·타임아웃 통보·멱등성 키로 중복결제 방지까지 예외 흐름 정의.",
          },
        ],
        image: "/img/works/gcb-kd2.jpg",
        imageCaption:
          "결제 화면 비교 - 기존 국내 서비스 기준 원화·국내카드만 지원(좌)에서, 거주국 기준 글로벌 5종 결제수단 + 다통화 병기(우)로.",
        tradeoff:
          "기획자는 신뢰도를 위해 이용 가능한 결제수단 전체를 노출하자고 했습니다. 저는 선택의 역설 리서치와 해외 결제 최적화 사례를 근거로 선택지 과부하가 전환율을 낮춘다고 설득했고, 거주국에서 불가한 수단을 숨겨 3종 이하로 좁히는 방향으로 합의했습니다.",
      },
      {
        area: "영역 2",
        areaTitle: "한 서비스 안에서 개인 학습자와 기관(대학)을 나누기",
        relatedNoteSlugs: ["reframing-information-by-value"],
        items: [
          {
            icon: "현황",
            title: "",
            body: "개인 학습자와 기관(대학, 단체 등록·정산)은 요구가 전혀 다른데 한 서비스에 공존해야 함.",
          },
          {
            icon: "목표",
            title: "",
            body: "학습자 Free/Pro·기관 관리자·시스템 관리자 4개 티어로 권한 매트릭스 정의, 역할별 기능 분기.",
          },
          {
            icon: "UX",
            title: "",
            body: "학습자는 수강·학점 신청에 집중한 화면을, 기관(대학)은 별도 관리자 페이지에서 학생·결제·학점 관리를 하도록 분리. CSV 일괄 등록(최대 500명)·학습 모니터링·월별 인보이스 제공.",
          },
          {
            icon: "설 계",
            title: "",
            body: "이수(진도 80%+평가) → 학점 신청 → 위변조 방지 수료증까지 상태(Variants)를 중간에 빠지는 단계 없이 연결.",
          },
        ],
        image: "/img/works/gcb-kd3.jpg",
        imageCaption: "개인 학습자(외국인) 화면(좌)과 기관(대학)이 운영하는 관리자 페이지 - 학생·결제·학점 관리(우)",
        tradeoff:
          "기획자가 기관(대학)용을 별도 B2B Portal로 분리하자는 의견을 냈습니다. 저는 두 제품 간 데이터 불일치 위험과 운영 비용 증가를 근거로 반대했고, 개발자와 IA를 함께 검토해 단일 서비스 내 4개 티어 권한 분기 구조로 합의했습니다.",
      },
    ],
    designHighlights: [
      {
        zone: "Global Landing",
        title: "첫 화면에서 외국인을 위한 서비스임을 바로 알게",
        desc: "영문 헤드카피와 글로벌 학습자 이미지로, 비회원도 진입 즉시 자신을 위한 서비스임을 인지하도록 랜딩을 설계했습니다.",
        image: "/img/works/gcb1.jpg",
      },
      {
        zone: "Curriculum",
        title: "4개 전공을 카드로 나눠 고르기 쉽게",
        desc: "한국어학·경영세무·IT컴퓨터공학·한국화예술 4개 전공을 카드로 정리해, 외국인 학습자가 자신에게 맞는 학습 경로를 빠르게 고르도록 했습니다.",
        image: "/img/works/gcb2.jpg",
      },
      {
        zone: "Credit Management",
        title: "졸업까지 남은 학점과 기간을 직접 계산",
        desc: "학점 계산기·강의 계획 시뮬레이션·1:1 컨설팅 예약을 한 화면에 묶어, 졸업까지 남은 학점과 예상 기간을 스스로 그려볼 수 있게 했습니다.",
        image: "/img/works/gcb3.jpg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "글로벌 서비스는 번역으로 끝나지 않았습니다. 거주 국가에 따라 언어·결제·인증·권한이 달라져서, 다국어는 나중에 붙이는 기능이 될 수 없고 처음부터 구조에 넣어야 했습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: 'RTL 언어(아랍어·히브리어)는 1차 출시 범위에서 제외했습니다. 다만 컴포넌트는 dir="rtl"을 수용할 수 있도록 레이아웃 구조만 미리 잡아 두었습니다.',
      },
      {
        title: "다음 ITERATION",
        body: "GDPR·PIPL 등 국가별 데이터 레지던시 정책과, 학력 인증 AI OCR의 정확도를 데이터로 측정·개선해 가입 전환율을 끌어올리는 것이 다음 과제입니다.",
      },
    ],
  },
  {
    slug: "humanities-lecture",
    title: "어떤 고전으로 교체해도 작동하는\n고등학생 고전 강의 상세페이지",
    subtitle: "grecture · AI고전: 지혜의 항해",
    cardDesc: "에피소드가 바뀌어도 작동하는 8섹션 5막 보편 구조로 설계한 고등학생 고전 강의 회차 상세페이지",
    coverImage: "/img/works/covers/gracture.jpg",
    heroImage: "/img/works/gracture-intro.svg",
    category: "B2C UX Service",
    client: "ubion (grecture)",
    tags: ["UX", "B2C", "EdTech", "Web"],
    year: "2026",
    role: "UX Designer · 단독 진행",
    heroContext:
      "정식 기획서도, 기획자도 없었습니다. 콘텐츠 대본과 외부 제안서만 있는 상태에서, 디자이너가 직접 가설을 세우고 '어떤 고전으로 교체해도 작동하는' 구조를 설계했습니다.",
    metrics: [
      {
        value: "8섹션 5막",
        kind: "result",
        label: "작품 교체 가능한 보편 구조 설계",
        sub: "문학·철학·역사 3개 작품으로 교체 검증 완료",
      },
      {
        value: "65%+",
        kind: "goal",
        label: "회당 완강율",
        sub: "영상·원문·시각자료 결합 몰입형 상세 · 출시 후 측정 예정",
      },
      { value: "60%+", kind: "goal", label: "시리즈 진입율", sub: "시청 직후 NEXT·크로스 추천 트리거 · 측정 예정" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "grecture는 고등학교 B2B 구독으로 학생에게 제공되는 고전 강의 서비스입니다. 이번 과제는 신규 카테고리 ‘AI고전: 지혜의 항해’ 시리즈의 회차 상세페이지를 설계하는 것으로, 영상·원문·시각자료를 결합해 고등학생의 몰입과 완강을 끌어내는 것이 목표였습니다.",
      domainContextExtra:
        "특수한 출발점이었습니다 - 정식 기획서도, 기획자도 없었습니다. 입력은 강의 대본 1편과 외부 디자인 제안서뿐. 비즈니스 목표·KPI·페이지 구조가 모두 미정인 상태에서, 추정값과 확인 질문을 분리하며 디자이너 단독으로 가설을 픽스해 진행했습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "‘오뒷세이아 7화’ 하나만을 위한 화면을 그리면, 다음 작품이 들어올 때마다 새로 설계해야 합니다. 한 에피소드에 묶이지 않고 어떤 고전(문학·철학·역사)으로 교체해도 어색하지 않은 회차 상세페이지 구조를 만들어야 했습니다.",
    },
    approach: [
      {
        step: 1,
        title: "입력 자료 해석",
        desc: "기획서 부재 - 강의 대본·외부 제안서를 콘텐츠 입력값으로 보고 추정+확인 질문 분리",
      },
      {
        step: 2,
        title: "타겟·KPI 픽스",
        desc: "고등학생 메인 + 교사 보조 페르소나, 완강율 65%·진입율 60%·시청 4회 목표 확정",
      },
      {
        step: 3,
        title: "IA·동선",
        desc: "시리즈 › 작품 › 회차 3단계 위계, 메인→시리즈 마스터→작품 허브→회차 상세 4단계 동선",
      },
      { step: 4, title: "보편 레이아웃", desc: "8섹션 5막 구조 + 슬롯 추상화로 작품 교체 가능한 컨테이너 설계" },
      { step: 5, title: "검증·컴펌", desc: "HTML 목업 + design-critique 검증 → v2 반영 후 Figma 시안 컴펌" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "어느 에피소드에도 쓰는 8섹션 5막 구조",
        items: [
          {
            icon: "현황",
            title: "",
            body: "오뒷세이아 7화만을 위한 화면을 그리면, 새 작품이 들어올 때마다 페이지를 다시 설계해야 했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "ATTRACT→ORIENT→IMMERSE→DEEPEN→CONVERT 5막을 8개 섹션으로 펼치고, 작품별 데이터를 끼워 넣는 슬롯으로 추상화하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "시네마틱 HERO로 끌어들이고, 강사·챕터 컨텍스트 → 원문 인용 → 오늘의 인사이트 → 다음 회차 추천으로 몰입과 전환을 한 흐름에 담았습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "서양 문학·서양 철학·동양 역사 3개 작품을 같은 컨테이너에 직접 채워 넣어, 챕터·인용·원문 수가 달라도 정상 작동함을 시뮬레이션으로 검증했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "시스템 제약 안에서 회차 상세를 catalog + 컨텍스트로",
        items: [
          {
            icon: "현황",
            title: "",
            body: "grecture는 영상이 별도 플레이어 페이지에서 재생되는 구조라, 회차 상세에 영상 플레이어를 둘 수 없었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "회차 상세를 영상 ‘도착 지점’이자 시청 후 ‘회상 지점’으로 양방향 기능하는 catalog + 컨텍스트 페이지로 정의했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "5막을 회차 상세(시청 전 컨텍스트)와 플레이어 페이지(시청·전환) 두 페이지에 분산해, 시청 직후 가장 강력한 순간에 NEXT 트리거가 작동하도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "영상을 안 본 학생도 분위기를 흡수하도록 VISUAL JOURNEY(시각자료 체험존)와 ‘시리즈 › 작품 › 회차’ 브레드크럼을 보강 설계했습니다.",
          },
        ],
      },
      {
        area: "영역 3",
        areaTitle: "sub-브랜드 대신 빨강 단일 톤의 통합 카탈로그",
        items: [
          {
            icon: "현황",
            title: "",
            body: "외부 제안서는 AI고전에 골드 sub-팔레트를 권장했지만, 그러면 AI고전이 별개 브랜드처럼 보여 통합 카탈로그 인지가 약해질 위험이 있었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "grecture 전체의 시각 일관성을 우선해 다크+레드 단일 시그니처를 유지하기로 결정했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "B2B 학교 영업에서 ‘grecture 전체’의 가치를 명료하게 전달하는 것을 우선했고, 약해지는 ‘고전스러움’은 VISUAL JOURNEY 시각자료로 보완했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "대신 작품 허브에서는 작품별 컬러(블루·옥·그레이·퍼플)로 차별화해, 시리즈 안의 다양성과 위치 인지를 동시에 살렸습니다.",
          },
        ],
        tradeoff:
          "외부 제안사가 'AI고전'에 골드 팔레트를 적용해 '고전스러운' 분위기를 강조하자고 했습니다. 저는 골드 적용 시 AI고전이 grecture 카탈로그에서 별개 브랜드처럼 분리되어 B2B 학교 영업에서 '통합 플랫폼' 가치가 희석된다고 설득했습니다. 논의 끝에 grecture 시그니처(다크+레드)를 유지하고, '고전스러움'은 VISUAL JOURNEY 시각자료와 작품별 서브 컬러로 보완하는 방향으로 합의했습니다.",
      },
    ],
    designHighlights: [
      {
        zone: "HERO · 5막 흐름",
        title: "ATTRACT부터 CONVERT까지, 하나의 몰입 흐름",
        desc: "시네마틱 HERO로 끌어들여 강사·챕터 컨텍스트, 원문 인용, 오늘의 인사이트, 다음 회차 추천까지 5막을 하나의 흐름으로 설계했습니다.",
        image: "/img/works/gracture1.jpg",
      },
      {
        zone: "Universal Layout",
        title: "작품을 교체해도 작동하는 슬롯 구조",
        desc: "8섹션을 작품별 데이터 슬롯으로 추상화해, 문학·철학·역사 어떤 고전이 들어와도 같은 컨테이너에서 정상 작동하도록 했습니다.",
      },
      {
        zone: "IA · 동선",
        title: "시리즈 › 작품 › 회차 3단계 위계",
        desc: "메인 → 시리즈 마스터 → 작품 허브 → 회차 상세 4단계 동선으로, 학생이 ‘Classics 100’ 카탈로그 안에서 현재 위치를 잃지 않게 했습니다.",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "‘기획서’라는 말이 늘 정식 기획서를 뜻하지는 않는다는 걸 배웠습니다. 콘텐츠 대본과 외부 제안서만으로 시작할 때는, 추정과 확인 질문을 분리하고 가설을 명시적으로 픽스하는 것이 디자이너의 일이었습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "VISUAL JOURNEY 시각자료 체험존과 3단계 브레드크럼은 보강안으로 도출했지만, 3주 데드라인 안에 일부만 반영해 다음 사이클 과제로 남겼습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "회차 상세의 시청 전/중/완료 상태 변형과 별도 플레이어 페이지(영상 종료 시 자동재생 + 회차 strip)를 설계해, 5막 흐름을 두 페이지에 걸쳐 완성할 계획입니다.",
      },
    ],
  },
  {
    slug: "b2b-design-system",
    title: "한 번 만들어 세 제품이 함께 쓰는\n사내 최초 디자인 시스템",
    subtitle: "SDT Design System",
    cardDesc: "디자인-개발 비일관성으로 새던 반복 비용을 토큰·Atomic 컴포넌트로 잡은 사내 최초 디자인 시스템",
    coverImage: "/img/works/covers/ds.jpg",
    heroImage: "/img/works/ds-intro.svg",
    category: "B2B UX Service",
    client: "SDT Inc.",
    tags: ["Design System", "Design Token", "Publishing", "Figma"],
    keywords: "Design System · Design Token · Publishing · Figma",
    year: "2023",
    role: "Product Designer · 디자인 2인 중 1인 / 퍼블리싱 1인",
    // 아래 세 칸은 채우면 덱에 나타나고, 비어 있으면 숨겨집니다 (/portfolio-deck?guide=1 로 자리 미리보기)
    contribution: {
      team: "사수 디자이너(디자인 공동) · 개발팀",
      stages: [
        { stage: "현황 감사", level: "공동" },
        { stage: "토큰 정의", level: "공동" },
        { stage: "컴포넌트 설계", level: "공동" },
        { stage: "코드 매핑", level: "주도" },
        { stage: "퍼블리싱", level: "주도", note: "1인" },
      ],
    },
    evidence: [
      {
        source: "제품 전반 현황 감사",
        finding: "제품마다 컬러·간격·타이포 정의가 달랐고, 같은 버튼·인풋을 제품별로 다시 그리고 다시 구현하고 있었습니다.",
        decision: "색상·타이포·스페이싱·radius를 단일 토큰으로 통일",
      },
      {
        source: "핸드오프 후 되돌아온 화면",
        finding: "컴포넌트 명칭·구조가 디자인과 코드에서 달라, 넘긴 화면이 디자인·퍼블리싱 모두 다시 돌아왔습니다. 개발팀도 같은 불편을 겪고 있었습니다.",
        decision: "Figma 컴포넌트를 React/Tailwind 구조와 1:1 매핑하고 Page Template 제공",
      },
    ],
    outcome: [
      {
        kind: "qualitative",
        title: "리브랜딩과 확장을 한 번의 업데이트로",
        body: "시스템을 만든 뒤 브랜드 컬러가 Crimson → Quantum Veriperi로 바뀌었고, 기본형 UI에 컴포넌트를 계속 더하던 시점과 겹쳤습니다. 토큰 교체와 컴포넌트 정리를 v0.0.2 한 벌로 묶어 반영했습니다.",
      },
      {
        kind: "qualitative",
        title: "3개 제품이 같은 시스템으로",
        body: "SDT Cloud · DTS · AquaRack이 같은 토큰과 컴포넌트로 화면을 만들면서 제품마다 반복되던 디자인·개발 비용이 줄었습니다. 디자이너와 개발자가 같은 컴포넌트 이름으로 이야기하게 되어 핸드오프 커뮤니케이션도 짧아졌습니다.",
      },
    ],
    heroContext:
      "디자인과 퍼블리싱을 같이 하다 보니, 넘긴 화면이 코드에서 어디서 달라지는지 알게 됐고, 그 간극을 줄이기 위해 디자인 시스템을 제작하게 되었습니다. 이 작업은 사내 디자인 시스템으로 잘 자리 잡게 되어 3가지의 서비스 디자인에 활용하게 되었습니다.",
    metrics: [
      { value: "0→1", kind: "result", label: "사내 최초 디자인 시스템 구축", sub: "토큰·컴포넌트·코드 매핑까지 정립" },
      { value: "40종+", kind: "result", label: "Atomic 컴포넌트 체계", sub: "버튼·인풋·테이블·모달 등 공통 구성" },
      {
        value: "3개 제품",
        kind: "result",
        label: "같은 시스템으로 화면 제작",
        sub: "SDT Cloud · DTS · AquaRack - 다시 그리고 다시 구현하던 비용 절감",
      },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "SDT는 산업용 B2B 제품군을 빠르게 확장하고 있었지만, 프로젝트마다 폰트·컬러·간격 기준이 제각각이었습니다. 같은 버튼·인풋을 제품마다 다시 그리고 다시 구현하는 반복 비용이 쌓였고, 사내에는 기준이 될 디자인 시스템이 없었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "‘디자이너는 UI Kit을 만들지만 개발자는 쓰지 않는다’가 반복되는 상황이었습니다. 컴포넌트만 있고 디자인-개발을 잇는 토큰·핸드오프 구조가 없으면 시스템은 실제 일관성을 만들지 못한다는 게 핵심 문제였습니다.",
    },
    approach: [
      { step: 1, title: "현황 감사", desc: "제품 전반의 폰트·컬러·간격·컴포넌트 불일치 전수 감사" },
      { step: 2, title: "토큰 정의", desc: "색상·타이포·스페이싱·radius를 단일 디자인 토큰으로 통일" },
      { step: 3, title: "Atomic 구성", desc: "버튼·인풋·테이블·모달 등 Atomic 컴포넌트 40종+ 설계" },
      { step: 4, title: "코드 매핑", desc: "React/Tailwind 코드 매핑 + Page Template로 핸드오프 표준화" },
      { step: 5, title: "갱신 체계", desc: "브랜드 갱신·고객사 커스터마이징 대응 토큰 체계 구축 (v0.0.2)" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "폰트·컬러·간격을 단일 토큰으로, 바꾸면 전 제품에 번지게",
        items: [
          {
            icon: "현황",
            title: "",
            body: "제품마다 컬러·간격·타이포그래피가 다르게 정의돼 공통 기준이 없었고, 같은 컴포넌트를 제품별로 다시 구현했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "색상·타이포·스페이싱·radius를 단일 디자인 토큰으로 통일해, 토큰 하나를 바꾸면 그 토큰을 쓰는 모든 컴포넌트가 함께 바뀌게 하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "Foundation(토큰) → Atomic 컴포넌트 → Page Template 순으로 계층을 잡아, 디자이너가 매번 처음부터 그리지 않고 토큰 위에서 조립하도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "각 컴포넌트에 '쓸 때 / 쓰지 말 때' 사용 가이드를 필수로 붙여, 컴포넌트가 늘어나도 사용 기준이 흐트러지지 않게 했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "디자인과 코드의 컴포넌트 구조를 통일",
        items: [
          {
            icon: "현황",
            title: "",
            body: "디자이너와 개발자의 컴포넌트 명칭·구조가 달라, 핸드오프 과정에서 해석 오차와 반복 수정이 잦았습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "Figma 컴포넌트를 React/Tailwind 코드 구조와 1:1로 매핑해, 디자인 의도가 구현 단계에서 달라지지 않게 하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "로그인·GNB·LNB 같은 공통 Page Template을 함께 제공해, 개발팀이 화면을 매번 새로 짜지 않고 템플릿 위에서 시작하도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "퍼블리싱까지 직접 수행한 경험을 살려 디자인-코드 사이의 간극을 직접 메웠습니다.",
          },
        ],
        tradeoff:
          "Figma 파일만 공유하는 기존 핸드오프는 이미 한계를 드러내고 있었습니다. 넘긴 화면이 디자인·퍼블리싱 모두 다시 돌아왔고, 개발팀도 같은 불편을 느끼고 있어 설득할 필요 없이 방향이 맞았습니다. 그래서 파일 공유에 그치지 않고, 컴포넌트 명칭·구조를 코드와 맞춘 React/Tailwind 매핑 문서와 Page Template을 함께 만들었습니다.",
      },
      {
        area: "영역 3",
        areaTitle: "브랜드 컬러가 바뀌어도 토큰만 교체하는 리브랜딩",
        items: [
          {
            icon: "현황",
            title: "",
            body: "브랜드 컬러 변경(Crimson → Quantum Veriperi)이 발생하면, 토큰이 없을 때는 전 컴포넌트를 일일이 수정해야 했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "브랜드·고객사 변경이 와도 토큰만 교체하면 전 컴포넌트에 자동 반영되는 갱신 체계(v0.0.2) 만들기.",
          },
          {
            icon: "UX",
            title: "",
            body: "고객사별 커스터마이징 구조를 토큰 레이어로 분리해, 같은 컴포넌트를 색만 바꿔 여러 제품·고객사에 재사용하도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "이 체계를 SDT Cloud·DTS·AquaRack 3개 제품에 적용해, 제품마다 같은 컴포넌트를 다시 그리고 다시 구현하던 비용을 줄였습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Design Tokens",
        title: "색상·타이포·간격·radius 단일 토큰",
        desc: "프로젝트마다 달랐던 기준을 Figma 토큰으로 통일해, 토큰 하나를 바꾸면 이를 쓰는 모든 컴포넌트에 자동 반영되도록 설계했습니다.",
        image: "/img/works/ds1.jpg",
      },
      {
        zone: "Atomic Components",
        title: "Atomic 컴포넌트 40종+",
        desc: "버튼·인풋·테이블·모달 등 원자 단위 컴포넌트를 기반으로, 폼·카드·페이지 템플릿까지 조립식으로 쌓아 올렸습니다.",
        image: "/img/works/ds2.jpg",
      },
      {
        zone: "Handoff",
        title: "React/Tailwind 코드 매핑 + Page Template",
        desc: "Figma 컴포넌트를 코드 구조와 1:1로 매핑하고 로그인·GNB·LNB 템플릿을 제공해, 디자인-개발 핸드오프 마찰을 줄였습니다.",
        image: "/img/works/ds3.jpg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "세 제품이 같은 토큰과 컴포넌트를 계속 가져다 쓰는 걸 보며, 디자인 시스템은 만들 때보다 쓰일 때 의미가 생긴다는 걸 배웠습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "컴포넌트가 늘어날수록 '누가 어떤 기준으로 추가·승인하는가'를 문서로만 관리해, 기여·거버넌스 프로세스를 시스템화하는 것은 다음 과제로 남았습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "Design Token을 JSON으로 관리하고 Style Dictionary로 웹·모바일 토큰을 동시에 생성하는 멀티플랫폼 파이프라인으로 확장할 계획입니다.",
      },
    ],
  },
  {
    slug: "mlops-b2b-dashboard",
    heroContext:
      "양자 컴퓨팅 기업에서 초고밀도·고차원 데이터를 다루며 '기술이 복잡할수록 인터페이스는 더 단순해야 한다'는 원칙을 체화했습니다. 그 시각으로 흩어진 산업 MLOps를 한 화면에 압축했습니다.",
    title: "흩어진 장비·데이터·모델을\n하나의 노드 그래프로 잇다",
    subtitle: "SDT CLOUD",
    cardDesc: "현장 장비부터 ML 모델 배포까지, 흩어진 산업 MLOps를 노드 그래프 하나로 연결한 B2B 대시보드",
    coverImage: "/img/works/covers/cloud.jpg",
    heroImage: "/img/works/cloud-intro.svg",
    category: "B2B UX Service",
    client: "SDT Inc. (SDT CLOUD)",
    tags: ["B2B", "MLOps", "Dashboard", "Data Viz"],
    year: "2024",
    role: "Product Designer",
    keywords: "Design System · Design · Publishing · Figma",
    summaryImage: "/img/works/cloud-summary.jpg",
    summaryDecisions: [
      "흩어진 장비·데이터·모델을 하나의 노드 그래프로 (4 in 1 Mono Repo 도입에 맞춘 대시보드 IA)",
      "한 화면에서 여러 데이터를 모니터링·제어하기",
      "시스템이 복잡한 만큼 화면은 단순한 모듈형 라이트 UI로",
      "노드·차트·폼 컴포넌트 표준화한 디자인시스템 정립",
    ],
    metrics: [
      {
        value: "4 in 1",
        kind: "result",
        label: "MLOps 플랫폼 통합",
        sub: "Blokworks·Datalake·Cobiops·Stackbase 단일 뷰",
      },
      {
        value: "노드 그래프",
        kind: "result",
        label: "장비↔앱 연결을 단일 화면에",
        sub: "흩어진 장비·데이터·모델을 한 화면에서 읽히도록 재설계",
      },
      {
        value: "모듈형",
        kind: "result",
        label: "노드·차트·폼 컴포넌트 표준화",
        sub: "상태(Variants)·예외 케이스 정의 후 개발 핸드오프",
      },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "SDT CLOUD는 산업 현장에서 발생하는 복잡한 데이터를 효율적으로 활용하기 위한 MLOps 플랫폼입니다. 현장 장비에서 데이터를 수집(Blokworks)하고, 클라우드에 저장·분석(Datalake)하고, ML 모델을 학습·배포(Cobiops)해, 불량 감소·다운타임 최소화·자동화로 잇는 4in1 서비스로 구성됩니다.",
      domainContextExtra:
        "저는 양자 컴퓨팅 기업에서 초고밀도 데이터를 다뤘습니다. 그 경험에서, 시스템이 복잡할수록 상태를 한눈에 읽을 수 있어야 운영 중 실수가 줄어든다는 걸 겪었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "엔지니어·데이터 담당자는 장비 연결·데이터 가공·모델 배포를 서로 다른 영역에서 관리했고, 현장 장비와 그 데이터로 만들어진 앱이 '어떻게 연결돼 있는지'를 한 화면에서 파악할 수 없었습니다. 장비부터 앱까지 이어지는 연결을 한 화면에서 따라갈 수 있게 해야 했습니다.",
    },
    approach: [
      {
        step: 1,
        title: "도메인 이해",
        desc: "4in1 서비스(Blokworks·Datalake·Cobiops·Stackbase)와 스마트팩토리 데이터 파이프라인 학습 - 양자 컴퓨팅 기업의 고밀도 데이터 환경 경험을 가시성 설계에 적용",
      },
      { step: 2, title: "IA 설계", desc: "메인 대시보드·장비·데이터·앱·온보딩·계정으로 정보구조 정리" },
      { step: 3, title: "노드 그래프", desc: "장비↔앱 연결을 노드 그래프로 시각화, 노드 선택 시 우측 패널 전환 설계" },
      { step: 4, title: "모듈형 컴포넌트", desc: "차트·테이블·Bottom Sheet·폼을 모듈형 컴포넌트로 표준화" },
      { step: 5, title: "스펙 핸드오프", desc: "상태(Variants)·예외 케이스 정의 후 개발 핸드오프" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "흩어진 장비·데이터·모델을 하나의 노드 그래프로",
        items: [
          {
            icon: "현황",
            title: "",
            body: "장비 연결·데이터 가공·모델 배포가 서로 다른 영역에 흩어져 있어, 현장 장비와 그 데이터로 만들어진 앱의 연관성을 한눈에 파악하기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "메인 대시보드에서 장비↔앱 연결을 노드 그래프로 시각화해, 장비가 어떤 앱과 이어져 있는지 한 화면에서 따라가며 읽히게 하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "노드를 선택하면 우측 패널 내용이 해당 장비·앱 상세로 동적으로 전환되고, 더 깊은 정보는 Bottom Sheet로 단계적으로 펼치도록 설계했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "장비 구성·연결 상태를 모듈형 컴포넌트로 설계해, 현장 구성이 달라져도 같은 규칙으로 노드와 연결을 조합할 수 있게 했습니다.",
          },
        ],
        tradeoff:
          "개발팀은 노드 그래프 렌더링의 구현 복잡성을 이유로 기존 테이블 뷰 유지를 제안했습니다. 저는 테이블이 행 단위 나열이라 장비와 앱의 연결 관계를 한눈에 보여주지 못하고, 사용자가 관계를 따라가려면 여러 목록을 교차 대조해야 한다는 정보구조상의 한계를 근거로 노드 그래프의 필요성을 설득했습니다. 개발팀의 구현 부담은 노드를 모듈형 컴포넌트로 표준화하는 절충안을 함께 구체화해 합의했습니다.",
      },
      {
        area: "영역 2",
        areaTitle: "한 화면에서 여러 데이터를 모니터링·제어하기",
        items: [
          {
            icon: "현황",
            title: "",
            body: "사용자는 화학·식품·물류 항구 등 다양한 환경의 데이터를 다루는데, 차트가 흩어져 있으면 단일 화면에서 모니터링·제어가 불가능했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "필요한 데이터를 직접 골라 배치하는 ‘커스텀 가능한 차트 패널’로, 한 화면에서 다수의 데이터를 모니터링·제어하도록 설계했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "장비 상태는 테이블 + 라인 차트를 함께 배치해 수치와 추세를 동시에 보게 하고, 데이터 앱은 카드 그리드로 한눈에 관리하도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "데이터 가공 규칙은 코드 에디터 + 입력 폼으로 구성하고, 기본·입력중·에러 상태(Variants)를 정의해 작성 흐름이 끊기지 않게 했습니다.",
          },
        ],
      },
      {
        area: "영역 3",
        areaTitle: "시스템이 복잡한 만큼 화면은 단순한 모듈형 라이트 UI로",
        items: [
          {
            icon: "현황",
            title: "",
            body: "산업 데이터 화면은 정보 밀도가 높아, 모든 것을 한 번에 보여주려다 오히려 아무것도 안 읽히는 위험이 컸습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "‘시스템이 복잡할수록 화면은 단순하게’를 톤&매너 원칙으로 잡고, 흰 배경 기반 라이트 UI로 데이터 자체가 주인공이 되게 했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "Brand Blue를 강조색으로 절제해 쓰고, 상태(정상·경고·오류)는 Green·Yellow·Red 토큰으로 일관되게 표현해 시선이 핵심 신호로 먼저 가도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "컬러·Shadow를 디자인 토큰으로 정의하고 컴포넌트를 모듈화해, SDT의 다른 제품과 일관성을 유지하면서 신규 화면 제작 시간을 줄였습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Main Dashboard",
        title: "장비↔앱을 잇는 노드 그래프",
        desc: "현장 장비와 그 데이터로 만들어진 앱의 연관성을 노드 그래프로 시각화하고, 노드를 선택하면 우측 패널이 상세 정보로 전환되도록 설계했습니다.",
        image: "/img/works/cloud1.jpg",
      },
      {
        zone: "Monitoring",
        title: "장비 상태 모니터링 · 테이블 + 라인 차트",
        desc: "장비 목록 테이블과 라인 차트를 함께 배치해 수치와 추세를 한 화면에서 파악하고, 상세 정보는 Bottom Sheet로 펼치도록 했습니다.",
        image: "/img/works/cloud2.png",
      },
      {
        zone: "Data & Apps",
        title: "커스텀 차트 패널과 데이터 앱 관리",
        desc: "필요한 데이터를 골라 배치하는 커스텀 차트 패널과, 가공된 데이터로 만들어진 앱을 카드 그리드로 관리하는 화면을 설계했습니다.",
        image: "/img/works/cloud3.png",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "양자 컴퓨팅 기업에서 얻은 '기술이 복잡할수록 인터페이스는 더 단순해야 한다'는 원칙을, 정보 밀도가 높은 산업 MLOps 도메인에서 적용해 본 작업이었습니다. 화면을 단순하게 하는 것만큼, 다음에 무엇을 할지 보이게 하는 흐름이 중요했습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "태블릿·모바일 반응형은 이번 범위에서 데스크탑 우선으로 두어, 좁은 화면에서의 노드 그래프 탐색 경험은 다음 과제로 남겼습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "노드 그래프에 이상 탐지 결과를 오버레이해, 장애가 드러나기 전에 먼저 대응할 수 있는 모니터링 UX를 실험할 계획입니다.",
      },
    ],
  },
  {
    slug: "sunnano-website-renewal",
    title: "20년간 쌓인 정보를\n구조로 정리한 웹사이트 리뉴얼",
    subtitle: "SunNano",
    cardDesc: "오래 쌓여 복잡해진 썬팅필름 브랜드 사이트를 정보 구조 중심으로 개편",
    coverImage: "/img/works/covers/sunnano.jpg",
    heroImage: "/img/works/sunnano-intro.svg",
    website: "https://sunnano.co.kr/",
    category: "Web Service",
    client: "썬나노 (SunNano)",
    tags: ["Web", "Renewal", "Publishing"],
    year: "2025",
    role: "디자인 · 퍼블리싱",
    metrics: [
      {
        value: "30%↓",
        kind: "result",
        label: "기획→배포 일정 단축",
        sub: "디자인·퍼블리싱 1인 완결로 외주 커뮤니케이션 제거",
      },
      { value: "2003→2025", kind: "result", label: "노후 사이트 전면 개편", sub: "시멘틱 마크업·정보구조 재정비" },
      {
        value: "단독 수행",
        kind: "result",
        label: "디자인 100% · 퍼블리싱 100%",
        sub: "Figma → React·Tailwind·SCSS·WordPress",
      },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "썬나노는 30년 업력의 썬팅(윈도우) 필름 브랜드입니다. 다만 웹사이트는 2003년에 제작된 이후 콘텐츠가 장기간 누적되며, 시멘틱 마크업이 지켜지지 않고 정보가 흩어져 복잡해 보이는 인상을 주고 있었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        '제품 라인업·시공 사례·구매 안내가 한 화면에 과도하게 쌓여, 방문자가 "내게 맞는 필름과 다음 행동"을 빠르게 판단하기 어려웠습니다. 오래된 마크업 구조는 유지보수와 검색 노출에도 불리했습니다.',
    },
    approach: [
      { step: 1, title: "현황 진단", desc: "기존 사이트 정보·마크업 구조 분석" },
      { step: 2, title: "정보 구조", desc: "제품·사례·문의 흐름 재설계" },
      { step: 3, title: "마크업 정비", desc: "시멘틱 구조로 재구축" },
      { step: 4, title: "UI 디자인", desc: "Figma로 화면·컴포넌트 설계" },
      { step: 5, title: "퍼블리싱", desc: "React·Tailwind·SCSS·WordPress 구현" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "쌓인 정보를 '판단 흐름' 중심으로 재배치",
        items: [
          {
            icon: "현황",
            title: "",
            body: "메인에 제품·이벤트·사례·구매가 평면적으로 나열되어, 처음 방문한 사용자가 무엇부터 봐야 할지 알기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: '"필름 선택 → 사례 확인 → 견적/구매"로 이어지는 의사결정 흐름에 맞춰 화면 위계를 다시 잡기.',
          },
          {
            icon: "UX",
            title: "",
            body: "히어로에서 브랜드 메시지를 명확히 던지고, 그 아래로 제품 라인업과 대표 시공 사례를 단계적으로 노출했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "견적 문의 CTA를 흐름의 끝에 일관되게 배치해, 탐색이 행동으로 자연스럽게 이어지도록 설계했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "시멘틱 마크업으로 구조와 유지보수성 회복",
        items: [
          {
            icon: "현황",
            title: "",
            body: "오래된 마크업은 의미 없는 태그 중첩이 많아, 화면이 복잡해 보이고 수정·확장이 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "시멘틱 태그 기반으로 문서 구조를 재정의해 가독성과 유지보수성, 검색 노출 기반을 함께 확보하려 했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "제품 라인업을 탭 구조로 정리하고, 특징·투과율 비교 같은 정보를 일관된 컴포넌트로 표준화했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "디자인부터 퍼블리싱까지 단독으로 수행해, 설계 의도가 구현 단계에서 흐트러지지 않도록 일관성을 유지했습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Hero",
        title: "모든 것을 갖춘 30년 브랜드 썬나노",
        desc: "브랜드의 연혁과 신뢰를 전면에 내세운 히어로로, 첫 화면에서 핵심 메시지를 명확히 전달합니다.",
        image: "/img/works/sunnano1.png",
      },
      {
        zone: "Products & Cases",
        title: "필름 라인업을 탭으로 정리한 제품군과 대표 시공 사례",
        desc: "Signature부터 Silver까지 7개 라인업을 탭 구조로 묶고, 특징·투과율 비교를 표준 컴포넌트로 정리했습니다. 또한 공공기관·대형 건물 등 대표 시공 사례를 카드 갤러리로 구성해 브랜드 레퍼런스를 한눈에 보여줍니다.",
        image: "/img/works/sunnano2.jpg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "오래 운영된 사이트의 리뉴얼은 '새로 그리는 일'보다 '쌓인 정보를 다시 구조화하는 일'에 가깝다는 것을 체감했습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "장기간 축적된 레거시 콘텐츠를 전부 재정리하지는 못해, 일부 하위 페이지는 단계적 이관 과제로 남겼습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "정비한 시멘틱 구조를 바탕으로 검색 노출(SEO)과 견적 전환 퍼널을 데이터로 측정·개선할 계획입니다.",
      },
    ],
  },
  {
    slug: "fatima-franciscan-renewal",
    title: "오래된 수도회 사이트를\n정돈된 정보 구조로 리뉴얼",
    subtitle: "파티마의 성모 프란치스코 수녀회",
    cardDesc: "수도회 소개·사도직·교육 정보를 위계 중심으로 재정리한 웹사이트 리뉴얼",
    coverImage: "/img/works/covers/fatima.jpg",
    heroImage: "/img/works/fatima-intro.svg",
    website: "https://fof.or.kr/",
    category: "Web Service",
    client: "파티마의 성모 프란치스코 수녀회",
    tags: ["Web", "Renewal", "Publishing"],
    year: "2025",
    role: "디자인 · 퍼블리싱",
    metrics: [
      {
        value: "4개 섹션",
        kind: "result",
        label: "정보 구조 재편",
        sub: "수도회 소개·우리의 사도직·청년 사도직·함께 나눠요",
      },
      { value: "단독 수행", kind: "result", label: "디자인 100% · 퍼블리싱 100%", sub: "Figma → React·WordPress" },
      { value: "Figma→Web", kind: "result", label: "노후 사이트 전면 개편", sub: "가독성·위계 중심 재설계" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "파티마의 성모 프란치스코 수녀회의 웹사이트는 오래된 디자인과 정돈되지 않은 정보 구조로, 수도회 소개·역사·사도직·교육 정보가 일관된 위계 없이 흩어져 있었습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "방문자가 수도회의 정체성과 활동(사도직), 교육·피정 정보를 차분하게 따라 읽기 어려웠습니다. 콘텐츠의 톤과 위계가 수도회의 분위기를 충분히 담아내지 못했습니다.",
    },
    approach: [
      { step: 1, title: "현황 진단", desc: "기존 사이트 정보·톤 분석" },
      { step: 2, title: "정보 구조", desc: "4개 핵심 섹션으로 재편" },
      { step: 3, title: "톤 설정", desc: "수도회 분위기에 맞는 무드 정의" },
      { step: 4, title: "UI 디자인", desc: "Figma로 화면·타이포 위계 설계" },
      { step: 5, title: "퍼블리싱", desc: "웹 구현 (진행 중)" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "흩어진 정보를 4개 섹션 위계로 재편",
        items: [
          {
            icon: "현황",
            title: "",
            body: "수도회 소개, 역사, 사도직, 교육·피정 정보가 분산되어 있어 방문자가 전체 그림을 파악하기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "'수도회 소개 · 우리의 사도직 · 청년 사도직 · 함께 나눠요' 4개 축으로 정보를 묶어 탐색 경로를 명확히 했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "수도회 역사·교육과정 같은 긴 정보는 타임라인과 표로 정리해 차분히 읽히도록 구성했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "각 섹션의 진입 지점을 상단 내비게이션에 일관되게 노출해, 처음 방문자도 길을 잃지 않게 했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "수도회의 분위기를 담은 톤과 타이포 위계",
        items: [
          {
            icon: "현황",
            title: "",
            body: "기존 화면은 색과 장식이 과해, 수도회 특유의 고요하고 정돈된 인상을 전달하지 못했습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "여백과 절제된 색, 명확한 타이포 위계로 '고요함과 신뢰'의 톤을 화면 전반에 담기.",
          },
          {
            icon: "UX",
            title: "",
            body: "히어로에 수도회의 정신을 담은 문장을 배치해, 첫 화면에서 정체성이 전해지도록 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "사진·텍스트의 위계를 일관된 규칙으로 정리해, 콘텐츠가 늘어나도 톤이 흐트러지지 않도록 설계했습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Hero",
        title: "수도회의 정신을 담은 첫 화면",
        desc: "'고요함 중에 주님의 뜻을 찾고, 인내함 중에 덕으로 나아가며, 사랑함으로써 복음을 전하라'는 메시지를 히어로에 담았습니다.",
        image: "/img/works/fatima-hero.jpg",
      },
      {
        zone: "About ・ News",
        title: "수도회 소개 · 환영과 정체성, 수녀원 소식, 사도직 안내",
        desc: "첫 진입 이후 수도회의 정신과 정체성을 차분한 톤으로 소개하는 섹션으로 구성했습니다. 또한 수녀원 소식과 사도직 안내를 정돈된 리스트로 정리해, 필요한 정보를 빠르게 찾도록 했습니다.",
        image: "/img/works/fatima2.jpg",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "정보를 더 넣기보다 톤과 위계를 정리하는 쪽이 이 사이트에는 맞았습니다. 덜어낼수록 전하려는 말이 잘 보였습니다.",
      },
      {
        title: "진행 상황",
        body: "현재 디자인을 마치고 퍼블리싱을 진행 중이며, 콘텐츠 이관과 세부 페이지를 단계적으로 반영하고 있습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "청년 사도직 등 활동 콘텐츠를 정기적으로 업데이트할 수 있는 구조를 더해, 살아있는 사이트로 운영되도록 할 계획입니다.",
      },
    ],
  },
  {
    slug: "klairs-cosmetics-renewal",
    title: "브랜드 철학과 제품을\n한 흐름으로 잇는 글로벌 코스메틱 리뉴얼",
    subtitle: "Dear Klairs",
    cardDesc:
      "‘Positive Beauty’ 철학과 비건 제품 라인을 한 흐름으로 잇도록 재편한 글로벌 코스메틱 브랜드 사이트 리뉴얼",
    coverImage: "/img/works/covers/klairs.jpg",
    heroImage: "/img/works/klairs-intro.svg",
    category: "Web Service",
    client: "Dear Klairs",
    tags: ["Web", "Renewal", "Publishing", "Global"],
    year: "2022",
    role: "디자인 50% · 퍼블리싱 100%",
    website: "https://www.klairscosmetics.com/",
    heroContext:
      "웹에이전시에서 디자인과 퍼블리싱을 함께 맡아, 글로벌 뷰티 브랜드의 감성을 화면으로 옮기는 동시에 코드로 직접 구현했습니다.",
    metrics: [
      {
        value: "3축 스토리",
        kind: "result",
        label: "브랜드 서사 구조화",
        sub: "Positive Beauty · Across the Globe · Proven by Millions",
      },
      { value: "디자인+퍼블", kind: "result", label: "디자인 50% · 퍼블리싱 100%", sub: "Figma → 반응형 웹 직접 구현" },
      { value: "80+개국", kind: "result", label: "글로벌 브랜드 신뢰 시각화", sub: "5,400+ 매장 · 다국어 대응" },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "Dear Klairs는 ‘Positive Beauty’를 철학으로 민감 피부를 위한 비건 스킨케어를 만드는 글로벌 K-뷰티 브랜드입니다. 80여 개국에 전개되는 브랜드인 만큼, 제품과 브랜드 철학·글로벌 신뢰를 한 사이트에서 일관되게 전달하는 것이 중요했습니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "기존 사이트는 제품·브랜드 스토리·신뢰 지표가 평면적으로 흩어져, 방문자가 ‘이 브랜드가 무엇을 지향하고 왜 믿을 만한지’를 한 흐름으로 읽기 어려웠습니다. 제품 비주얼과 브랜드 이야기를 한 흐름으로 이어 읽히게 해야 했습니다.",
    },
    approach: [
      { step: 1, title: "현황 진단", desc: "기존 사이트 정보·브랜드 톤 분석" },
      { step: 2, title: "정보 구조", desc: "브랜드 스토리·제품·신뢰 지표 흐름 재설계" },
      { step: 3, title: "비주얼 톤", desc: "제품 중심의 감각적 톤·레이아웃 정의" },
      { step: 4, title: "UI 디자인", desc: "Figma로 화면·컴포넌트 설계 (디자인 50%)" },
      { step: 5, title: "퍼블리싱", desc: "반응형 웹 직접 구현 (퍼블리싱 100%)" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "흩어진 정보를 ‘철학 → 글로벌 → 증거’ 흐름으로",
        items: [
          {
            icon: "현황",
            title: "",
            body: "제품·브랜드 소개·판매 지표가 한 화면에 평면적으로 쌓여, 브랜드가 지향하는 가치가 잘 드러나지 않았습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "About 섹션을 Positive Beauty(철학) → Across the Globe(글로벌 전개) → Proven by Millions(판매 증거) 3단 서사로 재구성하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "브랜드 철학을 먼저 던지고, 80여 개국 전개와 베스트셀러 판매량을 신뢰의 근거로 이어 붙여 ‘믿을 만한 브랜드’ 인상을 단계적으로 쌓았습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "Vegan Certified 섹션을 별도로 배치해, 비건·민감 피부라는 핵심 가치를 시각적으로 증명했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "제품을 고르기 쉽게 만든 비주얼 중심 그리드",
        items: [
          {
            icon: "현황",
            title: "",
            body: "제품이 많지만 정렬·탐색 기준이 약해, 방문자가 자신에게 맞는 제품을 빠르게 찾기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "제품 비주얼과 텍스처 이미지를 함께 보여주는 카드 그리드로, 감각적이면서도 탐색이 쉬운 제품 영역 만들기.",
          },
          {
            icon: "UX",
            title: "",
            body: "호버 시 제품/텍스처 이미지가 전환되고, 카테고리(토너·세럼·크림 등)와 Best 배지로 빠른 선택을 도왔습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "헤더·푸터·다국어(UGC) 구조 등 기존 시스템을 준수하면서, 본문 영역에 새 비주얼 언어를 정의해 일관성을 유지했습니다.",
          },
        ],
      },
      {
        area: "영역 3",
        areaTitle: "디자인부터 퍼블리싱까지 혼자 이어 의도를 그대로 구현",
        items: [
          {
            icon: "현황",
            title: "",
            body: "감각적인 뷰티 비주얼은 퍼블리싱 단계에서 여백·타이포·움직임의 의도가 쉽게 손상됩니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "디자인(50%)과 퍼블리싱(100%)을 직접 이어, 시안의 여백·타이포·인터랙션이 그대로 구현되게 하기.",
          },
          {
            icon: "UX",
            title: "",
            body: "제품 슬라이더·호버 전환 등 인터랙션을 직접 구현해, 정적 시안에서는 보이지 않던 움직임의 디테일까지 챙겼습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "반응형 기준을 잡아 데스크탑·모바일에서 브랜드 톤이 일관되게 유지되도록 했습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Hero",
        title: "제품을 앞세운 히어로 슬라이더",
        desc: "비타민 젤리 클렌저 등 대표 제품을 큰 비주얼과 카피로 전면에 내세운 히어로 슬라이더로, 첫 화면에서 브랜드의 감각을 전달합니다.",
      },
      {
        zone: "Brand Story",
        title: "Positive Beauty → Across the Globe → Proven by Millions",
        desc: "브랜드 철학, 글로벌 전개, 판매 증거를 3단 서사로 이어, 방문자가 브랜드의 가치와 신뢰를 자연스럽게 따라 읽도록 구성했습니다.",
      },
      {
        zone: "Products",
        title: "비건 제품을 고르기 쉬운 카드 그리드",
        desc: "제품·텍스처 이미지와 카테고리·Best 배지를 결합한 카드 그리드로, 감각적이면서도 탐색이 쉬운 제품 영역을 설계했습니다.",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "글로벌 뷰티 브랜드 리뉴얼에서 화면을 예쁘게 다듬는 일보다 오래 걸린 건, 브랜드 철학과 신뢰의 근거를 한 흐름으로 잇는 정보 설계였습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "방대한 제품 카탈로그를 전부 새 구조로 이관하지는 못해, 일부 하위 페이지는 단계적 개편 과제로 남겼습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "다국어(영·일·러) 콘텐츠가 늘어도 톤이 흐트러지지 않도록, 제품·스토리 컴포넌트를 재사용 가능한 형태로 정리해 운영 효율을 높일 계획입니다.",
      },
    ],
  },
  {
    slug: "dts-temperature-monitoring",
    title: "실시간 온도 감지로\n현장 위험을 먼저 알리는 관제 서비스",
    subtitle: "DTS Dashboard · SDT Inc.",
    cardDesc: "광섬유 분산온도감지 데이터를 4단계 경보 위계로 시각화한 B2B 산업 관제 대시보드",
    coverImage: "/img/works/covers/dts.jpg",
    heroImage: "/img/works/dts-intro.svg",
    category: "B2B UX Service",
    client: "SDT Inc.",
    tags: ["UX", "B2B", "Dashboard", "Data Viz"],
    keywords: "UX · B2B · Dashboard · Data Viz",
    year: "2025",
    role: "Product Designer (2인 중 1인)",
    // 아래 세 칸은 채우면 덱에 나타나고, 비어 있으면 숨겨집니다 (/portfolio-deck?guide=1 로 자리 미리보기)
    contribution: {
      team: "사수 디자이너(초기 방향 · 메인 대시보드 구성) · 기획 · 영업",
      stages: [
        { stage: "IA", level: "주도" },
        { stage: "경보 색 체계", level: "주도" },
        { stage: "화면 디자인", level: "주도", note: "메인 대시보드 구성은 사수" },
        { stage: "인터랙션", level: "주도" },
        { stage: "퍼블리싱", level: "주도" },
      ],
    },
    evidence: [
      {
        source: "고객사 요구사항 문서 · RFP",
        finding: "경보 범위 설정은 기본 요구였지만, 모든 경보가 중요해 보이는 상황에서 무엇을 먼저 볼지는 정해져 있지 않았습니다.",
        decision: "정상 위에 4단계 위계를 정의하고, 기준 설정을 플로우 첫 단계로",
      },
      {
        source: "영업·기획을 통해 받은 고객 의견",
        finding: "현장 기술자는 섹션 상세를 볼 때마다 페이지를 전환해야 했고, 그때마다 지도 맥락을 놓쳤습니다.",
        decision: "지도를 벗어나지 않는 Section popup으로 드릴다운",
      },
    ],
    outcome: [
      {
        kind: "qualitative",
        title: "출시 전, 고객사 VOC 단계",
        body: "설계와 퍼블리싱까지 마쳤고, 출시 전 공공기관 고객사를 대상으로 VOC를 진행한 단계입니다.",
      },
    ],
    heroContext:
      "DTS는 분산 온도 측정(Distributed Temperature Sensing) 시스템으로, 실시간 온도 감지를 해 현장 위험을 먼저 알리는 관제 서비스입니다. 예를 들어, 큰 연기가 발생하기 전 작은 불씨로 국소적으로 온도가 상승할 경우에도 이를 빠르게 감지해 산불 같은 잠재적인 사고를 조기에 차단할 수 있습니다.\n\nSDT 디자인 시스템을 산업 관제 시스템 디자인에 확장 적용한 작업입니다. 24시간 켜 두는 관제 화면이기 때문에, 경보 색만 보고도 무엇부터 처리할지 알 수 있게 하는 것을 기준으로 삼았습니다.",
    metrics: [
      { value: "4단계", kind: "result", label: "경보 위계 색 체계화", sub: "정상 상태 위에 관심·주의·경계·심각 4단계를 전 컴포넌트에 통일" },
      { value: "5종 팝업", kind: "result", label: "맥락 유지형 Section popup", sub: "페이지 전환 없이 섹션 상세 확인" },
      {
        value: "맵 + 그래프",
        kind: "result",
        label: "위치·온도 분포 통합 뷰",
        sub: "Alert pin 맵 + Temp overview 그라데이션 바",
      },
    ],
    problemContext: {
      domain: "도메인 맥락",
      domainDetail:
        "DTS는 광섬유 케이블 기반 분산온도감지(Distributed Temperature Sensing) 시스템으로, 케이블 전 구간의 온도를 실시간으로 수집해 이상 징후를 조기에 감지합니다. SDT Inc.의 산업 고객사 현장 운영자(센터장·현장 기술자)가 24시간 상시 모니터링하는 전문가용 웹 대시보드입니다.",
      coreChallenge: "핵심 페인포인트",
      coreChallengeDetail:
        "정보가 많은 화면에서 정말 이상한 곳만 빨리 찾아야 했습니다. 모든 경보가 중요해 보일 때 무엇을 먼저 보여줄지, 한 지점에 경보가 겹칠 때 무엇부터 판단하게 할지, 지도를 벗어나지 않고 섹션 상세를 어떻게 볼지 정해야 했습니다.",
    },
    approach: [
      { step: 1, title: "기획 연계", desc: "SDT 디자인 시스템과 SDT Cloud의 UX 흐름을 관제 도메인으로 확장" },
      { step: 2, title: "IA 설계", desc: "모니터링 · 관리 현황 · 관제 서비스 시스템 순으로 정보 구조 정의" },
      { step: 3, title: "경보 색 체계", desc: "관심·주의·경계·심각 4단계 위계 색을 토큰으로 표준화" },
      { step: 4, title: "화면 디자인", desc: "맵 대시보드·온도 분포·장비 모니터링·경보 설정 설계" },
      { step: 5, title: "인터랙션·퍼블", desc: "Alert pin 모션·Section popup 정의 후 퍼블리싱 완료" },
    ],
    keyDecisions: [
      {
        area: "영역 1",
        areaTitle: "경보 4단계 색을 모든 컴포넌트에 똑같이",
        items: [
          {
            icon: "현황",
            title: "",
            body: "경보 범위 설정이 기본이지만, 모든 경보가 중요한 상황에서 무엇을 먼저 봐야 할지 우선순위를 판단하기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "정상 상태와 구분되는 관심·주의·경계·심각 4단계로 온도 경보 위계를 정의하고, 그 기준 설정을 플로우의 첫 단계로 두어 경보 기준 자체를 명확히 잡았습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "Toast Card·Alert pin·Alarm List·Connection-status 등 모든 컴포넌트에 동일한 4단계 색(관심=노랑·주의=주황·경계=주황레드·심각=레드)을 적용해, 어느 화면에서든 같은 색이 같은 단계를 뜻하게 했습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "경보 설정 화면도 같은 위계 색으로 통일하고 상태 색을 디자인 토큰으로 관리했습니다. 경보·얼럿창·팝업이 한꺼번에 떠도 단계별로 다르게 보여, 사용자가 무엇부터 처리해야 하는지 바로 알 수 있게 했습니다.",
          },
        ],
      },
      {
        area: "영역 2",
        areaTitle: "경보가 겹치면 값보다 위치를 먼저",
        items: [
          {
            icon: "현황",
            title: "",
            body: "밀접한 지점에 경보가 다량 발생할 때, 사용자가 상황을 한눈에 파악하기 어려웠습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "경보의 값과 위치 중 '경보가 발생한 지점'을 핵심 정보로 식별해 우선 노출하고, Critical-alert_top5로 위험 순위를 정리하도록 정의했습니다.",
          },
          {
            icon: "UX",
            title: "",
            body: "지도 위 Alert pin과 팝오버로 경보 유형·섹션을 안내하고, 핀이 깜빡이는 모션으로 주의를 끌었습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "핀에 생성된 경보 수(multi alarm)를 표기해, 경보가 몰린 지점이 얼마나 심각한지 숫자로 바로 보이게 했습니다.",
          },
        ],
      },
      {
        area: "영역 3",
        areaTitle: "지도를 벗어나지 않는 Section popup 드릴다운",
        items: [
          {
            icon: "현황",
            title: "",
            body: "현장 기술자는 섹션 상세를 볼 때마다 페이지를 전환해야 했고, 그 과정에서 전체 지도 맥락을 놓치는 문제가 있었습니다.",
          },
          {
            icon: "목표",
            title: "",
            body: "지도 화면을 벗어나지 않고도 섹션의 온도·거리·시간 상세를 확인할 수 있는 드릴다운 만들기.",
          },
          {
            icon: "UX",
            title: "",
            body: "Default·거리/시간·최소 정보·하단 정렬 등 5종 Section popup으로 상황별 정보량을 분기하고, Update-date 카운트다운으로 갱신 시점을 함께 보였습니다.",
          },
          {
            icon: "설 계",
            title: "",
            body: "센터장(Critical-alert_top5로 위험 순위 파악)과 현장 기술자(Section popup으로 맥락 유지) 두 역할의 동선을 분리해 화면을 설계했습니다.",
          },
        ],
      },
    ],
    designHighlights: [
      {
        zone: "Dashboard",
        title: "메인 대시보드 · 맵 + 경보 현황",
        desc: "지도 위 Alert pin으로 경보 발생 위치를 표시하고, Critical-alert_top5로 핵심 위험 순위를 함께 배치해, 어디가 가장 위험한지 지도와 목록에서 동시에 보이게 했습니다.",
        image: "/img/works/dts1.png",
      },
      {
        zone: "Sections",
        title: "온도 분포 · 그라데이션 바와 섹션 팝업",
        desc: "Temp overview 그라데이션 바(노랑→주황→레드)로 전체 온도 분포를 보여주고, 위험 구간 선택 시 Section popup으로 상세 온도·거리를 노출합니다.",
        image: "/img/works/dts2.png",
      },
      {
        zone: "Settings",
        title: "경보 설정 · 4단계 온도 범위 세팅",
        desc: "관심·주의·경계·심각 4단계 임계치를 채널마다 세팅하도록 레이아웃을 분배하고, 최소·최대치 설정과 토글·범위 추가/삭제를 지원합니다.",
        image: "/img/works/dts3.png",
      },
    ],
    reflection: [
      {
        title: "배운 것",
        body: "경보가 여러 개 겹치는 화면에서는 색이 컴포넌트마다 같아야 순서를 읽을 수 있었습니다. 그래서 4단계 색을 모든 컴포넌트에 똑같이 적용하는 것부터 정했습니다.",
      },
      {
        title: "해결하지 못한 것",
        body: "1920px 데스크탑 우선으로 설계해 모바일 대응은 범위 밖으로 남겼고, 경보 색의 색맹 접근성(색+아이콘+텍스트 3중 표기)은 일부만 적용해 대비비 검증을 다음 과제로 남겼습니다. 무엇보다 현장 운영자를 직접 관찰하지 못해, 요구사항 문서와 전달받은 의견에 기대어 설계했습니다.",
      },
      {
        title: "다음 ITERATION",
        body: "이상 탐지 알고리즘 결과를 지도·그래프에 오버레이해, 경보가 뜨기 전에 먼저 대응할 수 있는 관제 UX로 확장할 계획입니다.",
      },
    ],
  },
];

export const caseStudies = {
  research: [
    {
      category: "연구",
      categoryEn: "Research and Insight",
      items: [
        { title: "Title Title Title Title Title", date: "2024년 8월 12일" },
        { title: "Title Title Title Title Title", date: "2024년 7월 30일" },
      ],
    },
  ],
  news: [
    {
      category: "소식",
      categoryEn: "News",
      items: [
        { title: "Title Title Title Title Title", date: "2024년 8월 05일" },
        { title: "Title Title Title Title Title", date: "2024년 7월 20일" },
      ],
    },
  ],
};
