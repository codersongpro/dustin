export interface GithubRepository {
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  updated_at: string;
  created_at: string;
  private: boolean;
  archived: boolean;
  fork: boolean;
}

export interface AppSummary {
  name: string;
  description: string;
  homepage: string;
  updatedAt: string;
  createdAt: string;
}

const DESCRIPTION_FALLBACK = "소개가 아직 등록되지 않았습니다";

const CURATED_METADATA: Record<
  string,
  Pick<AppSummary, "name" | "description"> & Partial<Pick<AppSummary, "homepage">>
> = {
  specialedu: {
    name: "한아름",
    description: "특별실 예약·결보강·학사일정을 한곳에서 관리하는 특수학교 업무 지원 앱",
  },
  cbgeg: {
    name: "충북 GEG",
    description: "충북 Google Educator Group과 소모임 활동을 소개하는 커뮤니티 페이지",
  },
  trade: {
    name: "세계로 무역 게임",
    description: "생산·거래·가공을 직접 체험하며 무역을 배우는 실시간 수업 게임",
  },
  neonescape: {
    name: "NEON ESCAPE",
    description: "미래 연구시설의 스테이지와 보스를 돌파하는 2D 로그라이크 게임",
  },
  calender: {
    name: "월별 행사계획",
    description: "학교의 월간 행사와 공휴일을 한눈에 관리하는 일정 웹앱",
  },
  ss: {
    name: "티처 메이커",
    description: "신규 교사의 30일 학교생활을 선택과 성장으로 풀어낸 교직 로그라이크 게임",
  },
  touchgame: {
    name: "TouchGame",
    description: "교실에서 빠르게 즐길 수 있는 터치 친화형 미니게임 60종 모음",
  },
  simcity: {
    name: "배움도시 시뮬레이터",
    description: "도시를 건설하며 사회·경제·교통·환경 개념을 배우는 교육 게임",
  },
  sportsmanager: {
    name: "스포츠매니저",
    description: "감독이 되어 선수단과 전술을 운영하고 팀을 정상으로 이끄는 스포츠 게임",
    homepage: "https://sportsmanager.vercel.app/",
  },
  stockgame: {
    name: "유니콘 시티",
    description: "회사를 경영하고 다양한 자산에 투자해 순자산을 키우는 경제 교육 게임",
    homepage: "https://stockgame-alpha.vercel.app/",
  },
  vibecoderlab: {
    name: "VibeCoder Lab",
    description: "단계별 강의와 실습으로 바이브코딩을 배우는 인터랙티브 코스웨어",
  },
  jianpython: {
    name: "우주 파이썬 탐험대",
    description: "우주 탐험 이야기와 코딩 실습으로 파이썬 기초를 배우는 학습 앱",
  },
  bookquiz: {
    name: "골든벨 퀴즈 연습",
    description: "한국 위인과 독도 이야기를 읽고 퀴즈로 복습하는 학습 앱",
  },
  jianpython2: {
    name: "달려라 파이썬",
    description: "영상·코딩 실습·미니게임으로 파이썬을 단계별로 익히는 학습 앱",
  },
  sotong: {
    name: "소통픽",
    description: "충북 소통메신저에서 수신 대상을 빠르게 선택하도록 돕는 자동화 도구",
  },
  youquiz: {
    name: "유퀴즈",
    description: "유튜브 공개 영상을 영어 학습용 퀴즈로 바꿔주는 가족용 학습 웹앱",
  },
  vocamaster: {
    name: "보카마스터",
    description: "원하는 단어 목록으로 인쇄용 어휘 학습지를 자동으로 만들어주는 영단어 학습 도구",
  },
  edunote: {
    name: "에듀노트",
    description: "학생기록·교무 업무·수업자료 작성을 돕는 교사용 AI 어시스턴트",
  },
  travel: {
    name: "여행 코스 플래너",
    description: "예산과 테마를 고르면 식당·액티비티·숙소를 날짜별 동선으로 짜주는 여행 계획 웹앱",
  },
  mvedit: {
    name: "CutCap",
    description: "설치·로그인 없이 브라우저에서 영상을 자르고 이어 붙여 원하는 용량·화면비로 내보내는 영상 편집기",
    homepage: "https://cutcap.vercel.app",
  },
  susin: {
    name: "신통픽",
    description:
      "에듀파인 수신그룹 등록과 소통메신저 수신자 선택을 한 번에 처리하는 충북 교사용 자동화 프로그램",
    homepage: "https://stpick.vercel.app",
  },
  jiggu: {
    name: "핫딜 레이더",
    description: "해외 쇼핑몰 세일 상품을 실시간으로 스캔해 원가와 관세까지 계산해주는 가족용 해외 소싱 도우미",
    homepage: "https://ziggu.vercel.app",
  },
  chobo: {
    name: "초보의 웹앱 교실",
    description: "Git부터 배포·데이터베이스·로그인까지 비개발자가 직접 웹앱을 만들어 보는 실습형 교실",
  },
  gcelv1: {
    name: "구글 인증 교육자 Level 1 부트캠프",
    description: "시나리오 실습과 문제 풀이로 구글 인증 교육자 Level 1 시험을 준비하는 연수용 코스웨어 (연수 참여자 전용)",
  },
  gcelv2: {
    name: "구글 인증 교육자 Level 2 부트캠프",
    description: "객관식·실습 시험에 맞춘 시나리오 실습으로 구글 인증 교육자 Level 2를 준비하는 연수용 코스웨어 (연수 참여자 전용)",
  },
  jian: {
    name: "JIAN'S UNIVERSE",
    description: "글·그림·과학·음악·발레까지 아이의 생각과 작품을 모은 작은 디지털 전시관",
  },
  mathgame: {
    name: "Bubble Semble",
    description: "최대 10명이 같은 맵에서 버블을 모으며 함께 수학 스테이지를 돌파하는 협동 아케이드 게임",
  },
  modooai: {
    name: "모두AI",
    description: "어린이부터 어르신까지 수업 코드로 함께하거나 혼자 단계별로 AI 활용을 배우는 입문 코스웨어",
  },
  mouse: {
    name: "ClassZoom",
    description: "화면 캡처·라이브 줌·마우스 하이라이트·드로잉·녹화를 위젯 하나로 쓰는 전자칠판 수업용 무료 프로그램",
  },
  safe: {
    name: "안전 탐험대 방탈출",
    description: "현장체험학습·수학여행 전에 안전 수칙을 방탈출 게임으로 익히는 초등 안전교육 앱",
  },
};

