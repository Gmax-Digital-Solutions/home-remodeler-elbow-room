import type { ImageKey } from "@/config/images";

/** The last thing on each page, before the footer. */
export type Ask = { image: ImageKey; title: readonly string[]; text: string };

export const asks = {
  walls: {
    image: "family",
    title: ["Not sure which wall?", "That’s our favorite part."],
    text: "We’ll come and stand in your kitchen, get in each other’s way, and tell you which one it is. It’s free and takes about an hour.",
  },
  mess: {
    image: "trio",
    title: ["Still want", "to do it?"],
    text: "Good. Most people say nine weeks went faster than they feared. Come and ask us the rude questions.",
  },
  crew: {
    image: "doorway",
    title: ["Now you know", "who’s coming."],
    text: "Danny does the first visit himself. He’ll take his shoes off and he’ll probably say yes to a coffee.",
  },
} satisfies Record<string, Ask>;
