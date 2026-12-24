"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { home } from "@/content/home";
import { Fill } from "@/components/demo/company";
import { Fit } from "@/components/fit/fit";
import { BookButton } from "@/components/ui/book-button";
import { Peek } from "@/components/ui/peek";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const far = 97;
const steps: Record<string, number> = {
  ArrowRight: 4,
  ArrowUp: 4,
  ArrowLeft: -4,
  ArrowDown: -4,
  PageUp: 12,
  PageDown: -12,
  Home: -100,
  End: 100,
};

/**
 * The room and the wall. Whatever the wall loses, the room gets: the photo opens up and the words
 * stretch. Drag it, use the arrow keys, or just scroll. The layout itself is in rooms.css.
 */
export function Push() {
  const scene = useRef<HTMLElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  /** `at` is where the wall stands, in percent. `rest` is where somebody left it. */
  const wall = useRef({ at: 50, rest: 50, held: false, grab: 0, moved: false });
  const [all, setAll] = useState(false);

  const show = useCallback((to: number) => {
    const el = scene.current;
    if (!el || !grip.current) return;
    const small = window.innerWidth <= 900;
    const [least, start] = small ? [54, 58] : [40, 50];
    const at = Math.min(100, Math.max(least, to));
    wall.current.at = at;
    el.style.setProperty("--r", at.toFixed(3));
    el.style.setProperty("--p", (Math.max(0, (at - start) / (100 - start)) ** 1.25).toFixed(4));
    el.toggleAttribute("data-far", (el.offsetWidth * (100 - at)) / 100 < 560);
    const percent = Math.round(((at - least) / (100 - least)) * 100);
    grip.current.setAttribute("aria-valuenow", String(percent));
    grip.current.setAttribute(
      "aria-valuetext",
      percent > 96 ? "All the way back" : `${percent} percent back`,
    );
    setAll(at > far);
  }, []);

  useEffect(() => {
    const w = wall.current;
    w.at = w.rest = window.innerWidth <= 900 ? 58 : 50;

    // On arrival it gives a little, then comes back. Like somebody squeezing past.
    const breath = { at: w.rest };
    const breathe = calm()
      ? undefined
      : gsap
          .timeline({ delay: 0.5, onUpdate: () => void (w.moved || show(breath.at)) })
          .to(breath, { at: w.rest + 16, duration: 0.85, ease: "sine.inOut" })
          .to(breath, { at: w.rest, duration: 1.1, ease: "sine.inOut" });

    let pushed = 0;
    const scroll = () => {
      const box = scene.current?.getBoundingClientRect();
      if (!box || w.held || calm()) return;
      const p = Math.min(1, Math.max(0, -box.top / (box.height * 0.5)));
      if (!p && !pushed) return;
      w.moved = true;
      pushed = p;
      show(w.rest + (100 - w.rest) * p);
    };
    const resize = () => show(w.at);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    show(w.at);
    return () => {
      breathe?.kill();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
    };
  }, [show]);

  function drop() {
    wall.current.held = false;
    wall.current.rest = wall.current.at;
  }

  return (
    <section ref={scene} className="push stage">
      <div className="push-room">
        <Peek image="three" first className="push-photo" />
        <Fit as="h1" lines={home.title.wide} small={home.title.small} className="push-words" />
        {/* The room needs its full height, even though everything in it is pinned down. */}
        <div aria-hidden="true" className="h-(--tall)" />
      </div>
      <div className="push-wall">
        <Fit lines={home.wall.wide} small={home.wall.small} />
        <div className="push-note">
          <p className="max-w-[19em] text-lead">
            <Fill text={home.line} />
          </p>
          <BookButton className="w-60 shrink-0" />
        </div>
      </div>
      <div
        ref={grip}
        role="slider"
        tabIndex={0}
        aria-label={home.push.label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={17}
        className="grip"
        onPointerDown={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.setPointerCapture(e.pointerId);
          Object.assign(wall.current, {
            held: true,
            moved: true,
            grab: e.clientX - box.left - box.width / 2,
          });
        }}
        onPointerMove={(e) => {
          if (!wall.current.held) return;
          const box = scene.current!.getBoundingClientRect();
          show(((e.clientX - box.left - wall.current.grab) / box.width) * 100);
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        onKeyDown={(e) => {
          const step = steps[e.key];
          if (!step) return;
          e.preventDefault();
          wall.current.moved = true;
          show(wall.current.at + step);
          drop();
        }}
      >
        <span className="knob">{all ? home.push.pull : home.push.push}</span>
      </div>
    </section>
  );
}
