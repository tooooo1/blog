import { getScribbles } from "@/utils/getScribbles";
import { ScribbleCard } from "@/components/ScribbleCard";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/utils/seo";

export const metadata = pageMeta({
  path: "/scribble",
  title: "낙서",
  description: "정충일의 짧은 글",
  image: `/api/og?title=${encodeURIComponent("낙서")}`,
});

export default function ScribblePage() {
  const scribbles = getScribbles();

  return (
    <div className="w-full max-w-2xl px-4">
      <PageHeader title="낙서" />

      <section>
        {scribbles.length > 0 ? (
          <div>
            {scribbles.map((scribble) => (
              <ScribbleCard key={scribble.date} scribble={scribble} showDescription />
            ))}
          </div>
        ) : (
          <p className="text-[color:var(--muted)] text-center py-12">
            아직 작성된 낙서가 없습니다.
          </p>
        )}
      </section>
    </div>
  );
}
