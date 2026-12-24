import type { Ask as Words } from "@/content/ask";
import { Fit } from "@/components/fit/fit";
import { BookButton } from "./book-button";
import { Photo } from "./photo";

/** The end of each page: a photo, two big lines and the button. */
export function Ask({ image, title, text }: Words) {
  return (
    <section className="bg-tomato">
      <div className="relative h-[clamp(400px,50vw,860px)]">
        <Photo image={image} />
      </div>
      <div className="px-gutter pt-[clamp(26px,3vw,54px)] pb-[clamp(56px,6vw,110px)]">
        <Fit as="h2" max={1.4} lines={title} className="text-huge" />
        <div className="mt-7.5 flex flex-wrap items-center justify-between gap-x-12.5 gap-y-6">
          <p className="max-w-[28em] text-lead">{text}</p>
          <BookButton />
        </div>
      </div>
    </section>
  );
}
