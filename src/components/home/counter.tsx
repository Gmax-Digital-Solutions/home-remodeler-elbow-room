"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { fewest, inchesEach, most, verdict } from "@/lib/counter";
import { capital, inWords } from "@/lib/words";
import { Fit } from "@/components/fit/fit";
import { paint, type Wall } from "@/components/ui/paint";

const chairs: Wall[] = ["tomato", "pink", "ink", "orange", "white"];
const heights = [92, 78, 70, 84, 96, 74, 88, 46, 82, 94, 68, 86, 76, 80];
const { counter } = home;

/** Count your people, see how many inches each one gets, then move the wall. */
export function Counter() {
  const [people, setPeople] = useState(8);
  const [pushed, setPushed] = useState(false);
  const inches = inchesEach(people, pushed);

  return (
    <section className="bg-mint pt-[clamp(48px,5vw,96px)]">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5.5 px-gutter pb-[clamp(34px,4vw,70px)]">
        <div aria-live="polite" className="min-w-0 flex-[1_1_420px] max-wide:basis-full">
          <Fit
            as="h2"
            max={1.15}
            lines={[`${capital(inWords(inches))} inches each.`]}
            className="text-big"
          />
          <p className="mt-4 text-lead">{verdict(inches)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-label="One fewer"
            disabled={people <= fewest}
            onClick={() => setPeople(people - 1)}
            className="step disabled:opacity-40"
          >
            −
          </button>
          <p className="min-w-[5.4em] text-center firm text-mid">{people} people</p>
          <button
            type="button"
            aria-label="One more"
            disabled={people >= most}
            onClick={() => setPeople(people + 1)}
            className="step disabled:opacity-40"
          >
            +
          </button>
          <button
            type="button"
            aria-pressed={pushed}
            onClick={() => setPushed(!pushed)}
            className="btn w-65.5 btn-loud"
          >
            {pushed ? counter.back : counter.push}
          </button>
        </div>
      </div>
      <div
        className="seats"
        style={{ width: `${pushed ? 100 : (counter.before / counter.after) * 100}%` }}
      >
        {counter.names.slice(0, people).map((name, i) => (
          <div
            key={name}
            className={`seat ${paint[chairs[i % chairs.length]]}`}
            style={{ height: `${heights[i % heights.length]}%` }}
          >
            <Fit max={1.5} lines={[name]} />
          </div>
        ))}
      </div>
    </section>
  );
}
