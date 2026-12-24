import { home } from "@/content/home";

export const fewest = 3;
export const most = home.counter.names.length;

/** How many inches of counter each person gets. */
export const inchesEach = (people: number, pushed: boolean) =>
  Math.floor((pushed ? home.counter.after : home.counter.before) / people);

export function verdict(inches: number) {
  const { says } = home.counter;
  if (inches >= 24) return says.roomy;
  if (inches >= 17) return says.fine;
  return inches >= 12 ? says.tight : says.squashed;
}