// 이 목록 페이지 자체처럼 앱 카드로 보여줄 필요가 없는 저장소.
const HIDDEN_REPOSITORIES = new Set(["dustin"]);

// GitHub 저장소 없이 외부 플랫폼(Google AI Studio 등)에 배포된 앱.
// GitHub 목록과 합쳐 최근 업데이트 순으로 정렬해 보여준다.
export const EXTERNAL_APPS: AppSummary[] = [
  {
    name: "AI 토론 배틀",
    description:
      "세종대왕·셜록 홈즈·피노키오 등 AI 인물과 3라운드 토론하며 주장·근거·반론·태도를 실시간 채점받는 토론 연습 앱",
    homepage: "https://aitoron.ai.studio",
    updatedAt: "2026-11-05T00:00:00Z",
    createdAt: "2026-11-05T00:00:00Z",
  },
  {
    name: "송프로 스킬",
    description: "학생부 문장부터 여행 계획까지 Claude·ChatGPT·Gemini에 붙여 넣어 바로 쓰는 학교·일상용 AI 스킬 모음",
    homepage: "https://skill.songpro.app",
    updatedAt: "2026-12-09T03:48:53Z",
    createdAt: "2026-12-08T03:31:25Z",
  },
  {
    name: "처음 만나는 Git과 GitHub",
    description: "비개발자와 바이브코딩 입문자를 위해 저장·버전 관리·협업 개념을 체험과 퀴즈로 풀어낸 안내서",
    homepage: "https://songpro-git-github-guide.vercel.app",
    updatedAt: "2026-12-08T02:42:47Z",
    createdAt: "2026-12-08T02:42:33Z",
  },
  {
    name: "교원길",
    description: "충북 교사의 인사 관련 업무와 절차를 안내하는 교사 인사 도우미",
    homepage: "https://sj-pi-ten.vercel.app",
    updatedAt: "2026-12-08T06:18:45Z",
    createdAt: "2026-10-21T03:43:09Z",
  },
  {
    name: "Mystic Destiny",
    description: "사주·점성술·수비학·타로·주역을 한 번에 풀어 보는 AI 운세 상담 앱",
    homepage: "https://destiny.songpro.app",
    updatedAt: "2026-12-09T08:23:12Z",
    createdAt: "2026-04-30T04:20:34Z",
  },
  {
    name: "충북이음 AI",
    description: "공지 글을 붙여 넣으면 날짜·전화번호·할 일만 골라 쉽게 정리해 주는 안내 도구",
    homepage: "https://cbeum.vercel.app",
    updatedAt: "2026-08-25T03:51:09Z",
    createdAt: "2026-08-25T00:40:33Z",
  },
  {
    name: "AI몬 트레이너",
    description: "충북GEG × 메이커교사 연구회가 함께한, AI몬을 키워 교육 현장 미션에 도전하는 게임형 AI 연수",
    homepage: "https://aibattle-three.vercel.app",
    updatedAt: "2026-06-23T06:21:08Z",
    createdAt: "2026-04-30T03:43:10Z",
  },
  {
    name: "EduRecord AI",
    description: "학교급과 영역을 고르면 기재요령에 맞는 학생부 문장 예시를 만들어 주는 생기부 기재 도우미",
    homepage: "https://recordai-flax.vercel.app",
    updatedAt: "2026-06-23T01:54:59Z",
    createdAt: "2026-05-06T02:21:32Z",
  },
  {
    name: "스도큐",
    description: "참고 공문이나 HWPX 양식을 넣으면 편람 규칙에 맞춰 공문·계획서를 쓰고 양식 칸을 채워 주는 공문서 AI",
    homepage: "https://sdocu.vercel.app",
    updatedAt: "2026-05-21T12:53:31Z",
    createdAt: "2026-04-30T03:53:28Z",
  },
  {
    name: "레디백",
    description: "활동지·평가지·기초학력 자료·퀴즈를 학생용과 정답지로 함께 만들어 주는 수업 디자인 가방",
    homepage: "https://readybag.vercel.app",
    updatedAt: "2026-05-20T00:20:46Z",
    createdAt: "2026-04-30T04:17:56Z",
  },
];

