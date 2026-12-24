"use client";

import { useState } from "react";
import { crew, days, people } from "@/content/crew";
import { capital, inWords, list } from "@/lib/words";
import { Fit } from "@/components/fit/fit";
import { paint } from "@/components/ui/paint";
import { Photo } from "@/components/ui/photo";

/** Pick a day. Whoever is there gets the room, and the rest squeeze up at the side. */
export function Today() {
  const [at, setAt] = useState(1);
  const day = days[at];
  const here = people.filter((p) => day.who.includes(p.id));
  const alone = here.length === 1;
  const who =
    here.length === people.length
      ? `All ${inWords(people.length)}.`
      : `${alone ? "Just " : ""}${list(here.map((p) => p.name))}.`;

  return (
    <section className="bg-orange">
      <div className="px-gutter pt-[clamp(26px,3vw,56px)] pb-[clamp(24px,2.6vw,46px)]">
        <Fit
          as="h1"
          max={1.4}
          lines={crew.title.wide}
          small={crew.title.small}
          className="text-[clamp(66px,9.4vw,178px)]"
        />
        <div role="group" aria-label={crew.pick} className="mt-7 flex flex-wrap gap-2.5">
          {days.map((d, i) => (
            <button
              key={d.name}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className="chip"
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>
      <div className="today">
        {people.map((p) => {
          const on = here.includes(p);
          return (
            <div key={p.id} data-here={on} aria-hidden={!on} className="person">
              <Photo
                image={p.image}
                first={days[1].who.includes(p.id)}
                sizes="(width < 901px) 85vw, 60vw"
              />
              <Fit max={1.3} lines={[alone && on ? p.full : p.name]} className={paint[p.wall]} />
            </div>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="min-h-[9em] px-gutter pt-6.5 pb-[clamp(60px,6vw,110px)] text-lead"
      >
        <span className="block max-w-[34em]">
          <b className="font-bold">{capital(who)}</b> {day.text}
        </span>
      </p>
    </section>
  );
}
