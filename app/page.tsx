import Link from "next/link";
import { getAllPosts } from "@/utils/getPosts";
import { getScribbles } from "@/utils/getScribbles";
import { PostCard } from "@/components/PostCard";
import { ScribbleCard } from "@/components/ScribbleCard";
import { SITE_CONFIG } from "@/constants/site";
import { pageMeta } from "@/utils/seo";

export const metadata = pageMeta({ path: "/" });

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between mb-2">
      <h2 className="text-sm font-semibold text-[color:var(--fg)]">{title}</h2>
      <Link
        href={href}
        transitionTypes={["nav-forward"]}
        className="text-[13px] text-[color:var(--muted)] hover:text-[color:var(--fg)] transition-colors"
      >
        전체 보기
      </Link>
    </div>
  );
}

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);
  const recentScribbles = getScribbles().slice(0, 2);

  return (
    <div className="w-full max-w-2xl px-4">
      <section className="mb-10 sm:mb-14">
        <h1 className="text-[28px] font-bold tracking-tight leading-tight">
          정충일
        </h1>
        <p className="mt-2 text-sm text-[color:var(--muted)]">웰로 개발팀</p>
        <div className="flex gap-4 mt-4 text-sm text-[color:var(--muted)]">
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
      </section>

      {recentPosts.length > 0 && (
        <section className="mb-10 sm:mb-12">
          <SectionHeader title="글" href="/blog" />
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </section>
      )}

      {recentScribbles.length > 0 && (
        <section>
          <SectionHeader title="낙서" href="/scribble" />
          {recentScribbles.map((scribble) => (
            <ScribbleCard key={scribble.date} scribble={scribble} />
          ))}
        </section>
      )}
    </div>
  );
}