export function mergeExternalApps(apps: AppSummary[]): AppSummary[] {
  return [...apps, ...EXTERNAL_APPS.filter((app) => isPublicWebUrl(app.homepage))].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

export function formatDate(updatedAt: string): string {
  return updatedAt.slice(0, 10).replaceAll("-", ".");
}

export function isPublicWebUrl(value: string | null): value is string {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function normalizeApps(repositories: GithubRepository[]): AppSummary[] {
  return repositories
    .filter(
      (repository) =>
        !repository.private &&
        !repository.archived &&
        !repository.fork &&
        !HIDDEN_REPOSITORIES.has(repository.name) &&
        isPublicWebUrl(repository.homepage),
    )
    .map((repository) => {
      const metadata = CURATED_METADATA[repository.name];

      return {
        name: metadata?.name || repository.name,
        description:
          metadata?.description || repository.description || DESCRIPTION_FALLBACK,
        homepage: metadata?.homepage || (repository.homepage as string),
        updatedAt: repository.updated_at,
        createdAt: repository.created_at,
      };
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getApps(): Promise<AppSummary[]> {
  const response = await fetch(
    "https://api.github.com/users/codersongpro/repos?type=owner&sort=updated&per_page=100",
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error("GitHub repository request failed");
  }

  const repositories = (await response.json()) as GithubRepository[];
  return mergeExternalApps(normalizeApps(repositories));
}
