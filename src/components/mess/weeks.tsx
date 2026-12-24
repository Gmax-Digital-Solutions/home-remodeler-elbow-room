"use client";

import { useState } from "react";
import { mess, weeks } from "@/content/mess";
import { Fit } from "@/components/fit/fit";
import { paint } from "@/components/ui/paint";
import { Peek } from "@/components/ui/peek";

const last = weeks.length - 1;
const photos = [...new Set(weeks.map((w) => w.image))];
const share = (w: number) => ({ "--w": w }) as React.CSSProperties;
const { slider } = mess;

/** Your half of the house and ours. The wall moves every week. */
export function Weeks() {
  const [at, setAt] = useState(0);
  const week = weeks[at];
  return (
    <section className="on-ink">
      <div className="stage">
        <div className="weeks">
          <div className={`yours ${paint[week.wall]}`} style={share(week.yours)}>
            {photos.map((image) => (
              <Peek key={image} image={image} on={image === week.image} />
            ))}
            {/* With the whole width to itself, it goes on one line. */}
            <Fit
              max={1.1}
              lines={week.yours > 80 ? [week.title.join(" ")] : week.title}
              small={week.title}
              className="band"
            />
          </div>
          <div className="ours" style={share(100 - week.yours)}>
            <Peek image="rubble" focus="62% 50%" on={week.yours < 100} />
            <Fit max={1.75} lines={[week.ours || " "]} className="band" />
          </div>
        </div>
      </div>
      <div className="px-gutter pt-8.5 pb-[clamp(60px,6vw,110px)]">
        <h2 className="mb-1.5 firm text-mid">{week.name}</h2>
        <input
          type="range"
          min={0}
          max={last}
          value={at}
          aria-label={slider.label}
          aria-valuetext={`${week.name}. ${week.title.join(" ")}`}
          onChange={(e) => setAt(+e.target.value)}
          className="range"
        />
        <div
          aria-live="polite"
          className="mt-4.5 grid gap-x-15 gap-y-4.5 wide:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]"
        >
          <p className="min-h-[5.6em] text-lead">{week.text}</p>
          {(["noise", "dinner"] as const).map((k) => (
            <p key={k}>
              <b className="font-bold">{slider[k]}</b>
              <br />
              {week[k]}
            </p>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            aria-disabled={at === 0}
            onClick={() => setAt(Math.max(0, at - 1))}
            className="btn w-32.5 bg-pink text-ink aria-disabled:opacity-40"
          >
            {slider.back}
          </button>
          <button
            type="button"
            aria-disabled={at === last}
            onClick={() => setAt(Math.min(last, at + 1))}
            className="btn w-47.5 btn-loud aria-disabled:opacity-40"
          >
            {slider.next}
          </button>
        </div>
      </div>
    </section>
  );
}
