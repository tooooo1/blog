import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Post } from "@/types/blog";

export function getAllPosts(): Post[] {
  const postsDir = path.join(process.cwd(), "src", "posts");

  if (!fs.existsSync(postsDir)) {
    return [];
  }

  const files = fs.readdirSync(postsDir).filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const filePath = path.join(postsDir, file);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug: file.replace(/\.mdx$/, ""),
      category: data.category || "general",
      title: data.title || "",
      description: data.description || "",
      content,
      tags: data.tags || [],
      publishedAt: data.publishedAt,
      updatedAt: data.updatedAt,
    };
  });

  return posts.sort((a, b) => {
    if (!a.publishedAt) return 1;
    if (!b.publishedAt) return -1;
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug) || null;
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getCategories(): string[] {
  const posts = getAllPosts();
  const categories = new Set(posts.map((post) => post.category));
  return Array.from(categories);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// 목록용 짧은 날짜(2026.10.08). 숫자 폭이 같아야 오른쪽 정렬된 날짜 열이 흔들리지 않는다
export function formatDotDate(dateString: string): string {
  const [y, m, d] = dateString.slice(0, 10).split("-");
  return `${y}.${m}.${d}`;
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function isRecentlyPublished(dateString: string, days = 10): boolean {
  const publishedMs = new Date(dateString).getTime();
  return Date.now() - publishedMs < days * 24 * 60 * 60 * 1000;
}
