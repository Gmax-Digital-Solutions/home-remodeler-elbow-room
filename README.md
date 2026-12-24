# Elbow Room: demo remodeler website by GMAX Digital Solutions

Elbow Room is a **made-up** remodeler in Miami, Florida. This is a portfolio demo of a website for Florida
home builders and remodelers, built so it can become a real one by editing a few files.

> **All content is sample data.** The business, people, prices, timings and contact details are invented,
> and the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

Nobody dreams about a remodel. They dream about having everyone over. So this site starts as a kitchen
that's too small, and **you push the wall back yourself**.

- **Words are exactly as wide as the room they're in.** Every headline stretches or squeezes to fill its
  space. Push the wall and the photo, the words and the people all get room.
- **Color fills the wall.** Five colors, edge to edge, from two photos of a 1950s kitchen. No gradients,
  shadows or tints.
- **It's honest about the mess.** "You'll hate us in week three", starting prices, and what turns up
  inside old walls.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3100>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                  | Edit                     |
| ------------------------------------------ | ------------------------ |
| Name, phone, area you work in, visit times | `src/config/site.ts`     |
| Colors                                     | `src/config/palettes.ts` |
| Photos                                     | `src/config/images.ts`   |
| Jobs, prices and timings                   | `src/content/jobs.ts`    |
| The crew, and who comes on which day       | `src/content/crew.ts`    |
| The nine weeks                             | `src/content/mess.ts`    |
| Wording of every other page                | `src/content/*.ts`       |

## The interactive parts

- **Push the wall** (Home): drag it, use the arrow keys, or scroll.
- **How many for dinner?** (Home): count your people and see how many inches each one gets.
- **Take a wall out** (What we do): a floor plan with three walls. The rooms join, the photo widens and
  the price adds up. "Have us look at that" brings those walls along to the booking form.
- **Nine weeks** (The messy part): your half of the house and the builder's, with the wall moving weekly.
- **Who's in your kitchen?** (Who's coming): pick a day and the right people get the room.
- **The sign** (Have us over): the form, read back in very big letters while you fill it in.

Every one of them works with a keyboard and with a finger. Visitors who ask their device for less
motion get the same pages without the movement.

## How the words fit

`src/lib/fit.ts` measures each line at nine letter widths, once, then works out the one that fills the
room. The headline typeface is a variable font that goes from half width to one and a half. Use the `<Fit>`
component for any new headline: `<Fit as="h2" lines={["Two lines,", "both full width."]} />`.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their business name and city and switch colors. It changes
only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Big+Table+Builders&city=Tampa&palette=keys
```

`palette` is `hialeah`, `keys`, `grove` or `beach`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis smooth scroll,
Zod, and Resend for optional email. Vitest and ESLint for checks. There is no database.

| Command             | What it does                                               |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                               |
| `npm test`          | Checks colors, photos, prices, the floor plan and the form |
| `npm run typecheck` | Catches mistakes in the config and content files           |
| `npm run lint`      | Code checks                                                |
| `npm run build`     | Builds the live version                                    |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Anybody and Instrument Sans are used under the SIL Open Font License
(`src/fonts`).
