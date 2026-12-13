import { SITE_CONFIG } from "@/constants/site";

interface BlogPostStructuredDataProps {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  slug: string;
  tags: string[];
  image: string;
  /** 글은 blog, 낙서는 scribble */
  section?: "blog" | "scribble";
}

const PERSON_ID = `${SITE_CONFIG.url}/#person`;
const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_CONFIG.author.name,
  alternateName: "Chung-il Jung",
  url: SITE_CONFIG.url,
  jobTitle: "프론트엔드 개발자",
  worksFor: { "@type": "Organization", name: "웰로", url: "https://www.welfarehello.com" },
  knowsAbout: ["JavaScript", "TypeScript", "React", "React Native", "Next.js"],
  sameAs: [SITE_CONFIG.author.github, SITE_CONFIG.author.linkedin],
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebsiteStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            name: SITE_CONFIG.name,
            description: SITE_CONFIG.description,
            url: SITE_CONFIG.url,
            inLanguage: "ko-KR",
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
          },
          personNode,
        ],
      }}
    />
  );
}

export function ProfileStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfilePage",
            "@id": `${SITE_CONFIG.url}/about`,
            url: `${SITE_CONFIG.url}/about`,
            inLanguage: "ko-KR",
            mainEntity: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
          },
          personNode,
        ],
      }}
    />
  );
}

export function BlogPostStructuredData({
  title,
  description,
  publishedAt,
  updatedAt,
  slug,
  tags,
  image,
  section = "blog",
}: BlogPostStructuredDataProps) {
  const url = `${SITE_CONFIG.url}/${section}/${slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            headline: title,
            description,
            url,
            image,
            datePublished: publishedAt,
            dateModified: updatedAt || publishedAt,
            inLanguage: "ko-KR",
            // 리치 결과 검사기가 참조만으로는 이름을 못 읽는 경우가 있어 name·url을 함께 둔다
            author: { "@type": "Person", "@id": PERSON_ID, name: SITE_CONFIG.author.name, url: SITE_CONFIG.url },
            publisher: { "@id": PERSON_ID },
            ...(tags.length ? { keywords: tags.join(", ") } : {}),
            isPartOf: { "@id": WEBSITE_ID },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": url,
            },
          },
          personNode,
        ],
      }}
    />
  );
}
