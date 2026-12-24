import { existsSync, readdirSync } from "node:fs";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { days, crew, people } from "@/content/crew";
import { home } from "@/content/home";
import { jobs } from "@/content/jobs";
import { weeks } from "@/content/mess";
import { visit } from "@/content/visit";
import { readTrial } from "@/components/demo/store";
import { isNear, isPhone, isZip } from "@/lib/checks";
import { contrast, rgb } from "@/lib/color";
import { inchesEach, verdict } from "@/lib/counter";
import { createFit } from "@/lib/fit";
import { visitSchema } from "@/lib/forms";
import { plan, readWalls, wallIds } from "@/lib/plan";
import { clock, nextDays } from "@/lib/slots";
import { capital, family, inWords, list } from "@/lib/words";

const sets = Object.values(palettes).map((p: Palette) => [p.label, p] as const);

describe("colors", () => {
  it.each(sets)("%s: words stay readable on every wall", (_, p) => {
    for (const wall of ["tomato", "pink", "orange", "mint"] as const)
      expect(contrast(rgb(p.ink), rgb(p[wall])), wall).toBeGreaterThanOrEqual(4.5);
    expect(contrast(rgb(p.ink), rgb("#FFFFFF"))).toBeGreaterThanOrEqual(4.5);
  });
  it.each(sets)("%s: works on the wall that matches Kit's photo", (_, p) => {
    expect(contrast(rgb(p.ink), rgb(crew.leave.color))).toBeGreaterThanOrEqual(4.5);
  });
});

describe("photos", () => {
  it.each(Object.entries(images))("%s is there, described and the right size", async (_, photo) => {
    expect(existsSync(`public${photo.src}`)).toBe(true);
    expect(photo.alt.length).toBeGreaterThan(3);
    const { width, height } = await sharp(`public${photo.src}`).metadata();
    expect([width, height]).toEqual([photo.width, photo.height]);
  });
  it("has no strays", () => {
    const used = Object.values(images).map((i) => i.src.replace("/images/", ""));
    expect(readdirSync("public/images").sort()).toEqual(used.sort());
  });
});

describe("words that fit", () => {
  const { solve } = createFit();
  /* A made-up line: 4 em wide at half width, 12 em at one and a half. */
  const widths = [4, 5, 6, 7, 8, 9, 10, 11, 12];
  it("finds the letter width that fills the room", () => {
    expect(solve(widths, 8, 1.2)).toEqual({ width: 100, size: 1 });
    expect(solve(widths, 6.5, 1.2)).toEqual({ width: 81.25, size: 1 });
  });
  it("shrinks when a room is too small, and never spills", () => {
    expect(solve(widths, 2, 1.2)).toEqual({ width: 50, size: 0.5 });
  });
  it("grows only as far as it may", () => {
    expect(solve(widths, 13.2, 1.5).size).toBeCloseTo(1.1);
    expect(solve(widths, 40, 1.5)).toEqual({ width: 150, size: 1.5 });
  });
  it("can be written into the page by itself", () => {
    expect(() => new Function(`return (${createFit})()`)()).not.toThrow();
  });
});

describe("the floor plan", () => {
  const every = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => wallIds.filter((_, i) => n & (1 << i)));
  it.each(every.map((out) => [out.join("+") || "nothing", out] as const))(
    "%s: the rooms fill the house and the price adds up",
    (_, out) => {
      const p = plan(out);
      expect(p.kitchen.width + p.dining.width + p.yard.width).toBe(100);
      const cost = { dining: 9500, living: 18500, yard: 140000 };
      expect(p.cost).toBe(out.reduce((sum, id) => sum + cost[id], 0));
      expect(p.takes).toBeTruthy();
    },
  );
  it("only accepts real walls from a link", () => {
    expect(readWalls("yard,dining,roof")).toEqual(["dining", "yard"]);
    expect(readWalls(null)).toEqual([]);
  });
});

