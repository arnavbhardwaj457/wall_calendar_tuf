export type MonthTheme = {
  surfaceTop: string;
  surfaceBottom: string;
  panelStart: string;
  panelEnd: string;
  accentPrimary: string;
  accentDeep: string;
  accentSoft: string;
  accentWarm: string;
  weekendColor: string;
  textStrong: string;
  notesBg: string;
};

type MonthSwatch = {
  dark: string;
  mid: string;
  light?: string;
  accent: string;
};

const MONTH_SWATCHES: Record<number, MonthSwatch> = {
  0: { dark: "#1E3035", mid: "#6F8F92", light: "#C7D6D8", accent: "#3D6567" },
  1: { dark: "#2D2C2D", mid: "#8B8A8B", light: "#D1D1D1", accent: "#8B8A8B" },
  2: { dark: "#060501", mid: "#F2CE2F", light: "#F5E3A2", accent: "#EAC625" },
  3: { dark: "#4E3845", mid: "#A66E6F", light: "#F8BD86", accent: "#FCBB71" },
  4: { dark: "#121212", mid: "#828282", light: "#E1E1E1", accent: "#828282" },
  5: { dark: "#303032", mid: "#8D8F99", light: "#EAEAF3", accent: "#ABB1D2" },
  6: { dark: "#000000", mid: "#929292", light: "#F7F7F7", accent: "#929292" },
  7: { dark: "#454545", mid: "#828282", light: "#B7B7B7", accent: "#828282" },
  8: { dark: "#3B4036", mid: "#7F825E", light: "#D3CCA4", accent: "#7B7339" },
  9: { dark: "#000000", mid: "#DF1418", light: "#F3F3F3", accent: "#E6080C" },
  10: { dark: "#020202", mid: "#888988", light: "#DADEDD", accent: "#888988" },
  11: { dark: "#1F2D3F", mid: "#5B6C81", light: "#BDC6D2", accent: "#2C415A" },
};

const HEX_TRIPLET = /^#?[\da-fA-F]{6}$/;

const normalizeHex = (hex: string): string => {
  if (!HEX_TRIPLET.test(hex)) {
    return "#000000";
  }

  return hex.startsWith("#") ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
};

const toRgb = (hex: string): [number, number, number] => {
  const normalized = normalizeHex(hex).slice(1);

  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ];
};

const toHex = (value: number): string => value.toString(16).padStart(2, "0").toUpperCase();

const blendHex = (left: string, right: string, ratio: number): string => {
  const clampedRatio = Math.min(1, Math.max(0, ratio));
  const [leftR, leftG, leftB] = toRgb(left);
  const [rightR, rightG, rightB] = toRgb(right);

  const nextR = Math.round(leftR + (rightR - leftR) * clampedRatio);
  const nextG = Math.round(leftG + (rightG - leftG) * clampedRatio);
  const nextB = Math.round(leftB + (rightB - leftB) * clampedRatio);

  return `#${toHex(nextR)}${toHex(nextG)}${toHex(nextB)}`;
};

const tint = (hex: string, ratio: number): string => blendHex(hex, "#FFFFFF", ratio);
const shade = (hex: string, ratio: number): string => blendHex(hex, "#10141A", ratio);

const buildTheme = (swatch: MonthSwatch): MonthTheme => {
  const light = swatch.light ?? tint(swatch.mid, 0.58);
  const deep = shade(swatch.dark, 0.2);
  const primary = swatch.accent;
  const soft = tint(swatch.mid, 0.7);

  return {
    surfaceTop: tint(light, 0.36),
    surfaceBottom: tint(swatch.mid, 0.55),
    panelStart: tint(light, 0.48),
    panelEnd: tint(swatch.mid, 0.67),
    accentPrimary: primary,
    accentDeep: deep,
    accentSoft: soft,
    accentWarm: tint(primary, 0.16),
    weekendColor: blendHex(primary, deep, 0.18),
    textStrong: shade(swatch.dark, 0.05),
    notesBg: tint(light, 0.64),
  };
};

export const MONTH_THEMES: Record<number, MonthTheme> = Object.fromEntries(
  Object.entries(MONTH_SWATCHES).map(([month, swatch]) => [Number(month), buildTheme(swatch)])
) as Record<number, MonthTheme>;
