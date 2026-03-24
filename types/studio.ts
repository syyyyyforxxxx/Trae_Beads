export type StudioMode = "simple" | "advanced";

export type StudioInput = {
  mode: StudioMode;
  sourceImage?: string;
  referenceImage?: string;
};
