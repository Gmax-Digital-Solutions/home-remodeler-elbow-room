/** The wording of the "Have us over" page. The days and times are in src/config/site.ts. */
export const visit = {
  title: ["Have us over."],
  intro:
    "It’s free and takes about an hour. Don’t tidy up first. We need to see it the way it is on a Sunday.",
  room: "Which room is squashed?",
  /** `sign` is how the big sign says it. */
  rooms: [
    { id: "kitchen", name: "Kitchen", sign: "one kitchen" },
    { id: "dining", name: "Dining room", sign: "one dining room" },
    { id: "downstairs", name: "The whole downstairs", sign: "one downstairs" },
    { id: "unsure", name: "Not sure", sign: "one house" },
  ],
  walls: "We’ll look at the walls you pushed: {walls}.",
  people: "How many of you on a loud Sunday?",
  day: "Which day?",
  who: "And who are you?",
  name: { label: "Family name", example: "Ortiz" },
  phone: { label: "Phone", example: "(305) 555-0100" },
  zip: { label: "ZIP code", example: "33145" },
  button: "Have us over",
  sending: "One second",
  small: "We’ll only use your number for this visit.",
  privacy: "What we keep",
  problems: {
    name: "We need a name for the door.",
    phone: "That needs ten digits, area code first.",
    zip: "Five digits, please.",
    far: "We only work in {county}, sorry. Call us and we’ll suggest somebody closer.",
    day: "That day just filled up. Pick another one?",
  },
  done: {
    demo: "Lovely. It’s in the diary.",
    live: "Lovely. We’ve got it.",
    text: "Danny will be at your door on {when}. He’ll text the night before. If he says yes to a coffee, he takes it black.",
    /** A live site can't see your diary, so it doesn't promise the time until somebody has checked. */
    liveText:
      "You asked for {when}. We’ll text you today or tomorrow to say yes, or to find another time.",
    sample:
      "This is a sample website, so nothing was sent and nobody’s coming. On your site this goes straight to your inbox.",
    change: "Change something",
  },
  hour: {
    title: ["What happens", "in the hour."],
    list: [
      {
        title: "He looks.",
        text: "At the kitchen, the attic and whatever you’ve been storing in the oven.",
      },
      { title: "He knocks.", text: "On walls. This is the fun bit." },
      {
        title: "He says a number.",
        text: "A rough one, out loud, before he goes. The proper one comes on paper within the week.",
      },
    ],
  },
  call: {
    title: ["Or just call."],
    text: "Somebody picks up from eight to six. If a saw’s running we’ll call you back when it stops.",
  },
};
