import type { ImageKey } from "@/config/images";

/**
 * Nine weeks without a kitchen. `yours` is how much of the house is still yours that week, in
 * percent: it's how wide your half of the picture is. `ours` is the word on the builder's half.
 */
export type Week = {
  name: string;
  yours: number;
  title: readonly [string, string];
  wall: "tomato" | "pink" | "orange" | "mint";
  image: ImageKey;
  ours: string;
  text: string;
  noise: string;
  dinner: string;
};

export const weeks: Week[] = [
  {
    name: "The week before",
    yours: 100,
    title: ["Say goodbye", "to it."],
    wall: "pink",
    image: "four",
    ours: "",
    text: "Cook something big. Take a photo from the doorway. You’ll want it later, nobody believes the before.",
    noise: "Just the family.",
    dinner: "Your old kitchen, one last time.",
  },
  {
    name: "Week one",
    yours: 70,
    title: ["The plastic", "goes up."],
    wall: "pink",
    image: "four",
    ours: "Plastic.",
    text: "Zippers on the doorways, paper on the floors. We build your small kitchen in the garage before we touch the big one.",
    noise: "Tape. A lot of tape.",
    dinner: "The garage. Two burners and a sink.",
  },
  {
    name: "Week two",
    yours: 50,
    title: ["There goes", "the wall."],
    wall: "orange",
    image: "four",
    ours: "Rubble.",
    text: "One loud day, then two days of carrying. The beam goes in the same afternoon, so nothing’s ever left hanging.",
    noise: "Bad, nine to three.",
    dinner: "Something with no chopping.",
  },
  {
    name: "Week three",
    yours: 38,
    title: ["We did", "warn you."],
    wall: "tomato",
    image: "pizza",
    ours: "Dust.",
    text: "This is the bottom. It looks worse than when we came and you’ve run out of clean plates. Order the pizza. It’s all up from here.",
    noise: "Bad, and it echoes.",
    dinner: "Pizza. Again.",
  },
  {
    name: "Week four",
    yours: 42,
    title: ["Pipes and", "wires."],
    wall: "orange",
    image: "pizza",
    ours: "Pipes.",
    text: "You choose where every plug goes. Say more than you think. Nobody’s ever wished for fewer.",
    noise: "Drills, on and off.",
    dinner: "Still pizza.",
  },
  {
    name: "Week five",
    yours: 52,
    title: ["Walls again.", "Better ones."],
    wall: "pink",
    image: "pizza",
    ours: "Plaster.",
    text: "The inspector comes, then the walls close up. First day it looks like a room. People get emotional.",
    noise: "Sanding. Quiet but dusty.",
    dinner: "You’ve gotten good at two burners.",
  },
  {
    name: "Week six",
    yours: 62,
    title: ["Cupboards", "turn up."],
    wall: "mint",
    image: "pizza",
    ours: "Boxes.",
    text: "They were ordered in week zero, which is why they’re here now. Otis hangs them. He won’t be hurried.",
    noise: "One man, humming.",
    dinner: "Garage, but cheerful.",
  },
  {
    name: "Week seven",
    yours: 74,
    title: ["Kit does", "the tile."],
    wall: "pink",
    image: "pizza",
    ours: "Tiles.",
    text: "Tile and paint. No walking on the floor for a day. Yes, that includes the cat.",
    noise: "A radio.",
    dinner: "Out. You’ve earned it.",
  },
  {
    name: "Week eight",
    yours: 88,
    title: ["You’ve got", "a sink!"],
    wall: "orange",
    image: "toast",
    ours: "Tape.",
    text: "Water’s on and the stove lights. We walk around together with a roll of tape and mark everything that isn’t right.",
    noise: "You, showing people.",
    dinner: "Eggs, in your own kitchen.",
  },
  {
    name: "Week nine",
    yours: 100,
    title: ["Invite", "everyone."],
    wall: "tomato",
    image: "toast",
    ours: "",
    text: "We fix the taped bits, sweep up and take down the garage kitchen. Then we’re gone and it’s yours.",
    noise: "Yours.",
    dinner: "As many as you like.",
  },
];

export const mess = {
  title: ["You’ll hate us", "in week three."],
  intro:
    "Everybody does. The plastic’s up, the fridge is in the garage and there’s dust in the butter. Then it turns. Here’s the whole thing, week by week, so none of it’s a surprise.",
  slider: { label: "Week", next: "Next week", back: "Back", noise: "Noise", dinner: "Dinner" },
  texts: {
    title: ["A text at five.", "Every day, from Nell."],
    intro:
      "What got done, what’s next, who’ll be at your door. No app to download and no portal. Here are four from one week.",
    /** `width` is how wide each message is, in percent. */
    list: [
      {
        day: "Monday.",
        text: "Wall’s out. It was holding up nothing but a calendar. Dev’s here at 8 for the wires.",
        width: 62,
        wall: "white",
      },
      {
        day: "Tuesday.",
        text: "Found a pipe where there shouldn’t be one. Arjun moves it tomorrow. It’s $640. I’ve put it on paper on the garage fridge, say yes or no by text.",
        width: 88,
        wall: "orange",
      },
      {
        day: "Wednesday.",
        text: "Pipe moved. Your dog ate Otis’s lunch.",
        width: 48,
        wall: "pink",
      },
      {
        day: "Thursday.",
        text: "City inspector came and passed us. Nobody tomorrow. Enjoy the quiet.",
        width: 72,
        wall: "tomato",
      },
    ],
  },
  inside: {
    title: ["What we find", "inside walls."],
    intro:
      "Old houses keep secrets. When we hit one we stop, call you and write down a price. Nothing extra happens until you say yes.",
    list: [
      {
        name: "Wires from 1956",
        price: "$1,200 to $4,000",
        text: "Cloth-covered and not allowed any more. Dev replaces the run while the wall’s open, which is the cheapest day it’ll ever be.",
      },
      {
        name: "A pipe in the way",
        price: "$400 to $1,800",
        text: "It goes up, down or around. Usually a day.",
      },
      {
        name: "Termites",
        price: "$900 and up",
        text: "It’s Florida. We treat it, swap the bad wood and show you before we close anything.",
      },
      {
        name: "A newspaper",
        price: "Free",
        text: "The best one so far is from 1961. You keep it.",
      },
    ],
  },
  dog: {
    title: ["The dog will", "be fine."],
    text: "Tell us the name. Gates stay shut, the noisy days get a warning the night before, and there’s always a door between a paw and a nail. Same goes for toddlers.",
  },
};
