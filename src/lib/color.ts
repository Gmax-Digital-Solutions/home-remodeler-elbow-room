export type Rgb = readonly [number, number, number];

/** "#FFC23F" to [255, 194, 63]. */
export const rgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];
export const css = (c: Rgb) => `rgb(${c.map(Math.round).join(" ")})`;

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const mixRgb = (a: Rgb, b: Rgb, p: number): Rgb => [
  mix(a[0], b[0], p),
  mix(a[1], b[1], p),
  mix(a[2], b[2], p),
];

const luminance = (c: Rgb) =>
  c
    .map((v) => v / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

/** How readable one color is on another, the way WCAG counts it. */
export function contrast(a: Rgb, b: Rgb) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}
