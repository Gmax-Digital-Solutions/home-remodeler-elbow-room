import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What we keep about you, why, and how to make us forget it.",
};

export default function Privacy() {
  return (
    <>
      <section className="px-gutter pt-[clamp(26px,3vw,56px)] pb-[clamp(60px,6vw,110px)]">
        <Fit as="h1" max={1.4} lines={privacy.title} className="text-[clamp(64px,9vw,170px)]" />
        <p className="mt-6.5 max-w-[32em] text-lead">{privacy.intro}</p>
      </section>
      <section className="bg-white px-gutter pt-[clamp(56px,6vw,110px)] pb-gap">
        <div className="grid max-w-[46em] gap-11">
          {privacy.parts.map((p) => (
            <div key={p.title}>
              <h2 className="firm text-mid">{p.title}</h2>
              <p className="mt-3.5">
                <Fill text={p.text} />
              </p>
            </div>
          ))}
          {privacy.sample && <p className="border-t-4 border-ink pt-5.5">{privacy.sample}</p>}
        </div>
      </section>
    </>
  );
}
