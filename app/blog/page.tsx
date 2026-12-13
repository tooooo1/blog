import { getAllPosts } from "@/utils/getPosts";
import { PostCard } from "@/components/PostCard";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/utils/seo";

const DESCRIPTION = "정충일의 기술 글";

export const metadata = pageMeta({
  path: "/blog",
  title: "블로그",
  description: DESCRIPTION,
  image: `/api/og?title=${encodeURIComponent("블로그")}`,
});

// 카테고리 필터 UI는 없지만, 카테고리 페이지는 주소 유지를 위해 남긴다.
export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="w-full max-w-2xl px-4">
      <PageHeader title="블로그" />

      <section>
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard key={post.slug} post={post} showDescription />
          ))
        ) : (
          <p className="text-[color:var(--muted)] text-center py-12">
            아직 작성된 글이 없습니다.
          </p>
        )}
      </section>
    </div>
  );
}
