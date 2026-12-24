import type { ImageKey } from "@/config/images";

type Wall = "tomato" | "pink" | "orange" | "mint" | "white";

export type Person = {
  id: string;
  name: string;
  full: string;
  job: string;
  bio: string;
  /** Finishes the sentence "Ask about:". */
  ask: string;
  /** For the home page. Starts after the person's name. */
  short?: string;
  image: ImageKey;
  /** The color under the photo, and behind the words further down. */
  wall: Wall;
  card: Wall;
};

export const people: Person[] = [
  {
    id: "danny",
    name: "Danny",
    full: "Danny Prieto",
    job: "Owner, holds the license",
    bio: "Does every first visit himself, and signs every price. Can tell what a wall is holding up by knocking on it. Then he gets the engineer to check, because knocking isn’t a permit.",
    ask: "his mother’s kitchen.",
    short:
      "owns the place and holds the license. He grew up nine to a kitchen in Hialeah, which explains a lot.",
    image: "danny",
    wall: "tomato",
    card: "tomato",
  },
  {
    id: "nell",
    name: "Nell",
    full: "Nell Baptiste",
    job: "Runs your job",
    bio: "There from the first day to the last. She writes the text at five. Bad news comes from her too, on the same day it happens.",
    ask: "the raccoon in Coral Way.",
    short:
      "runs your job from the first day to the last. She’s the one who texts at five. Don’t hide problems from her, she’s holding a hammer.",
    image: "nell",
    wall: "mint",
    card: "mint",
  },
  {
    id: "otis",
    name: "Otis",
    full: "Otis Greene",
    job: "Finish carpenter",
    bio: "Thirty-one years of doors, trim and cupboards. If you’ll run your hand along it, Otis made it. He measures three times and cuts once, slowly.",
    ask: "which radio station.",
    short:
      "does the finish work: doors, trim and anything you’ll run your hand along. Thirty-one years, still measures three times.",
    image: "otis",
    wall: "pink",
    card: "pink",
  },
  {
    id: "dev",
    name: "Dev",
    full: "Dev Raman",
    job: "Electrician",
    bio: "Will ask where you charge your phone, where you really charge your phone, and where the toaster lives. You end up with twice the plugs and use them all.",
    ask: "light switches. Set aside an hour.",
    image: "dev",
    wall: "orange",
    card: "orange",
  },
  {
    id: "arjun",
    name: "Arjun",
    full: "Arjun Pillai",
    job: "Plumber",
    bio: "Quiet, early, and the reason your new sink will face the window. Moves pipes other people said couldn’t be moved.",
    ask: "water pressure.",
    image: "arjun",
    wall: "white",
    card: "pink",
  },
  {
    id: "kit",
    name: "Kit",
    full: "Kit Larsen",
    job: "Tile and paint",
    bio: "Last one in, so she’s the one you’ll thank. Paints a door-sized piece of each color and makes you live with it for a weekend.",
    ask: "grout. She has opinions.",
    image: "kit",
    wall: "mint",
    card: "mint",
  },
];

/** Who's in the kitchen on which day. `who` uses the ids above. */
export const days: { name: string; who: string[]; text: string }[] = [
  {
    name: "First visit",
    who: ["danny"],
    text: "One man, no tools and a tape measure. He’ll want to see it at its worst, so please don’t tidy.",
  },
  {
    name: "Wall day",
    who: ["danny", "nell", "otis"],
    text: "Nine to three, and it’s loud. The beam goes in the same afternoon.",
  },
  {
    name: "Pipes and wires",
    who: ["nell", "dev", "arjun"],
    text: "You’ll be asked where everything goes. Say more plugs.",
  },
  { name: "Tile and paint", who: ["kit", "otis"], text: "The calm week. Don’t walk on the floor." },
  {
    name: "Last day",
    who: ["danny", "nell", "otis", "dev", "arjun", "kit"],
    text: "Everybody comes back to see it. Somebody always brings a cake.",
  },
];

export const crew = {
  title: { wide: ["Who’s in your kitchen?"], small: ["Who’s in", "your kitchen?"] },
  pick: "Pick a day",
  six: {
    title: ["Six people.", "No strangers."],
    text: "The same six on every job. We don’t send whoever’s free, so by week two they’ll know how you take your coffee.",
  },
  story: {
    title: ["Nine to", "a kitchen."],
    text: [
      "Danny grew up in a two-bedroom in Hialeah with four sisters, two parents, a grandmother and an uncle who was only staying the week. Everybody lived in the kitchen, and the kitchen was ten feet by eight.",
      "When he was nineteen he took the wall out for his mother. It was his first job. She still brings it up.",
    ],
  },
  house: {
    title: ["It’s still", "your house."],
    list: [
      {
        title: "Shoes and bathrooms",
        text: "Covers on the shoes, always. We bring our own bathroom and park it out of sight. Yours is yours.",
      },
      {
        title: "Eight to four-thirty",
        text: "Nobody knocks before eight and nobody’s left after four-thirty. No weekends, unless you ask.",
      },
      {
        title: "You pick the radio",
        text: "Your house, your station. Otis will only object to one of them, and he’ll tell you which.",
      },
    ],
    papers:
      "Danny holds the Florida contractor license, {license}. Dev and Arjun hold their own trade licenses, [EC number] and [CFC number]. We’re insured, and we’ll show you the papers before you ask.",
  },
  leave: {
    title: ["Then we", "leave."],
    text: "That’s the best day, honestly. If a door sticks or a tile lifts in the first year, text Nell. We come back and fix it, and that’s free.",
    /** The same pink as the wall behind Kit in the photo. */
    color: "#FF9C9F",
  },
};
