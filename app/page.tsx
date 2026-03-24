"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ModeSelector from "@/components/ModeSelector";
import PreviewPanel from "@/components/PreviewPanel";
import UploadBox from "@/components/UploadBox";
import Button from "@/components/UploadBox";
import { generatePattern } from "@/lib/services/patternService";
import { PatternMode } from "@/types/pattern";

const SESSION_KEY = "perler_pattern_result";

export default function HomePage() {
  const [mode, setMode] = useState<PatternMode>("balanced");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // 预览使用 object URL，组件卸载或更换文件时释放资源
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // 新增一个 UploadBox 组件用于上传
  const handleUpload = (file: File) => {
    setSourceFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  return (
    <main className="mx-auto max-w-5xl pb-12 pt-8">
      <section className="mb-12 text-center md:mb-14">
        <h2 className="mb-4 text-4xl font-semibold tracking-tight md:text-5xl">
          将你的图片转化为拼豆图纸吧！
        </h2>
        <p className="text-sm text-muted md:text-base">
          上传图片并选择模式，生成简洁清晰的拼豆图纸。
        </p>
      </section>

      <section className="mx-auto max-w-3xl space-y-8">
        <ModeSelector mode={mode} setMode={setMode} />

        {/* 在这里添加上传组件 */}
        <UploadBox onFileSelected={handleUpload} />

        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            disabled={!sourceFile}
            onClick={async () => {
              if (!sourceFile) return;

              const result = await generatePattern(sourceFile, mode);

              sessionStorage.setItem(SESSION_KEY, JSON.stringify(result));
              router.push("/result");
            }}
            className="w-full rounded-2xl bg-accent px-6 py-4 text-base font-medium text-white shadow-md transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            生成图纸
          </button>
        </div>

        <PreviewPanel imageUrl={previewUrl} />
      </section>
    </main>
  );
}
