"use client";

import { useEffect, useRef } from "react";
import v from "./visuals.module.css";

const CHAOS = 1500; // the threads thrash about on their own
const JUMP = 700; // I grow out of my dot and jump to the middle
const STAGGER = 80; // order spreads outward from where I land
const DURATION = 900;
const LANDED = CHAOS + JUMP;
const LEAVE = LANDED + DURATION + 2600; // order holds, then I go back to being a dot
const UNRAVEL = LEAVE + JUMP / 2;
const CYCLE = UNRAVEL + DURATION;
const ME = { x: 160, y: 92 };

// Seeded noise in [-spread, spread], so the server and the browser draw the same tangle.
const noise = (i: number, k: number, spread: number) => {
  const n = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return Math.round((n - Math.floor(n)) * 2 * spread - spread);
};

const lanes = Array.from({ length: 12 }, (_, i) => i);
const laneY = (i: number) => 15 + i * 14;
const startX = (i: number) => 24 + noise(i, 5, 10);
const endX = (i: number) => 296 + noise(i, 6, 10);

const MINE = 5; // the end dot that is me
const HOME = { x: endX(MINE), y: laneY(MINE) };
const SMALL = 3.5 / 24; // my scale while I am still a dot
// With me in the middle, the other eleven end dots close the gap I left.
const others = lanes.filter((i) => i !== MINE);
const orderedY = (i: number) => 15 + others.indexOf(i) * 15.4;

// Each thread is one wandering cubic, and the even route through me that it settles into.
const threads = lanes.flatMap((lane) =>
  [4, 9, 14].map((hop, k) => {
    const end = (lane * 7 + hop) % 12;
    const n = lane + k * 12;
    const y = laneY(lane);
    return {
      lane,
      mine: end === MINE,
      messy: [
        startX(lane), y,
        130 + noise(n, 1, 70), 92 + noise(n, 2, 110),
        190 + noise(n, 3, 70), 92 + noise(n, 4, 110),
        endX(end), laneY(end),
      ],
      ordered: [
        24, y, 105, y, 105, ME.y, ME.x, ME.y,
        // My own thread stops at me.
        ...(lane === MINE
          ? [ME.x, ME.y, ME.x, ME.y, ME.x, ME.y]
          : [215, ME.y, 215, orderedY(lane), 296, orderedY(lane)]),
      ],
    };
  }),
);

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (t: number) => Math.min(1, Math.max(0, t));
// Eases out just past the end and back, so the threads snap taut.
const snap = (t: number) => 1 + 2 * (t - 1) ** 3 + (t - 1) ** 2;
const smooth = (t: number) => t * t * (3 - 2 * t);
// The same curve as two halves, so its middle can be pulled through me.
const split = ([x0, y0, x1, y1, x2, y2, x3, y3]: number[]) => {
  const mid = (a: number, b: number) => (a + b) / 2;
  const ax = mid(x0, x1), ay = mid(y0, y1), bx = mid(x1, x2), by = mid(y1, y2);
  const cx = mid(x2, x3), cy = mid(y2, y3);
  const dx = mid(ax, bx), dy = mid(ay, by), ex = mid(bx, cx), ey = mid(by, cy);
  return [x0, y0, ax, ay, dx, dy, mid(dx, ex), mid(dy, ey), ex, ey, cx, cy, x3, y3];
};
const toPath = ([x, y, ...rest]: number[]) => `M${x} ${y} C${rest.join(" ")}`;

/** Threads thrash about until I jump in and they run through me in order. Loops while on screen. */
export default function Untangle() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const paths = svg.querySelectorAll("path");
    const starts = svg.querySelectorAll("[data-start]");
    const ends = svg.querySelectorAll("[data-end]");
    const me = svg.querySelector("[data-me]");
    const name = svg.querySelector("[data-me] text");
    let frame = 0;

    const draw = (time: number) => {
      const elapsed = time % CYCLE;
      const progress = (lane: number) =>
        elapsed < UNRAVEL
          ? snap(clamp((elapsed - LANDED - Math.abs(lane - 5.5) * STAGGER) / DURATION))
          : 1 - smooth(clamp((elapsed - UNRAVEL) / DURATION));
      // Only the curve's two handles thrash; the ends stay on their dots.
      const thrash = (i: number, j: number) =>
        j < 2 || j > 5 ? 0 : 26 * clamp(time / 400) * Math.sin(time / 170 + i * 1.7 + j * 2.3);

      // 0 is my dot among the others, 1 is landed in the middle.
      const inside = smooth(
        Math.min(clamp((elapsed - CHAOS) / JUMP), 1 - clamp((elapsed - LEAVE) / JUMP)),
      );
      const x = mix(HOME.x, ME.x, inside);
      const y = mix(HOME.y, ME.y, inside) - 34 * Math.sin(Math.PI * inside);
      const size = mix(SMALL, 1, clamp(inside * 1.5));
      const squash = 0.18 * Math.sin(Math.PI * clamp((elapsed - LANDED) / 260));
      me?.setAttribute(
        "transform",
        `translate(${x} ${y}) scale(${size * (1 + squash)} ${size * (1 - squash)})`,
      );
      name?.setAttribute("opacity", String(clamp(inside * 3 - 0.6)));

      threads.forEach(({ lane, mine, messy, ordered }, i) => {
        const t = progress(lane);
        const held = mine ? [...messy.slice(0, 6), x, y] : messy;
        const loose = split(held.map((m, j) => m + thrash(i, j)));
        paths[i].setAttribute("d", toPath(loose.map((m, j) => mix(m, ordered[j], t))));
        paths[i].classList.toggle(v.settled, t > 0.5);
      });
      lanes.forEach((lane) => {
        const t = progress(lane);
        starts[lane].setAttribute("cx", String(mix(startX(lane), 24, t)));
      });
      others.forEach((lane, i) => {
        const t = progress(lane);
        ends[i].setAttribute("cx", String(mix(endX(lane), 296, t)));
        ends[i].setAttribute("cy", String(mix(laneY(lane), orderedY(lane), t)));
      });

    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(LEAVE);
      return;
    }

    let time = 0;
    let last = 0;
    const tick = (now: number) => {
      time += now - last;
      last = now;
      draw(time);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        frame = requestAnimationFrame((now) => {
          last = now;
          tick(now);
        });
      },
      { threshold: 0.5 },
    );
    seen.observe(svg);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 184"
      role="img"
      aria-label="A tangle of threads thrashes about until one of its end dots, me, grows and jumps into the middle, and they run through me in even order"
      className={`${v.svg} ${v.open}`}
    >
      {threads.map(({ messy }, i) => (
        <path key={i} className={`${v.path} ${v.untangling}`} d={toPath(split(messy))} />
      ))}
      {lanes.map((i) => (
        <circle key={i} data-start="" className={v.solid} cx={startX(i)} cy={laneY(i)} r="3.5" />
      ))}
      {others.map((i) => (
        <circle key={i} data-end="" className={v.hotFill} cx={endX(i)} cy={laneY(i)} r="3.5" />
      ))}
      <g data-me="" transform={`translate(${HOME.x} ${HOME.y}) scale(${SMALL})`}>
        <circle className={v.hotFill} r="24" />
        <text className={v.strong} y="4" textAnchor="middle" opacity="0">me</text>
      </g>
    </svg>
  );
}
