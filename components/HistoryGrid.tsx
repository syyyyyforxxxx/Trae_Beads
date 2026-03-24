import { HistoryItem } from "@/types/history";
import HistoryCard from "@/components/HistoryCard";

export default function HistoryGrid({ items }: { items: HistoryItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map((item) => (
        <HistoryCard key={item.id} item={item} />
      ))}
    </div>
  );
}

