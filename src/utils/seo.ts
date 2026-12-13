import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

// Next 메타데이터는 얕게 병합된다. 페이지에서 alternates나 openGraph를 지정하면
// 루트 layout의 RSS 링크·og:type·site_name·locale이 통째로 사라지므로 여기서 매번 다시 채운다.
export const RSS_ALTERNATE = { "application/rss+xml": "/feed.xml" } as const;

export const OG_BASE = {
  siteName: SITE_CONFIG.name,
  locale: "ko_KR",
} as const;

interface PageMetaInput {
  path: string;
  title?: string;
  description?: string;
  image?: string;
}

export function pageMeta({ path, title, description, image }: PageMetaInput): Metadata {
  const shareTitle = title ?? SITE_CONFIG.name;
  const shareDescription = description ?? SITE_CONFIG.description;
  const images = image ? [image] : undefined;

  return {
    ...(title ? { title } : {}),
    description: shareDescription,
    alternates: { canonical: path, types: RSS_ALTERNATE },
    openGraph: {
      ...OG_BASE,
      type: "website",
      title: shareTitle,
      description: shareDescription,
      url: path,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      ...(images ? { images } : {}),
    },
  };
}
