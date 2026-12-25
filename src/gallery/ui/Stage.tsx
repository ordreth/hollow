import { animate, motion, useMotionValue } from "motion/react";
import { type KeyboardEvent, type ReactNode, useState } from "react";
import { Code } from "./Code";
import { Choice, Toggle } from "./Controls";

const sides = ["bottom", "top", "right", "left"] as const;
const aligns = ["start", "center", "end"] as const;
const steps: Record<string, [number, number]> = {
  ArrowLeft: [-32, 0],
  ArrowRight: [32, 0],
  ArrowUp: [0, -32],
  ArrowDown: [0, 32],
};

/** Where a popup opens: what every playground can move. */
export function usePosition(start: (typeof aligns)[number]) {
  const [side, setSide] = useState<(typeof sides)[number]>("bottom");
  const [align, setAlign] = useState(start);
  // room for an arrow, which stands about 6px out of its popup
  const [sideOffset, setSideOffset] = useState(8);
  return { side, setSide, align, setAlign, sideOffset, setSideOffset };
}

type StageProps<Layer extends string> = {
  /** What the grip moves, in lower case. */
  name: string;
  position: ReturnType<typeof usePosition>;
  layers: Record<Layer, boolean>;
  onLayer: (layer: Layer, on: boolean) => void;
  code: (string | false)[];
  /** The live component. `boundary` is the stage, for the popup to stay inside. */
  children: (boundary: HTMLDivElement | null) => ReactNode;
};

/** A component on a stage that can be dragged to the edges, beside its switches and the code they make. */
export function Stage<Layer extends string>({ name, position, layers, onLayer, code, children }: StageProps<Layer>) {
  const { side, setSide, align, setAlign, sideOffset, setSideOffset } = position;
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  const [dragged, setDragged] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const nudge = (event: KeyboardEvent) => {
    const step = steps[event.key];
    if (!step || !stage) return;
    event.preventDefault();
    const limit = (value: number, size: number) => Math.max(-size, Math.min(size, value));
    animate(x, limit(x.get() + step[0], stage.clientWidth / 2 - 130));
    animate(y, limit(y.get() + step[1], stage.clientHeight / 2 - 50));
  };

  return (
    <div className="playground">
      <div className="stage" ref={setStage}>
        <motion.div
          className="puck"
          drag
          dragConstraints={{ current: stage }}
          dragElastic={0.08}
          dragMomentum={false}
          style={{ x, y }}
          onDragStart={() => setDragged(true)}
        >
          <button type="button" className="grip" aria-label={`Move the ${name} (arrow keys)`} onKeyDown={nudge}>
            ⠿
          </button>
          {children(stage)}
        </motion.div>
        <p className="stage-hint">
          {dragged ? "Near an edge, the popup flips to stay inside." : "Drag it to an edge, then open it."}
        </p>
      </div>
      <div className="console">
        <Choice label="Side" value={side} options={sides} onChange={setSide} />
        <Choice label="Align" value={align} options={aligns} onChange={setAlign} />
        <label className="range">
          Offset, {sideOffset}px
          <input type="range" min={0} max={32} value={sideOffset} onChange={(e) => setSideOffset(+e.target.value)} />
        </label>
        <fieldset>
          <legend>Layers and states</legend>
          {(Object.keys(layers) as Layer[]).map((layer) => (
            <Toggle
              key={layer}
              label={layer.charAt(0).toUpperCase() + layer.slice(1)}
              on={layers[layer]}
              onChange={(on) => onLayer(layer, on)}
            />
          ))}
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
