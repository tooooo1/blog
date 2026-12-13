import { SITE_CONFIG } from "@/constants/site";
import { ProfileStructuredData } from "@/components/StructuredData";
import { RSS_ALTERNATE } from "@/utils/seo";
import { CareerGrid, type CareerItem } from "@/components/CareerGrid";
import { BRAND, KakaoBrainLogo, WelloLogo } from "@/components/CompanyLogos";

const AFFILIATION = "웰로 개발팀";
const INTRO = [
  "웰로에서 사람들이 필요한 정책을 일상에서 쓸 수 있도록 서비스를 만듭니다. 정책이 더 많은 사람의 삶에 도움이 되면 좋겠습니다.",
  "웹과 앱을 만들고, 기획과 백엔드 개발에도 참여합니다.",
  "일하면서 마주친 문제와 그 과정에서 알게 된 것을 이곳에 적습니다.",
] as const;
const DESCRIPTION = `${AFFILIATION} 정충일. 정책을 사람들의 일상으로 가져옵니다.`;

// 한 달 = 한 칸으로 그리므로 월이 바뀌면 다시 만든다
export const revalidate = 86400;

const ogImage = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(SITE_CONFIG.name)}`;

const EXPERIENCE: CareerItem[] = [
  {
    org: "웰로",
    logo: <WelloLogo className="h-[17px] w-auto" />,
    start: "2024-01",
    color: BRAND.wello,
    highlights: [
      { label: "웹", text: "정책·혜택·기부·커머스 서비스 웹 개발" },
      { label: "어드민", text: "지자체·입점업체·정책 운영 어드민 개발" },
      { label: "앱", text: "React Native 앱 전환, 스토어 출시와 운영 관리" },
      { label: "광고·리워드", text: "오퍼월 등 광고 SDK와 포인트 리워드 연동" },
      { label: "외부 연동", text: "토스·KB Pay·카카오뱅크 앱 안 웹뷰와 결제 연동" },
      { label: "배포·운영", text: "Kubernetes 환경의 프론트엔드 배포, Datadog·Sentry 모니터링" },
      { label: "검색", text: "SEO·GEO 대응, 구조화 데이터와 유입 분석" },
      { label: "데이터", text: "GA4·GTM 이벤트 측정 설계, BigQuery 분석" },
      { label: "기획·백엔드", text: "제품 기획과 백엔드 개발 참여" },
    ],
  },
  {
    org: "카카오브레인",
    logo: <KakaoBrainLogo className="h-[13px] w-auto" />,
    role: "프론트엔드 인턴",
    start: "2023-06",
    end: "2023-08",
    color: BRAND.kakaobrain,
  },
];

export const metadata = {
  title: "소개",
  description: DESCRIPTION,
  authors: [{ name: SITE_CONFIG.author.name }],
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
    types: RSS_ALTERNATE,
  },
  openGraph: {
    title: SITE_CONFIG.name,
    description: DESCRIPTION,
    type: "profile",
    locale: "ko_KR",
    siteName: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/about`,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: DESCRIPTION,
    images: [ogImage],
  },
};

export default function AboutPage() {
  return (
    <article className="w-full max-w-2xl px-4">
      <ProfileStructuredData />
      <header className="pt-4">
        <h1 className="text-[28px] font-bold tracking-tight leading-tight">
          정충일
        </h1>
        <p className="mt-2 text-sm text-[color:var(--muted)]">{AFFILIATION}</p>
      </header>

      <div className="mt-6 space-y-2 text-[17px] leading-[1.85]">
        {INTRO.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-sm font-semibold text-[color:var(--fg)] mb-4">
          경력
        </h2>
        <CareerGrid items={EXPERIENCE} />
      </section>

    </article>
  );
}
