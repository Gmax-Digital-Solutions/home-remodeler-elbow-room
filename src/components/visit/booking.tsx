"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { askForVisit } from "@/app/actions";
import { site } from "@/config/site";
import { visit } from "@/content/visit";
import { walls as wallWords } from "@/content/walls";
import { isName, isNear, isPhone, isZip } from "@/lib/checks";
import { mostPeople, tooFar } from "@/lib/forms";
import { readWalls, type WallId } from "@/lib/plan";
import { clock, nextDays, type Day } from "@/lib/slots";
import { capital, family, inWords, list } from "@/lib/words";
import { Fit } from "@/components/fit/fit";
import { Trap, trapped } from "@/components/forms/trap";

const { problems: says, done: after } = visit;
const { times } = site.visits;

/* The days depend on today, so they can only be worked out in the visitor's browser. */
let week: Day[] | undefined;
const thisWeek = () => (week ??= nextDays(new Date()));
const never = () => () => {};

/** Brings the walls they pushed on the floor plan, if any. */
export function BookingFromLink({ isDemo }: { isDemo: boolean }) {
  return <Booking walls={readWalls(useSearchParams().get("walls"))} isDemo={isDemo} />;
}

export function Booking({ walls = [], isDemo }: { walls?: WallId[]; isDemo: boolean }) {
  const days = useSyncExternalStore(never, thisWeek, () => undefined);
  const [picked, setPicked] = useState<string>();
  const [time, setTime] = useState(times[Math.floor(times.length / 2)]);
  const [room, setRoom] = useState(visit.rooms[0]);
  const [people, setPeople] = useState(6);
  const [form, setForm] = useState({ name: "", phone: "", zip: "" });
  const [problems, setProblems] = useState({ name: "", phone: "", zip: "", form: "" });
  const [done, setDone] = useState(false);
  const [sending, send] = useTransition();

  const day = days?.find((d) => d.date === picked) ?? days?.[1];
  const when = day ? `${day.long} at ${clock(time)}` : "";

  function change(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value });
    setProblems({ ...problems, [field]: "", form: "" });
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !day) return;
    const found = {
      name: isName(form.name) ? "" : says.name,
      phone: isPhone(form.phone) ? "" : says.phone,
      zip: !isZip(form.zip) ? says.zip : isNear(form.zip) ? "" : tooFar,
      form: "",
    };
    setProblems(found);
    const first = (["name", "phone", "zip"] as const).find((f) => found[f]);
    if (first) {
      const field = e.currentTarget.elements.namedItem(first);
      return field instanceof HTMLElement ? field.focus() : undefined;
    }
    const website = trapped(e.currentTarget);
    send(async () => {
      const result = await askForVisit({
        ...form,
        room: room.id,
        people,
        walls,
        date: day.date,
        time,
        website,
      });
      if (result.ok) setDone(true);
      else setProblems({ ...found, [result.field ?? "form"]: result.message });
    });
  }

  const sign = done
    ? isDemo
      ? ["See you", `${day?.weekday},`, `${clock(time)}.`]
      : ["Talk to", "you soon."]
    : [
        `${isName(form.name) ? family(form.name) : "Your name"},`,
        people === 1 ? "one person," : `${inWords(people)} people,`,
        `${room.sign}.`,
        day?.weekday ?? "One day",
        `at ${clock(time)}?`,
      ];

  return (
    <section className="grid bg-pink wide:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
        <Fit as="h1" lines={visit.title} className="text-big" />
        <p className="mt-5 mb-12.5 max-w-[26em] text-lead">{visit.intro}</p>
        {done ? (
          <div
            tabIndex={-1}
            ref={(el) => el?.focus({ preventScroll: true })}
            className="outline-none"
          >
            <h2 className="firm text-mid">{isDemo ? after.demo : after.live}</h2>
            <p className="mt-4 mb-6.5 max-w-[26em] text-lead">
              {(isDemo ? after.text : after.liveText).replace("{when}", when)}
            </p>
            <button type="button" onClick={() => setDone(false)} className="btn w-60">
              {after.change}
            </button>
            {isDemo && <p className="mt-5.5 max-w-[30em] text-[18px]">{after.sample}</p>}
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <Question title={visit.room}>
              <div className="flex flex-wrap gap-2.5">
                {visit.rooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={r === room}
                    onClick={() => setRoom(r)}
                    className="chip"
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              {walls.length > 0 && (
                <p className="mt-4 max-w-[30em]">
                  {visit.walls.replace(
                    "{walls}",
                    list(walls.map((w) => wallWords.buttons[w].name.toLowerCase())),
                  )}
                </p>
              )}
            </Question>
            <Question title={visit.people}>
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  aria-label="One fewer"
                  onClick={() => setPeople(Math.max(1, people - 1))}
                  className="step"
                >
                  −
                </button>
                <p aria-live="polite" className="min-w-[5em] text-center firm text-mid">
                  {people} {people === 1 ? "person" : "people"}
                </p>
                <button
                  type="button"
                  aria-label="One more"
                  onClick={() => setPeople(Math.min(mostPeople, people + 1))}
                  className="step"
                >
                  +
                </button>
              </div>
            </Question>
            <Question title={visit.day}>
              <div className="flex flex-wrap gap-2.5">
                {(days ?? Array<undefined>(6).fill(undefined)).map((d, i) => (
                  <button
                    key={d?.date ?? i}
                    type="button"
                    disabled={!d}
                    aria-pressed={!!d && d.date === day?.date}
                    onClick={() => d && setPicked(d.date)}
                    className="chip min-w-24"
                  >
                    {d?.short ?? "\u00a0"}
                    {d && <span className="sr-only">, {d.long}</span>}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={t === time}
                    onClick={() => setTime(t)}
                    className="chip"
                  >
                    {capital(clock(t))}
                  </button>
                ))}
              </div>
            </Question>
            <Question title={visit.who} className="max-w-140">
              <Field
                id="name"
                words={visit.name}
                autoComplete="family-name"
                maxLength={60}
                value={form.name}
                problem={problems.name}
                change={(v) => change("name", v)}
              />
              <Field
                id="phone"
                type="tel"
                words={visit.phone}
                autoComplete="tel"
                maxLength={40}
                value={form.phone}
                problem={problems.phone}
                change={(v) => change("phone", v)}
              />
              <Field
                id="zip"
                words={visit.zip}
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={10}
                value={form.zip}
                problem={problems.zip}
                change={(v) => change("zip", v)}
              />
              <Trap />
            </Question>
            <button type="submit" aria-disabled={sending} className="btn w-75">
              {sending ? visit.sending : visit.button}
            </button>
            <p role="alert" className="font-semibold not-empty:mt-3">
              {problems.form}
            </p>
            <p className="mt-4.5 max-w-[30em] text-[18px]">
              {visit.small}{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                {visit.privacy}
              </Link>
            </p>
          </form>
        )}
      </div>
      {/* The same thing the form says, only bigger, so screen readers can skip it. */}
      <div aria-hidden="true" className="bg-tomato">
        <div className="sign">
          <Fit max={1.25} lines={sign} />
        </div>
      </div>
    </section>
  );
}

function Question({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className={`mb-11.5 min-w-0 ${className}`}>
      <legend className="mb-4.5 firm text-[clamp(26px,2.3vw,38px)]">{title}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  id,
  words,
  problem,
  change,
  ...input
}: {
  id: string;
  words: { label: string; example: string };
  problem: string;
  change: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <div className="mb-4.5">
      <label htmlFor={id} className="mb-2 block font-semibold">
        {words.label}
      </label>
      <input
        id={id}
        name={id}
        type="text"
        placeholder={words.example}
        {...input}
        onChange={(e) => change(e.target.value)}
        aria-invalid={!!problem}
        aria-describedby={`${id}-problem`}
        className="field placeholder:text-ink/65"
      />
      <p id={`${id}-problem`} role="alert" className="font-semibold not-empty:mt-2">
        {problem}
      </p>
    </div>
  );
}
