import { Suspense } from "react";
import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { phoneHref, site } from "@/config/site";
import { visit } from "@/content/visit";
import { Fit } from "@/components/fit/fit";
import { Photo } from "@/components/ui/photo";
import { Booking, BookingFromLink } from "@/components/visit/booking";

export const metadata: Metadata = {
  title: "Have us over",
  description:
    "Free, about an hour, and please don’t tidy up first. Pick a day and we’ll come and find the wall.",
};

const { hour, call } = visit;

export default function Visit() {
  return (
    <>
      <Suspense fallback={<Booking isDemo={isDemo} />}>
        <BookingFromLink isDemo={isDemo} />
      </Suspense>
      <section className="grid items-center bg-orange wide:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="relative h-[clamp(400px,48vw,840px)]">
          <Photo image="neighbor" sizes="(width < 901px) 100vw, 58vw" />
        </div>
        <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
          <Fit as="h2" lines={hour.title} className="text-big" />
          <ul className="mt-5.5 ruled text-lead">
            {hour.list.map((item) => (
              <li key={item.title}>
                <b className="font-bold">{item.title}</b> {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-pink">
        <div className="relative h-[clamp(400px,50vw,880px)]">
          <Photo image="phone" />
        </div>
        <div className="px-gutter pt-[clamp(28px,3vw,54px)] pb-[clamp(60px,6vw,110px)]">
          <Fit as="h2" max={1.3} lines={call.title} className="text-huge" />
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-12.5 gap-y-6">
            <p className="max-w-[28em] text-lead">{call.text}</p>
            <a href={phoneHref} className="btn w-70">
              {site.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
