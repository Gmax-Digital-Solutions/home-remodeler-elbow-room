"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { visit } from "@/content/visit";
import { walls } from "@/content/walls";
import { visitSchema, type VisitInput, type VisitResult } from "@/lib/forms";
import { clock, nextDays } from "@/lib/slots";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

/** `website` is a field people never see. Only bots fill it in. */
export async function askForVisit(input: VisitInput & { website?: string }): Promise<VisitResult> {
  if (input?.website) return { ok: true };
  const parsed = visitSchema.safeParse(input);
  if (!parsed.success) {
    const { path, message } = parsed.error.issues[0];
    const field = (["name", "phone", "zip"] as const).find((f) => f === path[0]);
    return { ok: false, field, message };
  }
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  const v = parsed.data;
  const day = nextDays(new Date()).find((d) => d.date === v.date)!;
  const pushed = v.walls.map((w) => walls.buttons[w].name.toLowerCase()).join("; ");
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject: `First visit: ${v.name}, ${day.long}, ${clock(v.time)}`,
      text: [
        `Name: ${v.name}`,
        `Phone: ${v.phone}`,
        `ZIP code: ${v.zip}`,
        `Asked for: ${day.long}, ${clock(v.time)}`,
        `Squashed room: ${visit.rooms.find((r) => r.id === v.room)!.name}`,
        `People on a loud Sunday: ${v.people}`,
        `Walls they pushed on the floor plan: ${pushed || "none"}`,
        "",
        "They’ve been told you’ll text them today or tomorrow to confirm. Check the diary, then text.",
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
