import { ColorStat } from "@/types/pattern";

type ColorLegendProps = {
  colorStats: ColorStat[];
};

export default function ColorLegend({ colorStats }: ColorLegendProps) {
  return (
    <aside className="rounded-2xl border border-soft bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">颜色说明</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8">
        {colorStats.map((item, index) => (
          <div
            key={`${item.code}-${index}`}
            className="flex items-center gap-2 rounded-md border border-soft bg-card px-2 py-1.5"
          >
            <span
              className="inline-block h-4 w-4 flex-shrink-0 rounded border border-black/10"
              style={{ backgroundColor: item.hex }}
            />
            <div className="flex w-full items-center gap-2">
              <span className="shrink-0 text-xs font-semibold text-[#2f2733]">
                {item.code ?? "NO_CODE"}
              </span>
              <span className="ml-auto text-xs font-medium text-[#6b6170]">
                {item.count}
              </span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}