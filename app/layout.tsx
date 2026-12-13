import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WebsiteStructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  authors: [{ name: SITE_CONFIG.author.name }],
  creator: SITE_CONFIG.author.name,
  publisher: SITE_CONFIG.author.name,
  keywords: [...SITE_CONFIG.keywords],
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "ko_KR",
    // url은 페이지마다 지정한다 — 여기 두면 og:url이 없는 하위 페이지가 전부 홈 주소로 공유된다
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },
  // canonical도 페이지마다 지정한다 — 루트에 두면 하위 페이지로 상속돼 목록·낙서가 전부 홈의 중복으로 취급된다
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION
      ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION }
      : undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "transparent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <WebsiteStructuredData />
      </head>
      <body className="flex flex-col min-h-screen bg-white dark:bg-[#0b0b0b]">
        <ThemeProvider>
          <Header />
          <main className="flex-1 flex flex-col items-center py-12">
            {children}
          </main>
          <footer className="mt-12 text-center text-xs text-[color:var(--muted)] pb-8">
            <div className="flex justify-center gap-4 mb-4">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={SITE_CONFIG.author.github}
                className="hover:text-[color:var(--fg)] transition-colors"
              >
                GitHub
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={SITE_CONFIG.author.linkedin}
                className="hover:text-[color:var(--fg)] transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div>
              © {new Date().getFullYear()} {SITE_CONFIG.author.name}
            </div>
          </footer>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
