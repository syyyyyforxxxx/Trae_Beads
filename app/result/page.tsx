"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ColorLegend from "@/components/ColorLegend";
import PatternGrid from "@/components/PatternGrid";
import { PatternSessionData } from "@/types/pattern";

const SESSION_KEY = "perler_pattern_result";

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<PatternSessionData | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as PatternSessionData;
      if (!parsed?.grid || !parsed?.colorStats) return;
      setData(parsed);
    } catch {
      // 忽略解析错误，走空状态
    }
  }, []);

  const totalBeads = data ? data.width * data.height : 0;

  return (
    <main className="space-y-10 pb-8">
      <section className="grid items-center gap-10 lg:grid-cols-[560px_1fr]">
        <div className="rounded-2xl border border-soft bg-card p-3 shadow-md">
          <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-white">
            {data ? (
              <PatternGrid grid={data.grid} cellSize={10} showChrome={false} />
            ) : (
              <div className="px-6 text-center">
                <p className="text-sm text-muted">暂无可用图纸数据</p>
                <p className="mt-2 text-xs text-muted">请先在首页生成拼豆图纸</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-5xl font-semibold tracking-tight text-ink">
              你的作品已准备好
            </h2>
            <p className="mt-3 text-sm text-muted">下面图纸可用于拼豆制作。</p>
          </div>

          <div className="grid max-w-[460px] grid-cols-2 gap-4">
            <div className="rounded-xl bg-card p-5 shadow-sm">
              <p className="text-xs text-muted">颜色总数</p>
              <p className="mt-2 text-3xl font-semibold">
                {data ? data.colorStats.length : "—"}
              </p>
            </div>
            <div className="rounded-xl bg-card p-5 shadow-sm">
              <p className="text-xs text-muted">豆子总数</p>
              <p className="mt-2 text-3xl font-semibold">
                {data ? totalBeads.toLocaleString() : "—"}
              </p>
            </div>
          </div>

          {data ? (
            <button
              type="button"
              className="w-full max-w-[520px] rounded-xl bg-accent px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-accent/90"
            >
              下载图纸
            </button>
          ) : (
            <button
              type="button"
              onClick={() => router.push("/")}
              className="w-full max-w-[520px] rounded-xl bg-accent px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-accent/90"
            >
              返回 Studio
            </button>
          )}
        </div>
      </section>

      {data ? (
        <section className="rounded-2xl border border-soft bg-card p-6 shadow-sm">
          <ColorLegend colorStats={data.colorStats} />
        </section>
      ) : null}
    </main>
  );
}
