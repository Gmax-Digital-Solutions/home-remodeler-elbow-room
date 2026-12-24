import { z } from "zod";
import { site } from "@/config/site";
import { visit } from "@/content/visit";
import { isName, isNear, isPhone, isZip } from "./checks";
import { wallIds } from "./plan";
import { nextDays } from "./slots";

const { problems } = visit;
export const tooFar = problems.far.replace("{county}", site.area.county);
export const mostPeople = 20;

/** Checked again on the server, so nobody can skip the rules on the page. */
export const visitSchema = z.object({
  name: z.string().trim().max(60, "That name is too long.").refine(isName, problems.name),
  phone: z.string().trim().max(40).refine(isPhone, problems.phone),
  zip: z.string().trim().refine(isZip, problems.zip).refine(isNear, tooFar),
  room: z.enum(visit.rooms.map((r) => r.id)),
  people: z.number().int().min(1).max(mostPeople),
  walls: z.array(z.enum(wallIds)).max(wallIds.length),
  date: z.string().refine((v) => nextDays(new Date()).some((d) => d.date === v), problems.day),
  time: z.enum(site.visits.times),
});

export type VisitInput = z.input<typeof visitSchema>;
export type VisitResult =
  { ok: true } | { ok: false; field?: "name" | "phone" | "zip"; message: string };
