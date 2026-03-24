import { PatternGridData } from "@/types/pattern";

type PatternGridProps = {
  grid: PatternGridData;
  cellSize?: number;
  showChrome?: boolean;
};

const AXIS_THICK = "2px solid rgba(0,0,0,0.25)";
const AXIS_THIN = "1px solid rgba(0,0,0,0.08)";

export default function PatternGrid({
  grid,
  cellSize = 18,
  showChrome = true
}: PatternGridProps) {
  const size = grid.length;
  const axisSize = size; // 顶部/左侧坐标轴与数据网格同尺寸展示（每格同高/同宽）

  if (size === 0) {
    return null;
  }

  // 跟随 cellSize 调整文字大小，避免缩小时溢出
  const axisFontSize = Math.max(7, Math.round(cellSize * 0.55));
  const cellFontSize = Math.max(7, Math.round(cellSize * 0.5));

  const gridElement = (
    <div
      className="grid gap-0"
      style={{
        gridTemplateColumns: `repeat(${axisSize + 1}, ${cellSize}px)`,
        width: (axisSize + 1) * cellSize,
        gridTemplateRows: `repeat(${axisSize + 1}, ${cellSize}px)`
      }}
    >
      {/* 左上角空白 */}
      <div style={{ width: cellSize, height: cellSize }} />

      {/* 顶部坐标轴（列） */}
      {Array.from({ length: size }, (_, colIndex) => (
        <div
          key={`top-${colIndex}`}
          className="flex items-center justify-center text-muted"
          style={{ width: cellSize, height: cellSize, fontSize: axisFontSize }}
        >
          {colIndex + 1}
        </div>
      ))}

      {/* 主网格：左侧坐标轴（行） + 数据单元 */}
      {grid.map((row, rowIndex) => {
        return (
          <div key={`rowWrap-${rowIndex}`} className="contents">
            {/* 左侧坐标轴（行） */}
            <div
              className="flex items-center justify-center text-muted"
              style={{ width: cellSize, height: cellSize, fontSize: axisFontSize }}
            >
              {rowIndex + 1}
            </div>

            {row.map((cell, colIndex) => {
              const atRowBlock = rowIndex % 5 === 0;
              const atColBlock = colIndex % 5 === 0;
              const endRowBlock =
                (rowIndex + 1) % 5 === 0 || rowIndex === size - 1;
              const endColBlock =
                (colIndex + 1) % 5 === 0 || colIndex === size - 1;

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className="flex items-center justify-center font-medium text-black/70"
                  style={{
                    width: cellSize,
                    height: cellSize,
                    backgroundColor: cell.hex,
                    fontSize: cellFontSize,
                    borderTop: atRowBlock ? AXIS_THICK : AXIS_THIN,
                    borderLeft: atColBlock ? AXIS_THICK : AXIS_THIN,
                    borderBottom: endRowBlock ? AXIS_THICK : AXIS_THIN,
                    borderRight: endColBlock ? AXIS_THICK : AXIS_THIN,
                    lineHeight: 1
                  }}
                >
                  {cell.code}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );

  if (!showChrome) {
    return gridElement;
  }

  return (
    <div className="overflow-auto rounded-2xl border border-soft bg-card p-4 shadow-sm">
      {gridElement}
    </div>
  );
}
