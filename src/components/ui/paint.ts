/** The walls, by name. Written out in full, so Tailwind can find them. */
export const paint = {
  tomato: "bg-tomato text-ink",
  pink: "bg-pink text-ink",
  orange: "bg-orange text-ink",
  mint: "bg-mint text-ink",
  white: "bg-white text-ink",
  ink: "on-ink",
};
export type Wall = keyof typeof paint;
