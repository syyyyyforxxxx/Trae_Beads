import { ColorStat, PatternGridData, PatternResult } from "@/types/pattern";
import { StudioInput } from "@/types/studio";

const GRID_SIZE = 52;

const basePalette = [
  "#1F3A5F",
  "#43658B",
  "#6D8EA0",
  "#BFD7EA",
  "#1D4E89",
  "#2C786C",
  "#3A6351",
  "#F2CC8F",
  "#E07A5F",
  "#8C5E58",
  "#6C4A4A",
  "#F7A072",
  "#D95D39",
  "#A4C3B2",
  "#B56576",
  "#5E548E",
  "#9F86C0",
  "#D9ED92",
  "#FFB4A2",
  "#4A4E69"
];

const pickRandomCount = () => Math.floor(Math.random() * 11) + 10;

const buildPalette = () => {
  const paletteSize = pickRandomCount();
  const selected = [...basePalette]
    .sort(() => Math.random() - 0.5)
    .slice(0, paletteSize);

  return selected.map((hex, index) => ({
    code: `E${index + 1}`,
    hex
  }));
};

export const createMockPattern = (_input?: StudioInput): PatternResult => {
  const palette = buildPalette();
  const counts = new Map<string, number>();

  const grid: PatternGridData = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => {
      const selectedColor = palette[Math.floor(Math.random() * palette.length)];
      counts.set(selectedColor.code, (counts.get(selectedColor.code) ?? 0) + 1);
      return {
        colorCode: selectedColor.code,
        hex: selectedColor.hex
      };
    })
  );

  const colorStats: ColorStat[] = palette
    .map((color) => ({
      code: color.code,
      hex: color.hex,
      count: counts.get(color.code) ?? 0
    }))
    .sort((a, b) => b.count - a.count);

  return {
    grid,
    colorStats,
    width: GRID_SIZE,
    height: GRID_SIZE,
    totalBeads: GRID_SIZE * GRID_SIZE
  };
};
