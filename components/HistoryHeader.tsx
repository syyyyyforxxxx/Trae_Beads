"use client";

import TopNav from "@/components/TopNav";

export default function HistoryHeader() {
  return (
    <header className="relative flex items-center py-4 md:py-6">
      <h1 className="text-xl font-semibold tracking-tight">BeadArt Studio</h1>
      <TopNav />
    </header>
  );
}

