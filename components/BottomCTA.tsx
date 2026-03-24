import Link from "next/link";

export default function BottomCTA({ label = "Studio" }: { label?: string }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[520px] px-4">
        <Link
          href="/"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-white shadow-md transition hover:bg-accent/90"
        >
          <span>{label}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

