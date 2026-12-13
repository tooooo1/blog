import Link from "next/link";

interface EntryCardProps {
  href: string;
  title: string;
  date?: string;
  dateLabel?: string;
  description?: string;
}

// 설명은 넘겨줄 때만 그린다 — 홈은 제목+날짜, 목록 페이지는 설명까지.
export function EntryCard({
  href,
  title,
  date,
  dateLabel,
  description,
}: EntryCardProps) {
  return (
    <Link
      href={href}
      transitionTypes={["nav-forward"]}
      className="group block -mx-3 px-3 py-3 rounded-lg transition-colors duration-200 hover:bg-[color:var(--hover-bg)]"
    >
      <article>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h2 className="text-base font-medium leading-normal text-[color:var(--fg)]">
            {title}
          </h2>
          {date && (
            <time
              dateTime={date}
              className="mt-0.5 sm:mt-0 shrink-0 text-xs tabular-nums text-[color:var(--muted)]"
            >
              {dateLabel ?? date}
            </time>
          )}
        </div>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-[color:var(--muted)] line-clamp-2 sm:line-clamp-1">
            {description}
          </p>
        )}
      </article>
    </Link>
  );
}
