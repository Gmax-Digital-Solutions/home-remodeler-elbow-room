/**
 * The one rule of this site: a headline is exactly as wide as the room it's in.
 *
 * Every line gets the letter width that fills its box, from half width to one and a half. If that
 * isn't enough, the letters shrink, or grow by as much as `data-fit` allows.
 *
 * This function has to stand on its own: the layout also writes it into the page as text, so the
 * words fit before anything else has loaded. Don't use anything from outside it.
 */
export function createFit() {
  const steps = [50, 62.5, 75, 87.5, 100, 112.5, 125, 137.5, 150];
  const known = new Map<string, number[]>();
  /** Squashed letters need a little air between them, up to one of the steps. Wide ones don't. */
  const gap = (width: number) => (width < 87.5 ? 0.016 - ((width - 50) / 37.5) * 0.038 : -0.022);

  const lines = (el: Element) =>
    [...el.querySelectorAll<HTMLElement>("[data-line]")].filter((l) => l.getClientRects().length);

  function measure(all: string[], host: Element) {
    const texts = [...new Set(all)].filter((t) => !known.has(t));
    if (!texts.length) return;
    const bench = document.createElement("div");
    bench.className = "loud";
    bench.setAttribute("aria-hidden", "true");
    bench.style.cssText =
      "position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;font-size:200px;white-space:pre";
    const samples = texts.map((text) =>
      steps.map((width) => {
        const s = document.createElement("span");
        s.style.cssText = `position:absolute;font-stretch:${width}%;letter-spacing:${gap(width)}em`;
        s.textContent = text;
        bench.appendChild(s);
        return s;
      }),
    );
    host.appendChild(bench);
    samples.forEach((row, i) =>
      known.set(
        texts[i],
        row.map((s) => s.offsetWidth / 200),
      ),
    );
    bench.remove();
  }

  /** The letter width and size that fill a room. `need` is the room's width in ems. */
  function solve(widths: number[], need: number, max: number) {
    const last = steps.length - 1;
    if (need <= widths[0]) return { width: steps[0], size: need / widths[0] };
    if (need >= widths[last])
      return { width: steps[last], size: Math.min(max, need / widths[last]) };
    let i = 0;
    while (need > widths[i + 1]) i++;
    const part = (need - widths[i]) / (widths[i + 1] - widths[i]);
    return { width: steps[i] + part * (steps[i + 1] - steps[i]), size: 1 };
  }

  function fit(blocks: HTMLElement[]) {
    const jobs = blocks.map((el) => {
      const style = getComputedStyle(el);
      return {
        el,
        room: el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
        base: parseFloat(style.fontSize),
        max: Number(el.dataset.fit) || 1.2,
        lines: lines(el).map((line) => ({ line, text: line.textContent ?? "" })),
      };
    });
    const ready = jobs.filter((j) => j.room > 0 && j.lines.length);
    if (!ready.length) return;
    measure(
      ready.flatMap((j) => j.lines.map((l) => l.text)),
      document.body,
    );
    for (const { el, room, base, max, lines } of ready) {
      el.style.opacity = room < 20 ? "0" : "";
      if (room < 20) continue;
      for (const { line, text } of lines) {
        const widths = known.get(text)!;
        if (!widths[0]) continue;
        const { width, size } = solve(widths, room / base, max);
        line.style.fontStretch = `${width.toFixed(2)}%`;
        line.style.letterSpacing = `${gap(width).toFixed(4)}em`;
        line.style.fontSize = `${size.toFixed(4)}em`;
      }
    }
  }

  const all = () => fit([...document.querySelectorAll<HTMLElement>("[data-fit]")]);

  /** Fits what's there now, and again the moment the real typeface arrives. */
  function start() {
    const family = getComputedStyle(document.querySelector(".loud") ?? document.body).fontFamily;
    all();
    return document.fonts.load(`900 100px ${family}`).then(() => {
      known.clear();
      all();
    });
  }

  return { fit, all, solve, start };
}
