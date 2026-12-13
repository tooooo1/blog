import components from "@/components/ui";
import { getScribbles } from "@/utils/getScribbles";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { prettyCodeOptions } from "@/constants/mdx";
import { OG_BASE, RSS_ALTERNATE } from "@/utils/seo";
import { BlogPostStructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/constants/site";

interface ScribblePageProps {
  params: Promise<{ date: string }>;
}

export async function generateStaticParams() {
  const scribbles = getScribbles();
  return scribbles.map((scribble) => ({
    date: scribble.date,
  }));
}

export const generateMetadata = async ({ params }: ScribblePageProps) => {
  const { date } = await params;
  const scribbles = getScribbles();

  const scribble = scribbles.find((scribble) => scribble.date === date);
  if (!scribble) return {};

  const url = `/scribble/${scribble.date}`;
  // 사진이 있는 낙서는 사진을, 없으면 글과 같은 제목 중심 공유 이미지를 쓴다
  const ogImage =
    scribble.image ||
    `/api/og?title=${encodeURIComponent(scribble.title)}&date=${scribble.date}`;
  const description = scribble.description || "기록";

  return {
    title: scribble.title,
    description,
    alternates: { canonical: url, types: RSS_ALTERNATE },
    openGraph: {
      ...OG_BASE,
      title: scribble.title,
      description,
      type: "article",
      url,
      publishedTime: scribble.date,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: scribble.title,
      description,
      images: [ogImage],
    },
  };
};

export default async function ScribblePage({ params }: ScribblePageProps) {
  const { date } = await params;
  const scribbles = getScribbles();

  const scribble = scribbles.find((scribble) => scribble.date === date);

  if (!scribble) {
    return notFound();
  }

  const image = scribble.image
    ? new URL(scribble.image, SITE_CONFIG.url).toString()
    : `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(scribble.title)}&date=${scribble.date}`;

  return (
    <>
      <BlogPostStructuredData
        title={scribble.title}
        description={scribble.description || scribble.title}
        publishedAt={scribble.date}
        slug={scribble.date}
        tags={[]}
        image={image}
        section="scribble"
      />
      <article className="w-full max-w-2xl px-4">
        <header className="mb-8 pt-2">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight mb-4 text-[color:var(--fg)] leading-[1.35]">
            {scribble.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-[color:var(--muted)]">
            <time dateTime={scribble.date}>{scribble.formattedDate}</time>
            {scribble.description && (
              <>
                <span>·</span>
                <span>{scribble.description}</span>
              </>
            )}
          </div>
          {scribble.image ? (
            <figure className="mt-8">
              {/* Frontmatter images have unknown dimensions, so next/image cannot be used. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={scribble.image}
                alt={scribble.title}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-lg"
              />
            </figure>
          ) : null}
        </header>
        <div className="pb-20">
          <MDXRemote
            components={components}
            source={scribble.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  [rehypePrettyCode, prettyCodeOptions],
                  rehypeSlug,
                ],
              },
            }}
          />
        </div>
        <footer className="py-12 border-t border-[color:var(--border)]">
          <Link
            href="/scribble"
            transitionTypes={["nav-back"]}
            className="group inline-flex items-center gap-2 text-sm text-[color:var(--muted)] hover:text-[color:var(--fg)] transition-colors"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5"
            >
              ←
            </span>
            <span>목록으로</span>
          </Link>
        </footer>
      </article>
    </>
  );
}
