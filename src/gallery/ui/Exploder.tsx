import type { MotionValue } from "motion/react";
import { motion, useInView, useReducedMotion, useSpring, useTransform } from "motion/react";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

export type Plane = { name: string; text: string; node: ReactNode; hollow?: boolean };

const GAP = 165;

type ExploderProps = { planes: Plane[]; width: number; height: number; children: ReactNode };

function Sheet({
  plane,
  depth,
  spread,
  dim,
}: {
  plane: Plane;
  depth: number;
  spread: MotionValue<number>;
  dim: boolean;
}) {
  const z = useTransform(spread, (amount) => depth * GAP * amount);
  // a plane with nothing to show on the finished component is only there while it is apart
  const presence = useTransform(spread, [0, 0.3], [plane.hollow ? 0 : 1, 1]);
  const glass = useTransform(spread, [0, 0.3], [0, 1]);
  return (
    <motion.div className="sheet" style={{ z, opacity: presence }} data-dim={dim || undefined}>
      <motion.span className="sheet-glass" style={{ opacity: glass }}>
        <b>{plane.name}</b>
      </motion.span>
      {plane.node}
    </motion.div>
  );
}

/** Planes of one component, stacked in depth: pull them apart, turn them, point at one. */
export function Exploder({ planes, width, height, children }: ExploderProps) {
  const still = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.6 });
  const [amount, setAmount] = useState(100);
  const [focus, setFocus] = useState<string | null>(null);
  const [turn, setTurn] = useState(52);
  const soft = { stiffness: 70, damping: 17 };
  const spread = useSpring(0, soft);
  const yaw = useSpring(52, soft);
  const pitch = useSpring(8, soft);
  const rotateY = useTransform(() => yaw.get() * spread.get());
  const rotateX = useTransform(() => pitch.get() * spread.get());
  const drag = useRef<{ x: number; y: number } | null>(null);

  // comes apart when it is first scrolled to
  useEffect(() => {
    if (!seen) return;
    if (still) spread.jump(amount / 100);
    else spread.set(amount / 100);
  }, [seen, amount, still, spread]);
  useEffect(() => {
    if (still) yaw.jump(turn);
    else yaw.set(turn);
  }, [turn, still, yaw]);

  const move = (event: PointerEvent) => {
    if (!drag.current) return;
    setTurn((value) => Math.max(-65, Math.min(65, value + (event.clientX - (drag.current?.x ?? 0)) * 0.4)));
    pitch.set(Math.max(-35, Math.min(45, pitch.get() - (event.clientY - drag.current.y) * 0.3)));
    drag.current = { x: event.clientX, y: event.clientY };
  };

  return (
    <div className="exploder">
      <div
        ref={stage}
        className="exploder-stage"
        aria-hidden="true"
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={() => {
          drag.current = null;
        }}
      >
        <motion.div className="exploder-world" style={{ width, height, rotateX, rotateY }}>
          {planes.map((plane, index) => (
            <Sheet
              key={plane.name}
              plane={plane}
              depth={index - (planes.length - 1) / 2}
              spread={spread}
              dim={focus !== null && focus !== plane.name}
            />
          ))}
        </motion.div>
      </div>
      <div className="exploder-panel">
        {children}
        <label>
          Take apart
          <input type="range" min={0} max={100} value={amount} onChange={(e) => setAmount(+e.target.value)} />
        </label>
        <label>
          Turn
          <input type="range" min={-65} max={65} value={turn} onChange={(e) => setTurn(+e.target.value)} />
        </label>
        <ul>
          {planes
            .map((plane) => (
              <li key={plane.name}>
                <button
                  type="button"
                  aria-pressed={focus === plane.name}
                  onClick={() => setFocus(focus === plane.name ? null : plane.name)}
                >
                  <b>{plane.name}</b>
                  <span>{plane.text}</span>
                </button>
              </li>
            ))
            .reverse()}
        </ul>
      </div>
    </div>
  );
}
