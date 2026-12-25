import { useEffect, useRef } from "react";
import { type ShapeName, shapes } from "./shapes";

const DEPTH = 16;

// Looking into the hollow of a component: its silhouette, again and again, coming closer. The cursor moves the far
// end, a click sends a wave of light through, and a change of shape morphs on the way.
export function Tunnel({ shape }: { shape: ShapeName }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(shape);
  const redraw = useRef(() => {});

  useEffect(() => {
    target.current = shape;
    redraw.current();
  }, [shape]);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const current: number[][] = shapes[target.current].map((rect) => [...rect]);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let colors: string[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let last = 0;
    // when to stop, for a change that happens while the scene is at rest
    let until = 0;
    let wave = -1;

    const readColors = () => {
      const style = getComputedStyle(element);
      colors = ["--ink", "--n1", "--ink", "--n4"].map((name) => style.getPropertyValue(name).trim());
    };

    const draw = () => {
      const goal = shapes[target.current];
      const ease = still.matches ? 1 : 0.14;
      for (const [index, rect] of current.entries())
        for (const [field, value] of rect.entries())
          rect[field] = value + ((goal[index]?.[field] ?? value) - value) * ease;
      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;

      context.clearRect(0, 0, width, height);
      const unit = Math.min(width, height * 1.3) * 0.36;
      for (let layer = 0; layer < DEPTH; layer += 1) {
        const depth = ((layer + time) % DEPTH) / DEPTH;
        const scale = 0.09 * Math.exp(depth * 3.6);
        const far = 1 - depth;
        const lit = wave >= 0 ? Math.max(0, 1 - Math.abs(depth - wave) * 7) : 0;
        context.save();
        context.translate(width / 2 + pointer.x * far * unit, height / 2 + pointer.y * far * unit);
        context.rotate(pointer.x * far * 0.35);
        context.strokeStyle = colors[(layer + Math.floor(time / DEPTH)) % colors.length] ?? "currentColor";
        context.globalAlpha = Math.min(1, Math.sin(Math.PI * depth) * 0.5 + lit * 0.6);
        context.lineWidth = 0.6 + depth * 1.6 + lit * 3;
        for (const [index, [x = 0, y = 0, w = 0, h = 0, r = 0]] of current.entries()) {
          if (index && depth < 0.3) continue;
          context.beginPath();
          const s = unit * scale;
          context.roundRect((x - w / 2) * s, (y - h / 2) * s, w * s, h * s, r * s);
          context.stroke();
        }
        context.restore();
      }
    };

    // past the first screen the scene is faint and behind the text: it rests, and reading costs nothing
    const awake = (now: number) => !document.hidden && !still.matches && (scrollY < innerHeight * 0.7 || now < until);
    const tick = (now: number) => {
      frame = 0;
      if (!awake(now)) return;
      frame = requestAnimationFrame(tick);
      // the flow is slow: thirty frames a second are enough
      const passed = now - last;
      if (passed < 30) return;
      last = now;
      const step = Math.min(64, passed);
      time += step * 0.00028;
      if (wave >= 0) wave = wave > 1.2 ? -1 : wave + step * 0.0012;
      draw();
    };
    const run = () => {
      if (still.matches) {
        time = 0.5;
        draw();
      } else if (!frame) frame = requestAnimationFrame(tick);
    };
    redraw.current = () => {
      until = performance.now() + 900;
      run();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio);
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
      run();
    });
    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    const move = (event: PointerEvent) => {
      pointer.tx = event.clientX / innerWidth - 0.5;
      pointer.ty = event.clientY / innerHeight - 0.5;
    };
    const press = () => {
      wave = 0;
      redraw.current();
    };

    readColors();
    resize.observe(element);
    theme.observe(document.documentElement, { attributeFilter: ["data-scheme"] });
    addEventListener("pointermove", move);
    addEventListener("scroll", run, { passive: true });
    element.parentElement?.addEventListener("pointerdown", press);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("scroll", run);
      element.parentElement?.removeEventListener("pointerdown", press);
      document.removeEventListener("visibilitychange", run);
      still.removeEventListener("change", run);
    };
  }, []);

  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas with no tabindex takes no focus
  return <canvas ref={canvas} className="tunnel" aria-hidden="true" />;
}
