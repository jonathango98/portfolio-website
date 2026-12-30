/**
 * Claudeville: one room of the house, cut open, with three robots in it. One
 * works at the desk, one rests on the sofa, one stands on the rug and needs
 * you. The robot nearest the pointer turns round, hops, and its speech bubble
 * opens; the others turn to look at it, the nearer one first. The slider is
 * the height of the hop.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, and a hit test
 * on the robots' resting places, so a hop cannot flip the choice.
 */
const {
  Cam, circ, facing, fillet, fit, mk, open, place, poly, prism, proj, put, rad, rings, rrect,
  seg, solid, tdone, tset, tval, tween, pointer, register, disposer,
} = HL;

const L = 100, WT = 4, H = 60, FL = 5, REACH = 62, STEP = 0.9;
// where each robot is, the height it stands at, the way it faces at rest, and its state
const CREW = [
  { x: 67, y: 38, z: 0, yaw: -90, says: "working" },
  { x: 19, y: 61, z: 10, yaw: 10, says: "idle" },
  { x: 70, y: 77, z: 0, yaw: 45, says: "needs you" },
];
const ASKS = 2;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let hop = value;

  const C = Cam(45, 0.5, 1.9);
  fit(C, [[-WT, -WT, H], [L, -WT, H], [-WT, L, H], [L, L, -FL]], 200, 162);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const line = (pts, cls = "nf lo") => mk("path", { d: open(pts.map((p) => P(...p))), class: cls }, g);
  const box = (x0, y0, x1, y1, z0, z1, r = 2, b = 1) => put(solid(g), prism(P, front, ...rings(x0, y0, x1, y1, r, b), z0, z1));

  // The room: one silhouette, then its floor and the inside of its two walls.
  mk("path", { d: poly(fillet([[-WT, -WT, H], [L, -WT, H], [L, -WT, -FL], [L, L, -FL], [-WT, L, -FL], [-WT, L, H]].map((p) => P(...p)), [5, 5, 3, 5, 3, 5], 5)), class: "sil" }, g);
  line([[0, L, H], [0, 0, H], [L, 0, H]]);
  line([[0, L, H], [0, L, 0], [L, L, 0], [L, 0, 0], [L, 0, H]]);
  line([[0, L, 0], [0, 0, 0], [L, 0, 0]]);
  line([[0, 0, 0], [0, 0, H]]);

  // A window on one wall, a pinboard on the other.
  const onRight = (r) => poly(r.map((q) => P(q.u, 0, q.v))), onLeft = (r) => poly(r.map((q) => P(0, q.u, q.v)));
  mk("path", { d: onRight(rrect(12, 27, 38, 53, 2, 4)) }, g);
  line([[25, 0, 27], [25, 0, 53]]);
  line([[12, 0, 40], [38, 0, 40]]);
  mk("path", { d: onLeft(rrect(46, 36, 80, 54, 2, 4)) }, g);
  for (const [u, v] of [[53, 49], [63, 48], [73, 49], [55, 41], [68, 41]]) place(mk("circle", { r: 1.2, class: "dot off" }, g), P(0, u, v));

  // The desk and its monitor.
  box(50, 5, 54, 23, 0, 18, 1, 0.6);
  box(80, 5, 94, 23, 0, 18);
  box(48, 3, 96, 25, 18, 21);
  box(69, 10, 75, 14, 21, 26, 1, 0.6);
  box(58, 10, 86, 13, 26, 45, 1.2, 0.6);
  mk("path", { d: poly(rrect(60.5, 28.5, 83.5, 42.5, 1, 4).map((q) => P(q.u, 13, q.v))), class: "nf lo" }, g);

  // The sofa: back, far arm, seat, near arm.
  box(4, 40, 11, 84, 0, 24, 3, 1.2);
  box(4, 38, 29, 44, 0, 16, 2.5, 1);
  box(11, 44, 29, 80, 0, 10, 2.5, 1);

  // The rug.
  const flat = (r) => poly(r.map((q) => P(q.u, q.v, 0)));
  mk("path", { d: flat(rrect(46, 54, 92, 96, 5, 5)), class: "lo" }, g);
  mk("path", { d: flat(rrect(50, 58, 88, 92, 3, 5)), class: "nf lo" }, g);

  /** One robot: a tread, a body, a head with an antenna, and a visor with two eyes that show the way it faces. */
  const bots = CREW.map((c, i) => {
    if (i === 2) box(4, 80, 29, 86, 0, 16, 2.5, 1); // the sofa's near arm covers its robot
    const b = mk("g", {}, g), parts = [solid(b), solid(b), solid(b)];
    const visor = mk("path", { class: "nf" }, b), eyes = [0, 1].map(() => mk("circle", { r: 1.3, class: "dot m" }, b));
    const mast = mk("path", { class: "nf" }, b), tip = mk("circle", { r: 1.4, class: "dot m" }, b);
    return { ...c, parts, visor, eyes, mast, tip, a: tween(c.yaw), up: tween(0), say: tween(i === ASKS ? 1 : 0), last: "" };
  });
  // Speech bubbles go over everything: a state dot, and a line for the session's name.
  for (const b of bots) {
    b.bubble = mk("path", { class: "sil" }, g);
    b.name = mk("path", { class: "nf" }, g);
    b.dot = mk("circle", { r: 2.2, class: "dot m" }, g);
  }

  const shift = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
  function draw(b, yaw, z, say) {
    const key = `${yaw} ${z} ${say}`;
    if (key === b.last) return;
    b.last = key;
    const at = (deg, r, h) => P(b.x + r * Math.cos(rad(deg)), b.y + r * Math.sin(rad(deg)), b.z + z + h);
    [[7, 0, 4], [5.6, 4, 12], [8.4, 12, 25]].forEach(([r, lo, hi], k) =>
      put(b.parts[k], prism(P, front, shift(circ(r, 28), b.x, b.y), shift(circ(r - 1.2, 28), b.x, b.y), b.z + z + lo, b.z + z + hi)));
    // Only what faces the camera is drawn: it looks along 45 degrees.
    const off = ((yaw - 45 + 540) % 360) - 180, seen = Math.abs(off) < 42;
    const arc = Array.from({ length: 9 }, (_, k) => yaw - 44 + k * 11);
    b.visor.setAttribute("d", seen ? poly(fillet([...arc.map((d) => at(d, 8.4, 21.5)), ...arc.slice().reverse().map((d) => at(d, 8.4, 15.5))], Array(18).fill(1.5), 2)) : "");
    b.eyes.forEach((e, k) => { e.setAttribute("r", seen ? 1.3 : 0); place(e, at(yaw + (k ? 20 : -20), 8.4, 18.5)); });
    b.mast.setAttribute("d", seg(at(0, 0, 25), at(0, 0, 30)));
    place(b.tip, at(0, 0, 31));
    // The bubble opens upwards from its tail.
    const [x, y] = at(0, 0, 34), s = say, w = 23 * s, y0 = y - 6 * s, y1 = y - 23 * s;
    const shown = s > 0.02;
    b.bubble.setAttribute("d", shown ? poly(fillet([[x, y], [x - 5 * s, y0], [x - w, y0], [x - w, y1], [x + w, y1], [x + w, y0], [x + 5 * s, y0]], [0.8, 1, 6, 6, 6, 6, 1].map((r) => r * s), 5)) : "");
    b.name.setAttribute("d", shown ? seg([x - 6 * s, (y0 + y1) / 2], [x + 15 * s, (y0 + y1) / 2]) : "");
    b.dot.setAttribute("r", shown ? 2.4 * s : 0);
    place(b.dot, [x - 14 * s, (y0 + y1) / 2]);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const b of bots) {
      draw(b, tval(b.a, now), tval(b.up, now), tval(b.say, now));
      if (![b.a, b.up, b.say].every((t) => tdone(t, now))) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  const mark = (i) => bots.forEach((b, k) => {
    b.bubble.classList.toggle("hi", k === i);
    b.dot.setAttribute("class", k === i ? "dot" : "dot m");
  });

  let act = -1;
  /** Calls robot i (-1 lets them all go back). */
  function setActive(i) {
    if (i === act) return;
    const now = performance.now(), from = bots[i < 0 ? act : i];
    act = i;
    bots.forEach((b, k) => {
      const delay = Math.hypot(b.x - from.x, b.y - from.y) * STEP;
      const look = (Math.atan2(from.y - b.y, from.x - b.x) * 180) / Math.PI;
      tset(b.a, i < 0 ? b.yaw : k === i ? 45 : look, now, delay);
      tset(b.up, k === i ? hop : 0, now, delay);
      tset(b.say, k === (i < 0 ? ASKS : i) ? 1 : 0, now, delay);
    });
    mark(i < 0 ? ASKS : i);
    read.textContent = i < 0 ? "rest" : bots[i].says;
    B.wake();
  }

  // Hit places: the middle of each robot where it rests. They never move.
  const spots = CREW.map((c) => P(c.x, c.y, c.z + 14));
  function hit([x, y]) {
    const d = spots.map(([sx, sy]) => Math.hypot(x - sx, y - sy)), i = d.indexOf(Math.min(...d));
    return d[i] < REACH ? i : -1;
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  mark(ASKS);

  return {
    set: (v) => { hop = v; if (act >= 0) { tset(bots[act].up, hop, performance.now(), 0); B.wake(); } },
    destroy: bag.dispose,
  };
}

hairline({
  name: "claudeville",
  means: "A room with three robots, one per session: the one under the pointer turns round, hops and speaks up.",
  rules: [1, 2, 4, 10],
  range: [3, 7, 12],
  tour: [[225, 160], [135, 165], [190, 215], null],
  mount,
});
