import type { ImageKey } from "@/config/images";

/**
 * The jobs, from small to big. Home, "What we do" and the floor plan all take their prices from here.
 * `photo` is how much of the page's width the picture gets: a bigger job gets a bigger picture.
 */
export type Job = {
  slug: string;
  name: string;
  /** Line breaks on the "What we do" page. */
  lines: readonly string[];
  /** On the home page. */
  short: string;
  /** On the "What we do" page. */
  long: string;
  price: number;
  time: string;
  extra?: { label: string; price: number };
  image: ImageKey;
  wall: "tomato" | "pink" | "orange" | "mint" | "white";
  photo: number;
};

export const jobs = {
  wall: {
    slug: "wall",
    name: "Lose a wall",
    lines: ["Lose a wall"],
    short:
      "Half the walls in an old {city} house are only there out of habit. We check which half, get the permit, hold up the roof properly and take it out.",
    long: "An engineer looks first, every time. If the wall is holding the roof, a beam takes over the job and hides in the ceiling. If it isn’t, it was only ever in the way.",
    price: 9500,
    time: "2 to 3 weeks",
    extra: { label: "With a beam", price: 18500 },
    image: "open",
    wall: "orange",
    photo: 46,
  },
  kitchen: {
    slug: "kitchen",
    name: "A whole kitchen",
    lines: ["A whole", "kitchen"],
    short:
      "New layout, new everything, and two people can pass behind the cook. That last part is the one you’ll notice.",
    long: "New layout first, new cupboards second. If two people can’t pass behind the cook, we draw it again.",
    price: 48000,
    time: "9 weeks",
    image: "checker",
    wall: "pink",
    photo: 64,
  },
  room: {
    slug: "room",
    name: "One more room",
    lines: ["One more", "room"],
    short:
      "Out the back or up on top. We match the roof, the floor and the light, so nobody can find the join.",
    long: "Out the back or up on top. We match the roof, the floor and the light, so the only clue is that everybody fits.",
    price: 140000,
    time: "5 months",
    image: "tile",
    wall: "mint",
    photo: 100,
  },
  door: {
    slug: "door",
    name: "Just a wider door",
    lines: ["Just a wider door"],
    short: "Sometimes it’s only the door. Three days, and the party can move through it.",
    long: "Most old doorways are 28 inches. Nobody has ever carried a turkey through one with dignity. We take it to five feet and trim it like it was always there.",
    price: 2800,
    time: "3 days",
    image: "door",
    wall: "white",
    photo: 28,
  },
} satisfies Record<string, Job>;

export const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;
