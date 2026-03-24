import { useRef } from "react";

type UploadBoxProps = {
  title?: string;
  hint?: string;
  buttonLabel?: string;
  onFileSelected?: (file: File) => void;
};

export default function UploadBox({
  title = "上传图片",
  hint = "支持 JPG / PNG，建议尺寸不小于 512px。",
  buttonLabel = "选择图片",
  onFileSelected
}: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="w-full rounded-xl bg-bg/70 px-3 py-3 text-center">
      <h3 className="mb-1 text-sm font-medium">{title}</h3>
      <p className="mb-3 text-xs text-muted">{hint}</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          onFileSelected?.(file);
        }}
      />

      <button
        type="button"
        onClick={(e) => {
          // 避免点击上传按钮触发外层卡片的模式切换事件
          e.stopPropagation();
          inputRef.current?.click();
        }}
        className="w-full rounded-lg border border-soft bg-white px-4 py-2 text-sm text-ink transition hover:-translate-y-0.5 hover:shadow-sm"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