describe("the counter", () => {
  it("does the sums", () => {
    expect(inchesEach(8, false)).toBe(12);
    expect(inchesEach(8, true)).toBe(21);
    expect(inchesEach(7, true)).toBe(24);
  });
  it("says what that's like", () => {
    const { says } = home.counter;
    expect([24, 20, 12, 6].map(verdict)).toEqual([
      says.roomy,
      says.fine,
      says.tight,
      says.squashed,
    ]);
  });
  it("can say every number it needs", () => {
    for (let n = 3; n <= home.counter.names.length; n++)
      for (const pushed of [false, true])
        expect(inWords(inchesEach(n, pushed))).toMatch(/^[a-z-]+$/);
    expect(capital(inWords(56))).toBe("Fifty-six");
  });
});

describe("content", () => {
  it("only sends people who exist", () => {
    const ids = people.map((p) => p.id);
    for (const d of days) for (const id of d.who) expect(ids).toContain(id);
    for (const id of home.crew.show)
      expect(people.find((p) => p.id === id)?.short, id).toBeTruthy();
  });
  it("gives every week a believable share of the house", () => {
    for (const w of weeks) {
      expect(w.yours).toBeGreaterThanOrEqual(25);
      expect(w.yours).toBeLessThanOrEqual(100);
      expect(!!w.ours).toBe(w.yours < 100);
    }
  });
  it("has jobs from small to big", () => {
    const sorted = Object.values(jobs).sort((a, b) => a.photo - b.photo);
    expect(sorted.map((j) => j.price)).toEqual(sorted.map((j) => j.price).sort((a, b) => a - b));
  });
});

describe("names", () => {
  it.each([
    ["Ortiz", "The Ortizes"],
    ["Smith", "The Smiths"],
    ["Maria Jones", "The Joneses"],
    [" Ana de la Cruz ", "The de la Cruzes"],
    ["Walsh", "The Walshes"],
  ])("%s", (name, sign) => expect(family(name)).toBe(sign));
  it("lists things", () => {
    expect([[], ["a"], ["a", "b"], ["a", "b", "c"]].map(list)).toEqual([
      "",
      "a",
      "a and b",
      "a, b and c",
    ]);
  });
});

describe("visits", () => {
  it("skips weekends and holidays, and gives two days' notice", () => {
    const dates = nextDays(new Date("2026-12-23T15:00:00Z")).map((d) => d.date);
    expect(dates).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-04",
      "2027-01-05",
    ]);
  });
  it("goes by the date in Florida", () => {
    // Already Tuesday in London, still Monday evening in Miami.
    expect(nextDays(new Date("2026-06-02T02:00:00Z"), 1)[0].date).toBe("2026-06-03");
  });
  it("says the time", () => {
    expect(["8:00", "12:00", "16:30"].map(clock)).toEqual(["8\u00a0am", "noon", "4:30\u00a0pm"]);
  });
});

describe("the form", () => {
  const good = () => ({
    name: "Ortiz",
    phone: "(305) 555-0142",
    zip: "33145",
    room: visit.rooms[0].id,
    people: 6,
    walls: ["dining" as const],
    date: nextDays(new Date())[0].date,
    time: site.visits.times[0],
  });
  const problem = (change: object) =>
    visitSchema.safeParse({ ...good(), ...change }).error?.issues[0].path[0];
  it("accepts a good one", () => expect(visitSchema.safeParse(good()).success).toBe(true));
  it("spots each kind of mistake", () => {
    expect(problem({ name: "  " })).toBe("name");
    expect(problem({ phone: "555-0142" })).toBe("phone");
    expect(problem({ zip: "3314" })).toBe("zip");
    expect(problem({ zip: "10001" })).toBe("zip");
    expect(problem({ date: "2020-01-01" })).toBe("date");
    expect(problem({ time: "3:00" })).toBe("time");
    expect(problem({ people: 400 })).toBe("people");
    expect(problem({ walls: ["roof"] })).toBe("walls");
  });
  it("knows where they work", () => {
    expect([isZip("33012"), isNear("33012"), isNear("33301"), isPhone("1 305 555 0142")]).toEqual([
      true,
      true,
      false,
      true,
    ]);
  });
});

describe("the Make it yours panel", () => {
  it("cleans up whatever arrives in a link", () => {
    expect(readTrial({ company: "  Big   Table ", city: 4, palette: "nope" })).toEqual({
      company: "Big Table ",
      city: "",
      palette: site.palette,
    });
    expect(readTrial({ company: "x".repeat(99) }).company).toHaveLength(36);
  });
});
