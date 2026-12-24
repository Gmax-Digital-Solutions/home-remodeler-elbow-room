"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { people } from "@/content/crew";
import Link from "next/link";
import { Fit } from "@/components/fit/fit";
import { paint } from "@/components/ui/paint";
import { Panels } from "@/components/ui/panels";

const three = home.crew.show.flatMap((id) => people.find((p) => p.id === id) ?? []);

/** Three of the crew, elbow to elbow. */
export function Crew() {
  const [open, setOpen] = useState(three[0].id);
  const who = three.find((p) => p.id === open)!;
  return (
    <>
      <Panels
        grow={2.1}
        open={open}
        setOpen={setOpen}
        panels={three.map((p) => ({
          id: p.id,
          image: p.image,
          label: (
            <span
              className={`absolute inset-x-0 bottom-0 px-[clamp(10px,1.4vw,26px)] pt-3.5 pb-4 ${paint[p.wall]}`}
            >
              <Fit
                as="span"
                max={1.05}
                lines={[p.id === open ? p.full : p.name]}
                className="panel-name text-big"
              />
            </span>
          ),
        }))}
      />
      <div className="flex min-h-[8em] flex-wrap items-center justify-between gap-x-12.5 gap-y-6 px-gutter pt-6.5 pb-[clamp(70px,7vw,130px)]">
        <p aria-live="polite" className="max-w-[32em] text-lead">
          <b className="font-bold">{who.full}</b> {who.short}
        </p>
        <Link href="/whos-coming" className="btn w-75">
          {home.crew.more}
        </Link>
      </div>
    </>
  );
}
