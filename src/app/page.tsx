import Link from "next/link";
import { home } from "@/content/home";
import { Counter } from "@/components/home/counter";
import { Crew } from "@/components/home/crew";
import { Dance } from "@/components/home/dance";
import { Jobs } from "@/components/home/jobs";
import { Push } from "@/components/home/push";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";
import { BookButton } from "@/components/ui/book-button";
import { Photo } from "@/components/ui/photo";

const { table, mess, end } = home;

export default function Home() {
  return (
    <>
      <Push />
      <div className="px-gutter pt-7.5 pb-9.5 wide:hidden">
        <p className="text-lead">
          <Fill text={home.line} />
        </p>
        <BookButton className="mt-5.5 w-full" />
      </div>

      <section className="grid bg-orange wide:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div className="relative min-h-[clamp(280px,40vw,780px)]">
          <Photo image="sunday" sizes="(width < 901px) 100vw, 50vw" />
        </div>
        <div className="self-center px-gutter py-[clamp(44px,5vw,92px)]">
          <Fit as="h2" max={1.3} lines={table.title} className="text-big" />
          <p className="mt-7.5 max-w-[25em] text-lead">{table.text}</p>
        </div>
      </section>

      <Counter />

      <section className="on-ink">
        <div className="px-gutter pt-[clamp(70px,7vw,130px)] pb-[clamp(24px,2.4vw,44px)]">
          <Fit as="h2" max={1.3} lines={home.dance} className="text-huge" />
        </div>
        <Dance />
      </section>

      <section className="bg-tomato">
        <div className="px-gutter pt-gap pb-[clamp(34px,4vw,70px)]">
          <Fit as="h2" max={1.3} lines={home.jobs.title} className="text-huge" />
        </div>
        <Jobs />
        <div className="px-gutter pt-8.5 pb-10">
          <Link href="/what-we-do" className="btn w-75">
            {home.jobs.more}
          </Link>
        </div>
      </section>

      <section className="bg-pink">
        <div className="relative h-[clamp(320px,42vw,820px)]">
          <Photo image="strip" />
        </div>
        <div className="px-gutter pt-[clamp(40px,4.4vw,84px)] pb-gap">
          <Fit as="h2" max={1.3} lines={mess.title} className="text-huge" />
          <div className="mt-7.5 mb-[clamp(36px,4vw,76px)] flex flex-wrap items-center justify-between gap-x-12.5 gap-y-6">
            <p className="max-w-[30em] text-lead">{mess.text}</p>
            <Link href="/messy-part" className="btn w-75">
              {mess.more}
            </Link>
          </div>
          <ul className="grid gap-[clamp(24px,3.4vw,64px)] wide:grid-cols-3">
            {mess.list.map((item) => (
              <li key={item.title}>
                <Fit as="h3" lines={[item.title]} className="text-mid" />
                <p className="mt-3.5">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-orange">
        <div className="px-gutter pt-gap pb-[clamp(26px,3vw,54px)]">
          <Fit as="h2" max={1.3} lines={home.crew.title} className="text-huge" />
        </div>
        <Crew />
      </section>

      <section className="bg-tomato">
        <div className="relative h-[clamp(340px,41vw,880px)]">
          <Photo image="toast" />
        </div>
        <div className="px-gutter pt-[clamp(28px,3vw,56px)] pb-[clamp(60px,6vw,110px)]">
          <Fit
            as="h2"
            max={1.6}
            lines={end.title.wide}
            small={end.title.small}
            className="text-[clamp(80px,11.4vw,218px)]"
          />
          <div className="mt-8.5 flex flex-wrap items-center justify-between gap-x-12.5 gap-y-6">
            <p className="max-w-[28em] text-lead">{end.text}</p>
            <BookButton />
          </div>
        </div>
      </section>
    </>
  );
}
