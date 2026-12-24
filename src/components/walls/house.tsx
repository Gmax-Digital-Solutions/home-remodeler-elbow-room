"use client";

import { useState } from "react";
import Link from "next/link";
import { bookHref, site } from "@/config/site";
import { dollars } from "@/content/jobs";
import { walls } from "@/content/walls";
import { plan, prices, wallIds, type WallId } from "@/lib/plan";
import { Fit } from "@/components/fit/fit";
import { Peek } from "@/components/ui/peek";

const share = (w: number) => ({ "--w": w }) as React.CSSProperties;
/** Where each wall stands, and where on it to push. The kitchen is 32% of the house, the dining room 28%. */
const stands: Record<WallId, { way: "up" | "across"; left: string; knob: React.CSSProperties }> = {
  dining: { way: "up", left: "32%", knob: { left: "32%", top: "calc(var(--plan) * 0.42)" } },
  yard: { way: "up", left: "60%", knob: { left: "60%", top: "calc(var(--plan) * 0.6)" } },
  living: { way: "across", left: "0", knob: { left: "16%", top: "calc(var(--plan) + 18px)" } },
};

/** The floor plan. Take a wall out and the rooms join, the photo widens and the price goes up. */
export function House() {
  const [out, setOut] = useState<WallId[]>([]);
  const now = plan(out);
  const isOut = (id: WallId) => out.includes(id);
  const flip = (id: WallId) => setOut(wallIds.filter((w) => (w === id ? !isOut(w) : isOut(w))));
  const bar = (id: WallId) => (
    <i
      aria-hidden="true"
      className="bar"
      data-way={stands[id].way}
      data-out={isOut(id)}
      style={{ left: stands[id].left, width: id === "living" ? "60%" : undefined }}
    />
  );

  return (
    <>
      <section className="stage house">
        <div className="plan">
          <div className="room bg-tomato" style={share(now.kitchen.width)}>
            <Peek image="apron" first />
            <Fit max={1.5} lines={[now.kitchen.name]} className="band" />
          </div>
          <div className="room bg-orange" style={share(now.dining.width)}>
            <Peek image="sunday" focus="62% 62%" on={now.dining.width > 0} />
            <Fit max={1.15} lines={[now.dining.name]} className="band" />
          </div>
          <div className="room bg-mint" style={share(now.yard.width)}>
            <p className="absolute top-5.5 right-3 left-[clamp(12px,1.6vw,28px)] max-w-[15em] text-lead max-wide:text-body">
              {walls.yard}
            </p>
            <Fit max={1.15} lines={[now.yard.name]} className="band" />
          </div>
          {bar("dining")}
          {bar("yard")}
        </div>
        <div className="downstairs">
          <div className="living" data-open={now.living.open}>
            <Fit max={1.15} lines={[now.living.name]} className="band" />
          </div>
          <div
            aria-live="polite"
            className="flex min-w-0 flex-1 flex-col justify-center border-l-(length:--thick) border-ink bg-white px-[clamp(10px,2.4vw,44px)]"
          >
            <Fit max={1.1} lines={[dollars(now.cost)]} className="text-[clamp(36px,5.6vw,104px)]" />
            <p className="mt-2 max-wide:text-[17px] max-wide:leading-tight">{now.takes}</p>
          </div>
          {bar("living")}
        </div>
        {wallIds.map((id) => (
          <button
            key={id}
            type="button"
            data-out={isOut(id)}
            onClick={() => flip(id)}
            aria-label={walls.buttons[id].push}
            className="knob"
            style={stands[id].knob}
          >
            Push
          </button>
        ))}
      </section>

      <section className="bg-pink px-gutter pt-6.5 pb-[clamp(70px,7vw,130px)]">
        <div className="grid gap-3 wide:grid-cols-3">
          {wallIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={isOut(id)}
              onClick={() => flip(id)}
              className="toggle"
            >
              <b>
                {isOut(id) ? "Put back: " : "Take out: "}
                {walls.buttons[id].name.toLowerCase()}
              </b>
              {walls.buttons[id].text.replace("{price}", dollars(prices[id]))}
            </button>
          ))}
        </div>
        <div className="mt-5.5 flex flex-wrap items-center justify-between gap-x-12.5 gap-y-5">
          <p className="max-w-[42em]">{walls.note}</p>
          {out.length > 0 && (
            <Link
              href={site.book.url ? bookHref : `${bookHref}?walls=${out.join(",")}`}
              className="btn w-75"
            >
              {walls.ask}
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
