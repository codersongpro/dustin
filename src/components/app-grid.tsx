import { Icon } from "@/components/icon";
import { formatDate, type AppSummary } from "@/lib/apps";

interface AppGridProps {
  apps: AppSummary[];
  hasError: boolean;
}

const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

// Display-only categorization for the badge on each card. Purely cosmetic —
// it does not touch the data fetched/normalized in src/lib/apps.ts.
const CATEGORY_BY_NAME: Record<string, string> = {
  한아름: "학교 업무",
  "충북 GEG": "커뮤니티",
  "세계로 무역 게임": "교육 게임",
  "NEON ESCAPE": "게임",
  "월별 행사계획": "학교 업무",
  "티처 메이커": "게임",
  TouchGame: "게임",
  "배움도시 시뮬레이터": "교육 게임",
  스포츠매니저: "게임",
  "유니콘 시티": "교육 게임",
  "VibeCoder Lab": "학습 도구",
  "우주 파이썬 탐험대": "학습 도구",
  "골든벨 퀴즈 연습": "학습 도구",
  "달려라 파이썬": "학습 도구",
  소통픽: "업무 자동화",
  유퀴즈: "학습 도구",
  보카마스터: "학습 도구",
  에듀노트: "업무 자동화",
  "여행 코스 플래너": "생활 도구",
  CutCap: "생활 도구",
  신통픽: "업무 자동화",
  "핫딜 레이더": "생활 도구",
  "AI 토론 배틀": "학습 도구",
  "초보의 웹앱 교실": "학습 도구",
  "구글 인증 교육자 Level 1 부트캠프": "연수",
  "구글 인증 교육자 Level 2 부트캠프": "연수",
  "JIAN'S UNIVERSE": "포트폴리오",
  "Bubble Semble": "교육 게임",
  모두AI: "학습 도구",
  ClassZoom: "수업 도구",
  "안전 탐험대 방탈출": "교육 게임",
  "송프로 스킬": "AI 스킬",
  "처음 만나는 Git과 GitHub": "학습 도구",
  교원길: "학교 업무",
  "Mystic Destiny": "생활 도구",
  "충북이음 AI": "생활 도구",
  "AI몬 트레이너": "연수",
  "EduRecord AI": "업무 자동화",
  스도큐: "업무 자동화",
  레디백: "수업 도구",
};
const DEFAULT_CATEGORY = "웹 앱";

export function AppGrid({ apps, hasError }: AppGridProps) {
  if (hasError) {
    return (
      <p className="status-message" role="alert">
        앱 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
      </p>
    );
  }

  if (apps.length === 0) {
    return (
      <p className="status-message">
        등록된 앱이 없습니다. 공개 저장소의 Website에 배포 주소를 등록해 주세요.
      </p>
    );
  }

  return (
    <>
      <div className="section-header">
        <p className="section-title">
          <Icon name="apps" size={18} aria-hidden="true" />
          전체 앱
        </p>
        <span className="section-count">{apps.length}개</span>
      </div>
      <section aria-label="배포된 앱" className="app-grid">
        {apps.map((app) => (
          <article className="app-card" key={app.homepage}>
            <span className="app-badge">
              <Icon name="tag" size={12} aria-hidden="true" />
              {CATEGORY_BY_NAME[app.name] ?? DEFAULT_CATEGORY}
            </span>
            <h2>{app.name}</h2>
            <p className="app-description">{app.description}</p>
            <div className="app-meta">
              <span className="app-host">{new URL(app.homepage).host}</span>
              <div className="app-dates">
                <time className="app-created" dateTime={app.createdAt} title="최초 개발일">
                  개발 {formatDate(app.createdAt)}
                </time>
                <time className="app-updated" dateTime={app.updatedAt} title="최근 업데이트일">
                  업데이트 {formatDate(app.updatedAt)}
                </time>
              </div>
            </div>
            <div className="app-links">
              <a className="primary-link" href={app.homepage} {...externalLinkProps}>
                앱 열기
                <Icon name="externalLink" size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
