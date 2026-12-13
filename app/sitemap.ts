import { MetadataRoute } from 'next';
import { getAllPosts } from '@/utils/getPosts';
import { getScribbles } from '@/utils/getScribbles';
import { SITE_CONFIG } from '@/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const scribbles = getScribbles();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt || new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const scribbleEntries: MetadataRoute.Sitemap = scribbles.map((scribble) => ({
    url: `${SITE_CONFIG.url}/scribble/${scribble.date}`,
    lastModified: scribble.date,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // 목록 페이지는 가장 최근 글 날짜를 쓴다 — 빌드할 때마다 바뀌는 날짜는 검색엔진이 신뢰하지 않는다
  const latestPost = posts.map((p) => p.updatedAt || p.publishedAt || "").sort().at(-1);
  const latestScribble = scribbles[0]?.date;
  const latestAny = [latestPost, latestScribble].filter(Boolean).sort().at(-1);

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: latestAny,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/blog`,
      lastModified: latestPost,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/scribble`,
      lastModified: latestScribble,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...postEntries,
    ...scribbleEntries,
  ];
}
