/**
 * Color sets. Each color fills a whole wall, edge to edge. Pick one in site.ts, or copy a block here
 * and change the values. `npm test` checks that words stay readable on every wall (WCAG).
 */
export type Palette = {
  label: string;
  /** The room. The loudest one. */
  tomato: string;
  /** The wall you push. Also behind the menu bar. */
  pink: string;
  /** Cupboards. */
  orange: string;
  /** A rest for the eyes. */
  mint: string;
  /** All the words and buttons, and the darkest wall. Does the job of black. */
  ink: string;
};

const sets = {
  hialeah: {
    label: "Hialeah",
    tomato: "#F6532F",
    pink: "#FFC2CF",
    orange: "#F7A021",
    mint: "#A8DDCB",
    ink: "#45081B",
  },
  keys: {
    label: "The Keys",
    tomato: "#FF7A5C",
    pink: "#BFE8F2",
    orange: "#FFD04A",
    mint: "#7FD6C6",
    ink: "#0B2F45",
  },
  grove: {
    label: "Coconut Grove",
    tomato: "#E8875A",
    pink: "#D8E6B4",
    orange: "#F2C14B",
    mint: "#B5D6E0",
    ink: "#1D3324",
  },
  beach: {
    label: "South Beach",
    tomato: "#FF6F9C",
    pink: "#CFC4FF",
    orange: "#FFC64D",
    mint: "#8FE0E6",
    ink: "#2A0F52",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const variables = (palette: Palette) =>
  Object.entries(palette)
    .filter(([key]) => key !== "label")
    .map(([key, value]) => `--c-${key}:${value}`)
    .join(";");

/** The chosen set as CSS. The demo also carries the others, for the "Make it yours" panel. */
export const paletteCss = (chosen: PaletteId, all: boolean) =>
  [
    `:root{${variables(palettes[chosen])}}`,
    ...(all
      ? paletteIds.map((id) => `:root[data-palette="${id}"]{${variables(palettes[id])}}`)
      : []),
  ].join("");
