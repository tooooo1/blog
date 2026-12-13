export const SITE_CONFIG = {
  name: "정충일",
  description: "웰로 개발팀 정충일. 정책 서비스를 만들며 배운 것을 적습니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tooo1.vercel.app",
  author: {
    name: "정충일",
    github: process.env.NEXT_PUBLIC_AUTHOR_GITHUB ?? "https://github.com/tooooo1",
    linkedin: process.env.NEXT_PUBLIC_AUTHOR_LINKEDIN ?? "https://www.linkedin.com/in/tooo1",
  },
  keywords: ["프론트엔드", "JavaScript", "TypeScript", "React", "React Native", "Next.js"],
} as const;
