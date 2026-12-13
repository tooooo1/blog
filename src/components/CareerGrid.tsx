// 경력을 한 달 = 한 칸으로 보여 준다.
// 그리드는 장식이므로 스크린리더에서는 숨기고, 회사·기간은 아래 텍스트로 읽힌다.

import type { ReactNode } from "react";

export interface CareerItem {
  org: string;
  /** 회사명 대신 보일 로고. 로고 안에 aria-label로 이름이 들어 있다 */
  logo?: ReactNode;
  role?: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, 없으면 현재 */
  end?: string;
  /** 칸 색. 회사 로고 색을 쓴다 */
  color: string;
  /** 그 회사에서 맡은 영역 */
  highlights?: { label: string; text: string }[];
}

const toIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

const fmt = (ym: string) => ym.replace("-", ".");

function currentMonthKST(now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(now);
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  return `${y}-${m}`;
}

export function CareerGrid({ items, now = new Date() }: { items: CareerItem[]; now?: Date }) {
  const nowIdx = toIndex(currentMonthKST(now));
  const first = Math.min(...items.map((i) => toIndex(i.start)));
  const months = Array.from({ length: nowIdx - first + 1 }, (_, k) => first + k);

  const itemAt = (idx: number) =>
    items.find((i) => idx >= toIndex(i.start) && idx <= (i.end ? toIndex(i.end) : nowIdx));

  return (
    <div>
      <div aria-hidden="true">
        <div className="flex gap-[2px]">
          {months.map((idx) => {
            const item = itemAt(idx);
            const isNow = idx === nowIdx && item && !item.end;
            return (
              <span
                key={idx}
                // 이번 달은 비워 두면 '끝난' 것처럼 읽힌다 — 같은 색으로 채우고 천천히 숨 쉬게 해 진행 중임을 보인다
                className={`flex-1 h-3 sm:h-3.5 rounded-[1px] ${
                  item ? (isNow ? "career-now" : "") : "bg-neutral-200 dark:bg-neutral-800"
                }`}
                style={item ? { backgroundColor: item.color } : undefined}
              />
            );
          })}
        </div>
        <div className="relative h-5 mt-1.5 text-[11px] tabular-nums text-[color:var(--muted)]">
          {months.map((idx, k) =>
            k === 0 || idx % 12 === 0 ? (
              <span
                key={idx}
                className="absolute top-0"
                style={{ left: `${(k / months.length) * 100}%` }}
              >
                {Math.floor(idx / 12)}
              </span>
            ) : null,
          )}
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item.org}
            className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6"
          >
            <span className="flex items-center gap-2 text-base text-[color:var(--fg)]">
              {item.logo ?? item.org}
              {item.role ? (
                <span className="text-sm text-[color:var(--muted)]">{item.role}</span>
              ) : null}
            </span>
            <span className="mt-1 sm:mt-0 text-xs tabular-nums text-[color:var(--muted)]">
              {fmt(item.start)} – {item.end ? fmt(item.end) : "현재"}
            </span>
            {item.highlights?.length ? (
              <ul className="sm:basis-full mt-3 mb-2 space-y-2 border-l border-[color:var(--border)] pl-4">
                {item.highlights.map((h) => (
                  <li
                    key={h.text}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 text-sm leading-relaxed"
                  >
                    <span className="sm:w-20 shrink-0 text-[13px] text-[color:var(--muted)]">
                      {h.label}
                    </span>
                    <span className="text-[color:var(--fg)]">{h.text}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
