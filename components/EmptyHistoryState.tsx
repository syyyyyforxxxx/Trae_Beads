"use client";

import Link from "next/link";

export default function EmptyHistoryState() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4">
      <div className="flex flex-col items-center pt-10">
        <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-2xl bg-white shadow-md">
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 28.8C10 18 18 10 28 10C38 10 46 18 46 28.8C46 39.6 38 47 28 47C18 47 10 39.6 10 28.8Z"
              fill="#F6EEE9"
            />
            <path
              d="M19 31.5L27 23.5L35 31.5"
              stroke="#7B6068"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M27 23.5V38"
              stroke="#7B6068"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M16.5 19.5H37.5"
              stroke="#7B6068"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h2 className="text-3xl font-semibold tracking-tight text-ink">
          还没有历史图纸哦
        </h2>
        <p className="mt-3 text-sm text-muted">快去工作台生成吧！</p>

        <div className="mt-10 w-full max-w-[420px]">
          <Link
            href="/"
            className="flex h-12 w-full items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-white shadow-md transition hover:bg-accent/90"
          >
            Studio
          </Link>
        </div>
      </div>
    </div>
  );
}

