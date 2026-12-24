# Customizing this site for a builder

Work down this list. Save a file and the running site updates by itself.

## 1. The business (`src/config/site.ts`)

Name, phone, address, license number, the area you work in, first-visit times, holidays and menu links.
There's no logo to redraw: the name is set in type, and in the footer it stretches to fill the page.

- **`area.zips`** are the first digits of the ZIP codes you serve. The form politely turns away the rest.
- **`visits`** are the days and start times people can ask for, and how many days' notice you need.

**Already using Houzz Pro, Jobber, Calendly or similar?** Paste the link into `book.url` and every "Have us
over" button goes there. Without it, a request arrives as an email. The site can't see your diary, so on a
live site it tells people you'll text **to confirm**.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `hialeah`, `keys`, `grove` or `beach`. For the client's own brand, copy a
block, rename it and change the five values: four light walls and one dark color for the words.

Then run `npm test`. It fails if any words would be hard to read.

## 3. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, `width` and `height`, and describe the picture in `alt`.
Use photos at least 2000 pixels wide. `focus` is who stays in view when the room is small.

- **`three`** is the first thing people see. Pick a crowded room, with one good face at `focus` and more
  people on both sides. That's what makes pushing the wall worth it.
- **`apron`** and **`sunday`** are the rooms on the floor plan. The same goes for them.
- **`kitCheers`** has a plain background. Put its color in `leave.color` in `src/content/crew.ts` and the
  photo and the page become one wall.

## 4. Jobs and prices (`src/content/jobs.ts`)

Home, "What we do" and the floor plan all read their prices from here, so change them once. `photo` is
how wide the picture is, in percent: a bigger job gets a bigger picture.

The house on the floor plan has three walls: into the dining room (`wall.price`), into the living room
(`wall.extra.price`, with a beam) and into the yard (`room.price`). Its wording is in `src/content/walls.ts`.

## 5. The words (`src/content`)

One file for each page. `{company}`, `{city}`, `{area}`, `{phone}` and `{license}` are filled in for you.

- **Headlines** are lists of lines. Each line fills the width, so keep them close to the same length. If a
  line looks too stretched, move a word.
- **`mess.ts`**: `yours` is how much of the house is still the family's that week, in percent.
- **`crew.ts`**: `days` says who's there. Use the `id` of each person.

## 6. Typefaces and icon

Put `.woff2` files in `src/fonts` and point to them in `src/app/layout.tsx`. The headline typeface has to be
a **variable font with a width axis** (`wdth`), or the words can't stretch. The browser tab icon is
`src/app/icon.svg`.

## Before a real builder goes live

- [ ] Replace every sample: people, prices, timings, phone number, address. Search `src` for `[`.
- [ ] Show the real license number. Florida expects contractors to include it in their advertising, so
      check the current rule with the state licensing board, for the electrician and plumber too.
- [ ] Use photos of rooms the client built, with the owners' permission, and of the real crew. See
      [CREDITS.md](CREDITS.md).
- [ ] The client confirms every promise the site makes: the same six people, a text at five, a kitchen in the
      garage, prices on paper first, no weekends, and free fixes for a year. A lawyer checks that last one,
      because it's a warranty.
- [ ] Check the starting prices and the ones for what turns up inside walls against real jobs.
- [ ] A lawyer reads `src/content/privacy.ts`. Then remove the `sample` line.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a request.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the panel
      and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
