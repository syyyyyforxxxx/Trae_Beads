export type GridCell = {
  code: string;
  hex: string;
};

export type PatternGridData = GridCell[][];

export type ColorStat = {
  code: string;
  hex: string;
  count: number;
};

export type PatternResult = {
  grid: PatternGridData;
  colorStats: ColorStat[];
  width: number;
  height: number;
  totalBeads: number;
};

export type PatternMode = "clean" | "balanced" | "detailed";

export type PatternSessionData = {
  grid: PatternGridData;
  colorStats: ColorStat[];
  width: number;
  height: number;
  mode: PatternMode;
};
