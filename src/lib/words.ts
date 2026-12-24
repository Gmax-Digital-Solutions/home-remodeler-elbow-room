const small =
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
    " ",
  );
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty"];

/** 26 is "twenty-six". Up to 69 is plenty for a kitchen counter. */
export const inWords = (n: number) =>
  n < 20 ? small[n] : tens[Math.floor(n / 10)] + (n % 10 ? `-${small[n % 10]}` : "");

export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "a, b and c" */
export const list = (words: readonly string[]) =>
  words.length < 2 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

/** Ortiz: "The Ortizes". Maria Smith: "The Smiths". Ana de la Cruz: "The de la Cruzes". */
export function family(name: string) {
  const parts = name.trim().split(/\s+/);
  let from = parts.length - 1;
  while (from > 0 && /^\p{Ll}/u.test(parts[from - 1])) from--;
  const last = parts.slice(from).join(" ").slice(0, 18);
  return `The ${last}${/(s|x|z|ch|sh)$/i.test(last) ? "es" : "s"}`;
}
