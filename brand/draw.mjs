// The nautilus is a spiral worked out, not drawn by hand: `node brand/draw.mjs` writes it again, still and growing.
import { writeFileSync } from "node:fs";

const INK = "#07071a";
const WHITE = "#f3f4ff";
const COBALT = "#2b45ff";
const PALE = "#8e9fff";
const NAVY = "#141f7a";

const round = (n) => Math.round(n * 1000) / 1000;

// ---- geometry: a logarithmic spiral that triples every turn

const GROWTH = Math.log(3.1) / (2 * Math.PI);
const END = 4 * Math.PI + 0.35;
const LIVING = END - 1.75;
const STEP = 0.56;
// turned so the mouth opens down and to the right
const TURN = 0.45 - END;

const radius = (t) => Math.exp(GROWTH * (t - END));
const raw = (t, r = radius(t)) => [r * Math.cos(t + TURN), r * Math.sin(t + TURN)];

// the last whorl is the widest: it alone says how much room the shell needs
const rim = Array.from({ length: 315 }, (_, i) => raw(END - (i * Math.PI) / 157));
const span = (axis) => [Math.min(...rim.map((p) => p[axis])), Math.max(...rim.map((p) => p[axis]))];
const [minX, maxX] = span(0);
const [minY, maxY] = span(1);
const size = 868 / Math.max(maxX - minX, maxY - minY);
// where the spiral winds from, and so the point everything grows out of
const pole = [512 - ((minX + maxX) / 2) * size, 512 - ((minY + maxY) / 2) * size];

const at = (t, r) => {
  const [x, y] = raw(t, r);
  return [Math.round(pole[0] + x * size), Math.round(pole[1] + y * size)];
};
const run = (from, to, step = 0.13) => {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) / step));
  return Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n));
};
const line = (points) => points.map((p) => p.join(" ")).join(" L ");

// a wall: from the whorl inside to the one outside, bowed back towards the oldest chamber
const wall = (t) => ({
  a: at(t - 2 * Math.PI),
  b: at(t + 0.28),
  c: at(t - 0.22, (radius(t - 2 * Math.PI) + radius(t)) / 2),
});

// newest first
const walls = [];
for (let t = LIVING; t > 1.9 * Math.PI - 1.2; t -= STEP) walls.push(t);
const first = walls.at(-1);

const cell = (from, to) => {
  const older = wall(from);
  const newer = wall(to);
  return `M ${line(run(from + 0.28, to + 0.28))} Q ${newer.c.join(" ")} ${newer.a.join(" ")} L ${line(run(to - 2 * Math.PI, from - 2 * Math.PI))} Q ${older.c.join(" ")} ${older.b.join(" ")} Z`;
};

const shell = `M ${line(run(END - 6 * Math.PI, END, 0.11))} L ${at(END - 2 * Math.PI).join(" ")} Z`;
const core = `M ${line(run(first - 8 * Math.PI, first + 0.28))} Q ${wall(first).c.join(" ")} ${wall(first).a.join(" ")} L ${line(run(first - 2 * Math.PI, first - 8 * Math.PI))} Z`;
const mouth = `M ${line(run(LIVING + 0.28, END))} L ${line(run(END - 2 * Math.PI, LIVING - 2 * Math.PI))} Q ${wall(LIVING).c.join(" ")} ${wall(LIVING).b.join(" ")} Z`;

// oldest first
const tones = [COBALT, "#3c55ff", "#5069ff", "#6b80ff"];
const chambers = walls
  .slice(0, -1)
  .map((t, i) => ({ d: cell(walls[i + 1], t), fill: tones[i % tones.length] }))
  .reverse();

// ---- drawing

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><title>Hollow UI</title>${body}</svg>\n`;

const gradient = () => {
  const [x, y] = at(END - 0.55, radius(END - 0.55) * 0.62);
  return `<defs><radialGradient id="void" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="360"><stop offset="0" stop-color="${INK}"/><stop offset="0.45" stop-color="#0c1150"/><stop offset="1" stop-color="${NAVY}"/></radialGradient></defs>`;
};

const stroke = (color, width) => `stroke="${color}" stroke-width="${width}" stroke-linejoin="round"`;
const path = (d, attributes, inside = "") => `<path d="${d}" ${attributes}>${inside}</path>`;

const still = svg(
  gradient() +
    path(shell, `fill="none" ${stroke(INK, 70)}`) +
    path(shell, `fill="${PALE}"`) +
    chambers.map(({ d, fill }) => path(d, `fill="${fill}" ${stroke(WHITE, 15)}`)).join("") +
    path(mouth, `fill="url(#void)" ${stroke(WHITE, 20)}`) +
    path(shell, `fill="none" ${stroke(WHITE, 24)}`),
);

// ---- growing: the living chamber moves out along the spiral and leaves a sealed one behind at every step

const SECONDS = 2.6;
const steps = chambers.length;
// slow to start, slow to settle
const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const when = (p) => {
  // the time at which the eased growth has got to p
  let [low, high] = [0, 1];
  for (let i = 0; i < 30; i += 1) {
    const middle = (low + high) / 2;
    if (ease(middle) < p) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
};
const times = Array.from({ length: steps + 1 }, (_, k) => (k === steps ? 1 : round(when(k / steps))));
const clock = `dur="${SECONDS}s" fill="freeze"`;

// One step of the spiral is a turn and a scale about its pole: the shape itself never changes.
const travel = (inside) => {
  const back = times.map((_, k) => (steps - k) * STEP);
  const keys = `keyTimes="${times.join(";")}" ${clock}`;
  const turns = back.map((a) => round((-a * 180) / Math.PI)).join(";");
  const scales = back.map((a) => round(Math.exp(-GROWTH * a))).join(";");
  const move = (type, values, extra = "") =>
    `<animateTransform attributeName="transform" type="${type}" values="${values}" ${keys}${extra}/>`;
  const [x, y] = pole.map(round);
  return `<g transform="translate(${x} ${y})"><g>${move("rotate", turns)}${move("scale", scales, ' additive="sum"')}<g transform="translate(${-x} ${-y})">${inside}</g></g></g>`;
};

// A chamber is put there under the mouth, the moment before the mouth moves off it.
const appear = (k) =>
  `<animate attributeName="opacity" values="0;0;1;1" keyTimes="0;${times[k]};${round(times[k] + 0.001)};1" ${clock}/>`;
const layer = (make) => chambers.map((chamber, i) => make(chamber, appear(i))).join("");
const growing = svg(
  gradient() +
    // the dark edge under everything, piece by piece
    path(core, `fill="${INK}" ${stroke(INK, 70)}`) +
    layer(({ d }, fade) => path(d, `fill="${INK}" ${stroke(INK, 70)}`, fade)) +
    travel(path(mouth, `fill="${INK}" ${stroke(INK, 70)}`)) +
    path(core, `fill="${PALE}" ${stroke(WHITE, 15)}`) +
    layer(({ d, fill }, fade) => path(d, `fill="${fill}" ${stroke(WHITE, 24)}`, fade)) +
    travel(path(mouth, `fill="url(#void)" ${stroke(WHITE, 24)}`)),
);

const here = (name) => new URL(name, import.meta.url);
writeFileSync(here("nautilus.svg"), still);
writeFileSync(here("nautilus-grow.svg"), growing);
