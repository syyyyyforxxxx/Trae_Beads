"use client";

import { useRouter } from "next/navigation";
import { HistoryItem } from "@/types/history";
import { createMockPattern } from "@/lib/mockData";
import { PatternSessionData } from "@/types/pattern";

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 3H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 7H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 7L8 21H16L17 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M10 11V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 11V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HistoryCard({ item }: { item: HistoryItem }) {
  const router = useRouter();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        // History 点击也需要保证 /result 能拿到数据（这里使用 mock 写入 sessionStorage）
        const SESSION_KEY = "perler_pattern_result";
        const mock = createMockPattern({ mode: "simple" });
        const sessionData: PatternSessionData = {
          grid: mock.grid,
          colorStats: mock.colorStats,
          width: mock.width,
          height: mock.height,
          mode: "simple"
        };
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
        router.push("/result");
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const SESSION_KEY = "perler_pattern_result";
          const mock = createMockPattern({ mode: "simple" });
          const sessionData: PatternSessionData = {
            grid: mock.grid,
            colorStats: mock.colorStats,
            width: mock.width,
            height: mock.height,
            mode: "simple"
          };
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
          router.push("/result");
        }
      }}
      className="group relative cursor-pointer rounded-2xl bg-white p-4 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="overflow-hidden rounded-xl bg-soft">
        {/* mock 缩略图 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-44 w-full object-cover transition duration-200 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium text-ink">{item.title}</h3>
        <p className="mt-1 text-xs text-muted">{item.date}</p>
      </div>

      <button
        type="button"
        aria-label="delete"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          // UI only (no real delete logic)
        }}
        className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg/70 text-accent shadow-sm transition hover:bg-bg"
      >
        <TrashIcon />
      </button>
    </div>
  );
}

