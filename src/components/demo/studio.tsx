"use client";

import { useState } from "react";
import { paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { resetTrial, setTrial, useTrial } from "./store";

const box = "mt-1 field h-12 px-3 text-[18px] placeholder:text-ink/75";

/** Lets a visiting owner see the site with their own name and colors. Demo only. */
export function Studio() {
  const trial = useTrial();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  async function share() {
    const url = new URL("/", window.location.origin);
    if (trial.company.trim()) url.searchParams.set("company", trial.company.trim());
    if (trial.city.trim()) url.searchParams.set("city", trial.city.trim());
    url.searchParams.set("palette", trial.palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setLink("Link copied");
    } catch {
      setLink(url.href);
    }
  }

  if (!open)
    return (
      <button
        type="button"
        data-demo-banner=""
        onClick={() => setOpen(true)}
        className="fixed right-2 bottom-3 z-40 rounded-md border-3 border-ink bg-white px-4 py-2.5 firm text-[15px] text-ink hover:bg-ink hover:text-white wide:right-4 wide:bottom-0 wide:rounded-b-none wide:border-b-0 wide:px-5 wide:py-1.5 wide:text-fine"
      >
        <span className="max-wide:hidden">Demo site. </span>Make it yours
      </button>
    );

  return (
    <section
      aria-label="Make it yours"
      data-demo-banner=""
      data-lenis-prevent=""
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed right-4 bottom-4 z-40 max-h-[calc(100dvh-32px)] w-[min(360px,calc(100vw-32px))] overflow-y-auto rounded-lg border-4 border-ink bg-white p-5 text-fine text-ink"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="firm text-[27px]">See it as your business</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="py-1.5 underline underline-offset-4"
        >
          Close
        </button>
      </div>
      <label className="mt-3 block font-bold">
        Business name
        <input
          autoFocus
          type="text"
          maxLength={36}
          value={trial.company}
          placeholder={site.name}
          onChange={(e) => setTrial({ company: e.target.value })}
          className={box}
        />
      </label>
      <label className="mt-3 block font-bold">
        City
        <input
          type="text"
          maxLength={28}
          value={trial.city}
          placeholder={site.contact.city}
          onChange={(e) => setTrial({ city: e.target.value })}
          className={box}
        />
      </label>
      <div role="group" aria-label="Colors" className="mt-4">
        <p className="font-bold">Colors</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {paletteIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={trial.palette === id}
              onClick={() => setTrial({ palette: id })}
              className="flex min-h-13 flex-col justify-center gap-1.5 rounded-md border-3 border-ink px-2.5 py-2 text-left leading-tight font-bold aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span aria-hidden="true" className="flex w-full overflow-hidden rounded-sm">
                {(["tomato", "pink", "orange", "mint", "ink"] as const).map((k) => (
                  <span key={k} className="h-3 flex-1" style={{ background: palettes[id][k] }} />
                ))}
              </span>
              {palettes[id].label}
            </button>
          ))}
        </div>
      </div>
      <a
        href={site.agency.url}
        target="_blank"
        rel="noopener"
        className="mt-5 btn flex btn-small w-full"
      >
        Ask {site.agency.short} to build yours
      </a>
      <div className="mt-2 flex justify-between gap-4">
        <button type="button" onClick={share} className="py-2 underline underline-offset-4">
          Copy a link to this version
        </button>
        <button
          type="button"
          onClick={() => {
            resetTrial();
            setLink("");
          }}
          className="py-2 underline underline-offset-4"
        >
          Start over
        </button>
      </div>
      <p role="status" className="break-all">
        {link}
      </p>
    </section>
  );
}
