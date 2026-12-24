import type { Metadata } from "next";
import { asks } from "@/content/ask";
import { mess } from "@/content/mess";
import { Fit } from "@/components/fit/fit";
import { Weeks } from "@/components/mess/weeks";
import { Ask } from "@/components/ui/ask";
import { paint, type Wall } from "@/components/ui/paint";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "The messy part",
  description:
    "You’ll hate us in week three. All nine weeks of a new kitchen, with the dust left in.",
};

const { texts, inside, dog } = mess;

export default function MessyPart() {
  return (
    <>
      <section>
        <div className="relative h-[clamp(420px,46vw,820px)]">
          <Photo image="rubble" first />
        </div>
        <div className="px-gutter pt-[clamp(26px,3vw,54px)] pb-[clamp(60px,6vw,110px)]">
          <Fit as="h1" max={1.4} lines={mess.title} className="text-[clamp(66px,10vw,190px)]" />
          <p className="mt-6 max-w-[32em] text-lead">{mess.intro}</p>
        </div>
      </section>
      <Weeks />

      <section className="bg-mint px-gutter py-gap">
        <Fit as="h2" max={1.3} lines={texts.title} className="text-huge" />
        <p className="mt-6 mb-9 max-w-[30em] text-lead">{texts.intro}</p>
        <ul className="grid gap-3">
          {texts.list.map((m) => (
            <li
              key={m.day}
              className={`message ${paint[m.wall as Wall]}`}
              style={{ width: `${m.width}%` }}
            >
              <b className="font-bold">{m.day}</b> {m.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid bg-orange wide:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="relative min-h-[clamp(380px,52vw,900px)]">
          <Photo image="strip" sizes="(width < 901px) 100vw, 47vw" />
        </div>
        <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
          <Fit as="h2" lines={inside.title} className="text-big" />
          <p className="mt-5 mb-7.5 text-lead">{inside.intro}</p>
          <div>
            {inside.list.map((item) => (
              <details key={item.name} className="find">
                <summary>
                  {item.name}
                  <span>{item.price}</span>
                </summary>
                <p className="max-w-[32em] pb-6.5">{item.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="grid items-center bg-pink wide:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
          <Fit as="h2" lines={dog.title} className="text-big" />
          <p className="mt-5.5 max-w-[26em] text-lead">{dog.text}</p>
        </div>
        <div className="relative h-[clamp(380px,46vw,800px)] max-wide:-order-1">
          <Photo image="dog" sizes="(width < 901px) 100vw, 45vw" />
        </div>
      </section>
      <Ask {...asks.mess} />
    </>
  );
}
