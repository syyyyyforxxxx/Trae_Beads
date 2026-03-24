import EmptyHistoryState from "@/components/EmptyHistoryState";
import BottomCTA from "@/components/BottomCTA";
import HistoryGrid from "@/components/HistoryGrid";
import { HistoryItem } from "@/types/history";

function makeMockThumb(seed: number, label: string) {
  const hueA = (seed * 47) % 360;
  const hueB = (hueA + 40) % 360;
  const safeLabel = label.replace(/&/g, "and");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="hsl(${hueA} 70% 85%)"/>
        <stop offset="1" stop-color="hsl(${hueB} 70% 90%)"/>
      </linearGradient>
    </defs>
    <rect width="640" height="480" rx="28" fill="url(#g)"/>
    <rect x="40" y="52" width="560" height="376" rx="24" fill="rgba(255,255,255,0.65)"/>
    <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
      font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#7b6068" opacity="0.95">
      ${safeLabel}
    </text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const hasHistory = true;

const historyItems: HistoryItem[] = [
  {
    id: "h1",
    title: "Morning Bloom",
    date: "MAR 12",
    imageUrl: makeMockThumb(1, "Morning")
  },
  {
    id: "h2",
    title: "Ethereal Waves",
    date: "MAR 08",
    imageUrl: makeMockThumb(2, "Ethereal")
  },
  {
    id: "h3",
    title: "Sunlit Garden",
    date: "FEB 26",
    imageUrl: makeMockThumb(3, "Garden")
  },
  {
    id: "h4",
    title: "Velvet Nebula",
    date: "FEB 18",
    imageUrl: makeMockThumb(4, "Nebula")
  },
  {
    id: "h5",
    title: "Quiet Sakura",
    date: "FEB 03",
    imageUrl: makeMockThumb(5, "Sakura")
  },
  {
    id: "h6",
    title: "Midnight Bloom",
    date: "JAN 22",
    imageUrl: makeMockThumb(6, "Midnight")
  },
  {
    id: "h7",
    title: "Rose Atlas",
    date: "JAN 09",
    imageUrl: makeMockThumb(7, "Atlas")
  },
  {
    id: "h8",
    title: "Soft Aurora",
    date: "DEC 28",
    imageUrl: makeMockThumb(8, "Aurora")
  }
];

export default function HistoryPage() {
  const items = historyItems.slice(0, 8);

  return (
    <div className="flex min-h-[60vh] flex-col">
      <main className="flex-1 px-4 pb-8 pt-10">
        {hasHistory ? (
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="text-center">
              <h2 className="text-4xl font-semibold tracking-tight text-ink">
                拼豆图纸
              </h2>
              <p className="mt-3 text-sm text-muted">最多只能存8张图哦。</p>
            </div>

            <div className="mt-10">
              <HistoryGrid items={items} />
            </div>
          </div>
        ) : (
          <EmptyHistoryState />
        )}
      </main>

      <footer className="pb-10">
        <div className="flex items-center justify-center">
          <BottomCTA label="Studio" />
        </div>
        <div className="mt-8 text-center text-xs text-muted">
          BEADART STUDIO • THE ETHEREAL ATELIER
        </div>
      </footer>
    </div>
  );
}
