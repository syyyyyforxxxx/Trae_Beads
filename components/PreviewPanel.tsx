type PreviewPanelProps = {
  title?: string;
  desc?: string;
  imageUrl?: string | null;
};

export default function PreviewPanel({
  title = "预览区域",
  desc = "上传图片后，这里将显示你的拼豆预览效果。",
  imageUrl
}: PreviewPanelProps) {
  return (
    <div className="mx-auto mt-8 flex min-h-[220px] w-full max-w-4xl flex-col items-center justify-center rounded-2xl border-2 border-dashed border-soft bg-card/50 px-6 text-center">
      {imageUrl ? (
        <div className="w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt="uploaded preview"
            className="mx-auto max-h-[210px] w-full rounded-xl object-contain"
          />
          <p className="mt-4 text-sm font-medium text-ink">{title}</p>
          <p className="text-xs text-muted">{desc}</p>
        </div>
      ) : (
        <>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-soft text-muted">
            ⌁
          </div>
          <p className="mb-1 text-base font-medium">{title}</p>
          <p className="text-sm text-muted">{desc}</p>
        </>
      )}
    </div>
  );
}
