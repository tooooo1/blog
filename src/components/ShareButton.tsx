"use client";

import { useState } from "react";

interface ShareButtonProps {
  title: string;
  url: string;
}

export function ShareButton({ title, url }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // 사용자가 취소했거나 미지원 — 클립보드 폴백으로 진행
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 접근 불가 — 조용히 무시
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={copied ? "링크가 복사됨" : "공유"}
      title={copied ? "링크가 복사됨" : "공유"}
      className="ml-auto -mr-2 inline-flex items-center justify-center gap-1 min-w-9 h-9 px-2 rounded-full text-[color:var(--muted)] hover:text-[color:var(--fg)] hover:bg-[color:var(--hover-bg)] transition-colors"
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
      {copied && <span className="text-xs">복사됨</span>}
    </button>
  );
}
