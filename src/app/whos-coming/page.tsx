import type { Metadata } from "next";
import { asks } from "@/content/ask";
import { crew, people } from "@/content/crew";
import { Today } from "@/components/crew/today";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";
import { Ask } from "@/components/ui/ask";
import { paint } from "@/components/ui/paint";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "Who’s coming",
  description: "Six people, no strangers. See who’s in your kitchen on which day.",
};

const { six, story, house, leave } = crew;

export default function WhosComing() {
  return (
    <>
      <Today />

      <section className="px-gutter pt-gap pb-[clamp(34px,4vw,70px)] on-ink">
        <Fit as="h2" max={1.3} lines={six.title} className="text-huge" />
        <p className="mt-6 max-w-[32em] text-lead">{six.text}</p>
      </section>
      <ul className="grid wide:grid-cols-3">
        {people.map((p) => (
          <li
            key={p.id}
            className={`px-[clamp(20px,2.6vw,48px)] py-[clamp(30px,3.2vw,60px)] wide:min-h-85 ${paint[p.card]}`}
          >
            <Fit as="h3" max={1.1} lines={[p.full]} className="text-big" />
            <p className="mt-3.5 font-bold">{p.job}</p>
            <p className="mt-2">{p.bio}</p>
            <p className="mt-4">
              <b className="font-bold">Ask about:</b> {p.ask}
            </p>
          </li>
        ))}
      </ul>

      <section className="grid items-center bg-pink wide:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="relative h-[clamp(420px,52vw,900px)]">
          <Photo image="apron" sizes="(width < 901px) 130vw, 58vw" />
        </div>
        <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
          <Fit as="h2" lines={story.title} className="text-big" />
          {story.text.map((t) => (
            <p key={t} className="mt-5 text-lead">
              {t}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-white px-gutter py-gap">
        <Fit as="h2" max={1.3} lines={house.title} className="text-huge" />
        <ul className="mt-[clamp(36px,4vw,70px)] grid gap-[clamp(24px,3.4vw,64px)] wide:grid-cols-3">
          {house.list.map((item) => (
            <li key={item.title}>
              <Fit as="h3" lines={[item.title]} className="text-mid" />
              <p className="mt-3.5">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-[clamp(36px,4vw,70px)] max-w-[44em] border-t-4 border-ink pt-5.5">
          <Fill text={house.papers} />
        </p>
      </section>

      <section
        className="grid items-center wide:grid-cols-2"
        style={{ backgroundColor: leave.color }}
      >
        <div className="px-gutter py-[clamp(40px,4.4vw,84px)]">
          <Fit as="h2" lines={leave.title} className="text-huge" />
          <p className="mt-6 max-w-[26em] text-lead">{leave.text}</p>
        </div>
        <div className="relative h-[clamp(480px,58vw,1000px)]">
          <Photo image="kitCheers" sizes="(width < 901px) 100vw, 50vw" />
        </div>
      </section>
      <Ask {...asks.crew} />
    </>
  );
}
