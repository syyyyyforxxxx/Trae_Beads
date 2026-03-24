import { PatternMode } from "@/types/pattern";
import clsx from "clsx";

const modeDetails: {
  id: PatternMode;
  title: string;
  description: string;
}[] = [
  {
    id: "clean",
    title: "简洁模式",
    description: "颜色更少，色块更大，更容易制作"
  },
  {
    id: "balanced",
    title: "平衡模式",
    description: "在还原度与可制作性之间取得平衡"
  },
  {
    id: "detailed",
    title: "细节模式",
    description: "保留更多细节，更接近原图"
  }
];

type ModeSelectorProps = {
  mode: PatternMode;
  setMode: (mode: PatternMode) => void;
};

export default function ModeSelector({ mode, setMode }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {modeDetails.map((detail) => (
        <button
          key={detail.id}
          type="button"
          onClick={() => setMode(detail.id)}
          className={clsx(
            "rounded-xl border-2 bg-card p-4 text-left shadow-sm transition-all hover:border-accent/60",
            {
              "border-accent shadow-lg": mode === detail.id,
              "border-transparent": mode !== detail.id
            }
          )}
        >
          <p className="font-semibold text-ink">{detail.title}</p>
          <p className="mt-1 text-xs text-muted">{detail.description}</p>
        </button>
      ))}
    </div>
  );
}
