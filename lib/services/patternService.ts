import { createMockPattern } from "@/lib/mockData";
import {
  PatternGridData,
  PatternMode,
  PatternResult,
  PatternSessionData
} from "@/types/pattern";
import { StudioInput } from "@/types/studio";
import { beadPalette } from "@/palette";

// =================================================================
// 模式参数定义
// =================================================================
type ModeParams = {
  maxColors: number; // 目标颜色数量
  denoiseStrength: number; // 噪点清理强度 (0-1)
  detailPreserve: number; // 细节保护强度 (0-1)
};

const modeParams: Record<PatternMode, ModeParams> = {
  clean: {
    maxColors: 10,
    denoiseStrength: 0.8,
    detailPreserve: 0.4
  },
  balanced: {
    maxColors: 16,
    denoiseStrength: 0.6,
    detailPreserve: 0.6
  },
  detailed: {
    maxColors: 24,
    denoiseStrength: 0.3,
    detailPreserve: 0.8
  }
};

// =================================================================
// 优化算法辅助函数
// =================================================================

type Point = [number, number, number];

function euclideanDistance(p1: Point, p2: Point): number {
  return Math.sqrt(
    (p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2 + (p1[2] - p2[2]) ** 2
  );
}

function toHex(rgb: Point): string {
  return `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * 高级噪点清理算法
 */
function cleanNoise(
  pixels: Point[],
  width: number,
  height: number,
  params: ModeParams
): Point[] {
  const newPixels = pixels.slice();
  const isSameColor = (c1: Point, c2: Point) =>
    c1[0] === c2[0] && c1[1] === c2[1] && c1[2] === c2[2];

  // 根据参数动态计算阈值
  // 清理强度越高，lonelyThreshold 越大 (更多像素被视为噪点)
  const lonelyThreshold = Math.floor(params.denoiseStrength * 3); // 0-2
  // 清理强度越高，dominantThreshold 越小 (更容易被替换)
  const dominantThreshold = Math.floor(7 - params.denoiseStrength * 5); // 7-2
  // 细节保护越强，亮度差异容忍度越低 (更容易被保护)
  const brightnessDiffThreshold = (1 - params.detailPreserve) * 80 + 20; // 20-100

  // 1. 自动识别背景色（四角采样）
  const corners = [
    pixels[0],
    pixels[width - 1],
    pixels[width * (height - 1)],
    pixels[width * height - 1]
  ];
  const bgColor = corners.reduce(
    (acc, cur) => {
      acc[0] += cur[0];
      acc[1] += cur[1];
      acc[2] += cur[2];
      return acc;
    },
    [0, 0, 0]
  );
  bgColor[0] = Math.round(bgColor[0] / 4);
  bgColor[1] = Math.round(bgColor[1] / 4);
  bgColor[2] = Math.round(bgColor[2] / 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const p = pixels[i];

      // 邻域统计
      let sameColorNeighbors = 0;
      const neighborCounts = new Map<string, { color: Point; count: number }>();

      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const neighbor = pixels[ny * width + nx];
            if (isSameColor(p, neighbor)) {
              sameColorNeighbors++;
            }
            const key = neighbor.join(",");
            const existing = neighborCounts.get(key);
            if (existing) {
              existing.count++;
            } else {
              neighborCounts.set(key, { color: neighbor, count: 1 });
            }
          }
        }
      }

      // 2.1: 只处理孤立噪点 (同色邻居 <= lonelyThreshold)
      if (sameColorNeighbors > lonelyThreshold) {
        continue;
      }

      // 寻找邻域中的优势颜色（非背景色）
      let dominantNeighbor: { color: Point; count: number } | null = null;
      for (const entry of neighborCounts.values()) {
        if (isSameColor(entry.color, bgColor)) {
          continue;
        }
        if (!dominantNeighbor || entry.count > dominantNeighbor.count) {
          dominantNeighbor = entry;
        }
      }

      // 2.4: 替换条件：存在优势邻居且数量 >= dominantThreshold
      if (dominantNeighbor && dominantNeighbor.count >= dominantThreshold) {
        // 2.3: 保护轮廓
        const currentBrightness = p[0] * 0.299 + p[1] * 0.587 + p[2] * 0.114;
        const dominantBrightness =
          dominantNeighbor.color[0] * 0.299 +
          dominantNeighbor.color[1] * 0.587 +
          dominantNeighbor.color[2] * 0.114;

        if (currentBrightness < dominantBrightness - brightnessDiffThreshold) {
          continue;
        }

        newPixels[i] = dominantNeighbor.color;
      }
    }
  }

  return newPixels;
}


/**
 * K-Means 聚类算法，用于颜色量化
 * @param points - 像素点 RGB 颜色数组
 * @param k - 目标聚类数量
 * @param maxIterations - 最大迭代次数
 */
function kmeans(
  points: Point[],
  k: number,
  maxIterations = 10
): { centroids: Point[]; assignments: number[] } {
  // 1. 初始化质心（随机选取 k 个点）
  let centroids = points.slice(0, k);

  let assignments: number[] = [];
  for (let iter = 0; iter < maxIterations; iter++) {
    // 2. 分配：将每个点分配到最近的质心
    assignments = points.map((point) => {
      let bestDist = Infinity;
      let bestCentroid = 0;
      for (let i = 0; i < k; i++) {
        const dist = euclideanDistance(point, centroids[i]);
        if (dist < bestDist) {
          bestDist = dist;
          bestCentroid = i;
        }
      }
      return bestCentroid;
    });

    // 3. 更新：重新计算质心
    const newCentroids: Point[] = Array.from({ length: k }, () => [0, 0, 0]);
    const counts: number[] = Array(k).fill(0);

    for (let i = 0; i < points.length; i++) {
      const centroidIndex = assignments[i];
      newCentroids[centroidIndex][0] += points[i][0];
      newCentroids[centroidIndex][1] += points[i][1];
      newCentroids[centroidIndex][2] += points[i][2];
      counts[centroidIndex]++;
    }

    for (let i = 0; i < k; i++) {
      if (counts[i] > 0) {
        newCentroids[i][0] = Math.round(newCentroids[i][0] / counts[i]);
        newCentroids[i][1] = Math.round(newCentroids[i][1] / counts[i]);
        newCentroids[i][2] = Math.round(newCentroids[i][2] / counts[i]);
      } else {
        // 如果某个质心没有分配到点，重新随机初始化
        newCentroids[i] = points[Math.floor(Math.random() * points.length)];
      }
    }

    // 检查是否收敛
    const hasConverged = centroids.every((c, i) =>
      c.every((val, j) => val === newCentroids[i][j])
    );
    if (hasConverged) break;

    centroids = newCentroids;
  }

  return { centroids, assignments };
}

// =================================================================
// 新版 generatePattern
// =================================================================

/**
 * 预留真实算法接入点：
 * 后续将这里替换为 API 调用并返回统一 PatternResult。
 */
export async function generatePattern(input: StudioInput): Promise<PatternResult>;
export async function generatePattern(
  file: File,
  mode: PatternMode
): Promise<PatternSessionData>;
export async function generatePattern(
  arg1: StudioInput | File,
  arg2?: StudioInput["mode"] | PatternMode
): Promise<PatternResult | PatternSessionData> {
  // 1) 兼容原先：服务端/页面调用 StudioInput 时，保持 mock PatternResult。
  if (typeof arg1 === "object" && "mode" in arg1) {
    return createMockPattern(arg1);
  }

  // 2) 浏览器最小版本：使用 canvas 读取图片并输出 grid。
  const file = arg1;
  // 兼容旧 API，并将 balanced 设为默认值
  let mode = (arg2 ?? "balanced") as PatternMode | "simple" | "detail";
  if (mode === "simple") mode = "clean";
  if (mode === "detail") mode = "balanced";

  // 根据模式加载参数
  const params = modeParams[mode];

  const gridSize = 32;
  const palette = beadPalette.map((c) => ({
    ...c,
    r: c.rgb[0],
    g: c.rgb[1],
    b: c.rgb[2]
  }));

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = objectUrl;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () =>
        reject(new Error("Failed to load uploaded image for canvas processing"));
    });

    const canvas = document.createElement("canvas");
    canvas.width = gridSize;
    canvas.height = gridSize;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas 2D context is not supported");

    ctx.drawImage(img, 0, 0, gridSize, gridSize);
    const { data } = ctx.getImageData(0, 0, gridSize, gridSize);

    // =================================================================
    // 步骤 1: 颜色量化
    // =================================================================
    const k = params.maxColors;

    const pixels: Point[] = [];
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      // 透明像素按白色处理
      pixels.push(a === 0 ? [255, 255, 255] : [r, g, b]);
    }

    const { centroids, assignments } = kmeans(pixels, k);
    let quantizedPixels = assignments.map((i) => centroids[i]);

    // =================================================================
    // 步骤 2: 噪点清理
    // =================================================================
    quantizedPixels = cleanNoise(quantizedPixels, gridSize, gridSize, params);

    // =================================================================
    // 步骤 3: 色卡映射优化
    // =================================================================

    // 为每个聚类中心找到唯一的最佳匹配拼豆颜色
    const centroidToBeadMap = new Map<string, { code: string; hex: string }>();
    for (const centroid of centroids) {
      let bestBead = palette[0];
      let bestDist = Infinity;
      for (const bead of palette) {
        const dist = euclideanDistance(centroid, [bead.r, bead.g, bead.b]);
        if (dist < bestDist) {
          bestDist = dist;
          bestBead = bead;
        }
      }
      centroidToBeadMap.set(centroid.join(","), {
        code: bestBead.code,
        hex: bestBead.hex
      });
    }

    const grid: PatternGridData = Array.from({ length: gridSize }, (_, y) =>
      Array.from({ length: gridSize }, (_, x) => {
        const pixelColor = quantizedPixels[y * gridSize + x];
        const beadColor = centroidToBeadMap.get(pixelColor.join(","));
        if (!beadColor) {
          // Fallback, 理论上不应该发生
          return { code: palette[0].code, hex: palette[0].hex };
        }
        return beadColor;
      })
    );

    // 统计颜色
   const statsMap = new Map<string, { code: string; hex: string; count: number }>();

for (const cell of grid.flat()) {
  if (!cell.code) continue;

  const existing = statsMap.get(cell.code);

  if (existing) {
    existing.count++;
  } else {
    statsMap.set(cell.code, {
      code: cell.code,
      hex: cell.hex,
      count: 1,
    });
  }
}

    const colorStats = Array.from(statsMap.values()).sort((a, b) => b.count - a.count);

    return { grid, colorStats, width: gridSize, height: gridSize, mode };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
