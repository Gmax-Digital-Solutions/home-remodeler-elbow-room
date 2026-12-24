import type { Metadata } from "next";
import { asks } from "@/content/ask";
import { jobs, type Job } from "@/content/jobs";
import { walls } from "@/content/walls";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";
import { Ask } from "@/components/ui/ask";
import { Facts } from "@/components/ui/facts";
import { paint } from "@/components/ui/paint";
import { Photo } from "@/components/ui/photo";
import { House } from "@/components/walls/house";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Take a wall out of a floor plan and see the price. Wider doors, open kitchens and new rooms.",
};

/** From a wider door to a new room. */
const order: Job[] = Object.values<Job>(jobs).sort((a, b) => a.photo - b.photo);
const { price } = walls;

export default function WhatWeDo() {
  return (
    <>
      <section className="px-gutter py-[clamp(26px,3vw,52px)]">
        <Fit
          as="h1"
          max={1.4}
          lines={walls.title.wide}
          small={walls.title.small}
          className="text-[clamp(70px,10vw,190px)]"
        />
        <p className="mt-5 max-w-[34em] text-lead">
          <Fill text={walls.intro} />
        </p>
      </section>
      <House />

      <section className="px-gutter pt-[clamp(70px,7vw,130px)] pb-[clamp(30px,3vw,60px)] on-ink">
        <Fit as="h2" max={1.3} lines={walls.small} className="text-huge" />
      </section>
      {order.map((job, i) => (
        <JobRow key={job.slug} job={job} flip={i % 2 === 1} />
      ))}

      <section className="bg-orange px-gutter py-gap">
        <Fit as="h2" max={1.3} lines={price.title} className="text-huge" />
        <div className="mt-[clamp(30px,3.4vw,60px)] grid gap-x-17.5 gap-y-10 wide:grid-cols-[1.7fr_1fr]">
          {[price.covers, price.not].map((side) => (
            <div key={side.title}>
              <h3 className="firm text-mid">{side.title}</h3>
              <ul className="mt-5.5 ruled text-lead">
                {side.list.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Ask {...asks.walls} />
    </>
  );
}

/** The bigger the job, the wider its picture. The biggest gets the whole page. */
function JobRow({ job, flip }: { job: Job; flip: boolean }) {
  const words = (
    <>
      <p className="max-w-[28em] text-lead">{job.long}</p>
      <Facts job={job} extra />
    </>
  );
  if (job.photo >= 100)
    return (
      <section className={paint[job.wall]}>
        <div className="relative h-[clamp(440px,58vw,1000px)]">
          <Photo image={job.image} />
        </div>
        <div className="grid items-center gap-x-15 gap-y-6.5 px-gutter pt-[clamp(30px,3.4vw,64px)] pb-[clamp(70px,7vw,130px)] wide:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Fit as="h3" max={1.3} lines={job.lines} className="text-huge" />
          <div>{words}</div>
        </div>
      </section>
    );
  return (
    <section
      className={`flex items-center max-wide:flex-col ${flip ? "wide:flex-row-reverse" : ""} ${paint[job.wall]}`}
    >
      <div
        className="relative h-[clamp(380px,calc(28vw+var(--photo)*0.36vw),860px)] w-full shrink-0 wide:w-[calc(var(--photo)*1%)]"
        style={{ "--photo": job.photo } as React.CSSProperties}
      >
        <Photo image={job.image} sizes={`(width < 901px) 100vw, ${job.photo}vw`} />
      </div>
      <div className="w-full min-w-0 flex-1 px-gutter py-[clamp(40px,4.4vw,84px)]">
        <Fit as="h3" lines={job.lines} className="mb-5 text-big" />
        {words}
      </div>
    </section>
  );
}
