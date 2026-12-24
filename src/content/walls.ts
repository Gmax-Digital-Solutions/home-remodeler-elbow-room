/** The wording of "What we do", and the names of the rooms on the floor plan. Prices are in jobs.ts. */
export const walls = {
  title: { wide: ["Go on, take a wall out."], small: ["Go on, take", "a wall out."] },
  intro: "This is a pretty normal {city} house from 1956. Three walls are in the way. Push one.",
  rooms: {
    kitchen: "Kitchen",
    kitchenDining: "Kitchen, with chairs",
    everything: "Room for twenty",
    dining: "Dining room",
    realDining: "A real dining room",
    living: "Living room",
    livingOpen: "and the couch",
    yard: "The yard",
  },
  yard: "Forty feet of grass. One man and his mower use it on Saturdays.",
  /** What each combination of walls takes. */
  takes: {
    nothing: "Nobody’s touched anything yet.",
    dining: "About two weeks.",
    living: "About four weeks.",
    both: "About five weeks for both.",
    yard: "About five months, start to finish.",
  },
  buttons: {
    dining: {
      name: "Kitchen to dining room",
      push: "Push out the wall between the kitchen and the dining room",
      text: "Not holding anything up. {price}, about two weeks.",
    },
    living: {
      name: "Kitchen to living room",
      push: "Push out the wall between the kitchen and the living room",
      text: "This one holds the roof, so it needs a beam. {price}, about four weeks.",
    },
    yard: {
      name: "Back wall, into the yard",
      push: "Push out the back wall into the yard",
      text: "Goes twenty feet out and gets a roof. {price}, about five months.",
    },
  },
  note: "These are sample prices for a house this size. Yours gets its own number, on paper, after we’ve stood in it.",
  ask: "Have us look at that",
  small: ["Small job,", "small picture."],
  price: {
    title: ["What the price", "does and doesn’t do."],
    covers: {
      title: "It covers",
      list: [
        "The drawings, the engineer and the city permit",
        "The beam, if there’s a beam",
        "The dumpster, and somebody to fill it",
        "Your temporary kitchen in the garage",
        "Sweeping up, every day, at five",
      ],
    },
    not: {
      title: "It doesn’t cover",
      list: ["The fridge and the stove", "The bigger couch you’ll want", "More chairs"],
    },
  },
};
