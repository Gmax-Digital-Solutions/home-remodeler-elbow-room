"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { createFit } from "@/lib/fit";

const fit = createFit();
let sizes: ResizeObserver | undefined;
/* One watcher for every headline on the page. When a room changes width, its words do too. */
const watch = () =>
  (sizes ??= new ResizeObserver((changes) => fit.fit(changes.map((c) => c.target as HTMLElement))));
if (typeof document !== "undefined") fit.start().catch(() => {});

type Props = {
  /** One entry for each line. */
  lines: readonly string[];
  /** Other line breaks for phones, if they need them. */
  small?: readonly string[];
  /** How far the letters may grow once they can't get any wider. 1 is not at all. */
  max?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "b";
} & React.HTMLAttributes<HTMLElement>;

/** Words exactly as wide as the room they're in. See src/lib/fit.ts. */
export function Fit({ lines, small, max = 1.2, as = "p", className = "", ...rest }: Props) {
  const Tag = as as "p";
  const el = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (el.current) fit.fit([el.current]);
  });
  useEffect(() => {
    const block = el.current!;
    watch().observe(block);
    return () => watch().unobserve(block);
  }, []);

  const set = (text: readonly string[], when = "") =>
    text.map((line, i) => (
      // The page fits its words before React starts, so these already have a style by then.
      <span key={when + i} data-line="" className={`line ${when}`} suppressHydrationWarning>
        {line}
      </span>
    ));

  return (
    <Tag {...rest} ref={el} data-fit={max} className={`loud ${className}`} suppressHydrationWarning>
      {small ? [...set(lines, "max-wide:hidden"), ...set(small, "wide:hidden")] : set(lines)}
    </Tag>
  );
}
