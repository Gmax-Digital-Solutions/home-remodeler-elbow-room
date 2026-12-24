"use client";

import { useState } from "react";
import { jobs, type Job } from "@/content/jobs";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";
import { Facts } from "@/components/ui/facts";
import { paint } from "@/components/ui/paint";
import { Photo } from "@/components/ui/photo";

const list: Job[] = Object.values(jobs);

/** Four jobs. The open one gets the room. */
export function Jobs() {
  const [open, setOpen] = useState(list[0].slug);
  return list.map((job) => {
    const on = job.slug === open;
    return (
      <div
        key={job.slug}
        className={`grid wide:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] ${paint[job.wall]}`}
      >
        <div className="self-center">
          <h3>
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`job-${job.slug}`}
              onClick={() => setOpen(job.slug)}
              className="flex min-h-[clamp(96px,9.4vw,170px)] w-full flex-col justify-center px-gutter py-3.5 text-left"
            >
              <Fit as="span" lines={[job.name]} className="block w-full text-big" />
            </button>
          </h3>
          <div id={`job-${job.slug}`} hidden={!on} className="px-gutter pb-10">
            <p className="max-w-[26em] text-lead">
              <Fill text={job.short} />
            </p>
            <Facts job={job} />
          </div>
        </div>
        <div
          className={`relative overflow-hidden ${on ? "min-h-[clamp(300px,36vw,640px)]" : "max-wide:hidden"}`}
        >
          <Photo image={job.image} sizes="(width < 901px) 100vw, 53vw" />
        </div>
      </div>
    );
  });
}
