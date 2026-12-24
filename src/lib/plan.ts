import { jobs } from "@/content/jobs";
import { walls } from "@/content/walls";

/** Which walls are out: into the dining room, the living room, the yard. */
export const wallIds = ["dining", "living", "yard"] as const;
export type WallId = (typeof wallIds)[number];

export const prices: Record<WallId, number> = {
  dining: jobs.wall.price,
  living: jobs.wall.extra.price,
  yard: jobs.room.price,
};

/** Everything the floor plan shows for a set of missing walls. Widths are in percent. */
export function plan(out: readonly WallId[]) {
  const [a, b, c] = wallIds.map((id) => out.includes(id));
  const { rooms, takes } = walls;
  return {
    kitchen: {
      width: a ? (c ? 100 : 60) : 32,
      name: a ? (c ? rooms.everything : rooms.kitchenDining) : rooms.kitchen,
    },
    dining: { width: a ? 0 : c ? 68 : 28, name: c ? rooms.realDining : rooms.dining },
    yard: { width: c ? 0 : 40, name: rooms.yard },
    living: { open: b, name: b ? rooms.livingOpen : rooms.living },
    cost: out.reduce((sum, id) => sum + prices[id], 0),
    // The jobs overlap, so the times don't simply add up.
    takes: c
      ? takes.yard
      : a && b
        ? takes.both
        : b
          ? takes.living
          : a
            ? takes.dining
            : takes.nothing,
  };
}

/** "dining,yard" from a link, minus anything that isn't a wall. */
export const readWalls = (text: string | null) =>
  wallIds.filter((id) => (text ?? "").split(",").includes(id));
