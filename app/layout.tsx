import type { Metadata } from "next";
import "./globals.css";
import HistoryHeader from "@/components/HistoryHeader";

export const metadata: Metadata = {
  title: "BeadArt Studio",
  description: "拼豆图纸生成器"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="mx-auto min-h-screen max-w-[1200px] bg-[#fdf7fa] px-6 md:px-10">
          <HistoryHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
