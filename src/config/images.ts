/**
 * Every photo on the site. To swap one, put the new file in public/images and change `src`, `width`
 * and `height`, then update `alt` to describe what is in it. `focus` is the point that stays in view
 * when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = {
  src: string;
  alt: string;
  focus: string;
  width: number;
  height: number;
};

export const images = {
  /** The first thing people see. Push the wall and it opens up to show who else is there. */
  three: {
    src: "/images/three.jpg",
    alt: "Three women working elbow to elbow in a small orange kitchen. One of them holds a bowl and gives the camera a look.",
    focus: "61% 30%",
    width: 2400,
    height: 1642,
  },
  sunday: {
    src: "/images/sunday.jpg",
    alt: "A family squeezed around a Sunday table in the 1950s, all looking at the camera",
    focus: "50% 60%",
    width: 2000,
    height: 1411,
  },
  dance1: {
    src: "/images/dance1.jpg",
    alt: "A woman dancing alone in a wide kitchen",
    focus: "41% 50%",
    width: 1900,
    height: 1113,
  },
  dance2: {
    src: "/images/dance2.jpg",
    alt: "A man kicking his leg up in the same kitchen",
    focus: "50% 50%",
    width: 1900,
    height: 1113,
  },
  dance3: {
    src: "/images/dance3.jpg",
    alt: "The two of them dancing together",
    focus: "45% 50%",
    width: 1900,
    height: 1113,
  },
  open: {
    src: "/images/open.jpg",
    alt: "A kitchen, dining table and sofa in one long open room",
    focus: "62% 50%",
    width: 2000,
    height: 1170,
  },
  checker: {
    src: "/images/checker.jpg",
    alt: "A wide kitchen with green cupboards, a black and white checkered floor and an orange table",
    focus: "55% 70%",
    width: 2000,
    height: 1334,
  },
  tile: {
    src: "/images/tile.jpg",
    alt: "A big round room with a tiled island, red stools and arched windows",
    focus: "50% 65%",
    width: 2000,
    height: 1333,
  },
  door: {
    src: "/images/door.jpg",
    alt: "A crowded dinner seen through a narrow doorway",
    focus: "48% 55%",
    width: 2000,
    height: 1667,
  },
  strip: {
    src: "/images/strip.jpg",
    alt: "A room stripped back to brick and block, with boxes and dust sheets",
    focus: "50% 62%",
    width: 2000,
    height: 1500,
  },
  toast: {
    src: "/images/toast.jpg",
    alt: "Six people around a full table, all clinking glasses",
    focus: "50% 30%",
    width: 2200,
    height: 1037,
  },
  apron: {
    src: "/images/apron.jpg",
    alt: "A woman in an apron at the counter of a full 1950s kitchen, looking over her shoulder",
    focus: "53% 40%",
    width: 2200,
    height: 1671,
  },
  rubble: {
    src: "/images/rubble.jpg",
    alt: "A wall half knocked through, with rubble, props and daylight behind it",
    focus: "50% 55%",
    width: 2000,
    height: 1331,
  },
  four: {
    src: "/images/four.jpg",
    alt: "A family of four behind a full kitchen table",
    focus: "50% 42%",
    width: 2000,
    height: 1373,
  },
  pizza: {
    src: "/images/pizza.jpg",
    alt: "Two friends on a sofa sharing pizza out of the box, one with her hand in the air",
    focus: "50% 42%",
    width: 2000,
    height: 1333,
  },
  dog: {
    src: "/images/dog.jpg",
    alt: "A golden retriever sitting in a kitchen, looking doubtful",
    focus: "66% 50%",
    width: 2000,
    height: 1333,
  },
  family: {
    src: "/images/family.jpg",
    alt: "A family laughing together in a bright room",
    focus: "50% 40%",
    width: 2000,
    height: 1333,
  },
  trio: {
    src: "/images/trio.jpg",
    alt: "Three women squeezed together, laughing",
    focus: "50% 35%",
    width: 2000,
    height: 1334,
  },
  doorway: {
    src: "/images/doorway.jpg",
    alt: "A couple dancing in a kitchen doorway",
    focus: "50% 40%",
    width: 1800,
    height: 1200,
  },
  neighbor: {
    src: "/images/neighbor.jpg",
    alt: "A woman in a gray cardigan opening a blue front door and smiling at somebody outside",
    focus: "40% 30%",
    width: 2000,
    height: 1333,
  },
  phone: {
    src: "/images/phone.jpg",
    alt: "A 1970s mother on a kitchen wall phone with a toddler on her hip",
    focus: "40% 30%",
    width: 2000,
    height: 1239,
  },
  danny: {
    src: "/images/danny.jpg",
    alt: "Danny, with a dark beard, smiling",
    focus: "50% 20%",
    width: 1500,
    height: 1667,
  },
  nell: {
    src: "/images/nell.jpg",
    alt: "Nell in striped overalls, holding a hammer to her cheek",
    focus: "50% 15%",
    width: 1300,
    height: 1619,
  },
  otis: {
    src: "/images/otis.jpg",
    alt: "Otis in a cap and checked shirt, sawing",
    focus: "50% 10%",
    width: 1300,
    height: 1485,
  },
  dev: {
    src: "/images/dev.jpg",
    alt: "Dev in a green shirt and black cap, arms folded, against an orange wall",
    focus: "50% 20%",
    width: 1300,
    height: 1537,
  },
  arjun: {
    src: "/images/arjun.jpg",
    alt: "Arjun in a blue polo shirt, smiling",
    focus: "50% 10%",
    width: 1300,
    height: 1595,
  },
  kit: {
    src: "/images/kit.jpg",
    alt: "Kit in tan overalls against a pink wall, hands in pockets",
    focus: "50% 10%",
    width: 1300,
    height: 1982,
  },
  /** Its own wall color is in src/content/crew.ts, so the photo and the page are one pink. */
  kitCheers: {
    src: "/images/kit-cheers.jpg",
    alt: "Kit in tan overalls with both hands in the air, laughing",
    focus: "50% 12%",
    width: 1300,
    height: 1852,
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
