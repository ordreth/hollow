import { type ShapeName, shapes } from "../scene/shapes";

export function Silhouette({ shape, name }: { shape: ShapeName; name: string }) {
  return (
    <svg
      className="silhouette"
      viewBox="-1 -0.75 2 1.5"
      aria-hidden="true"
      style={{ viewTransitionName: `shape-${name}` }}
    >
      {shapes[shape].map(([x, y, width, height, radius]) => (
        <rect
          key={`${x} ${y} ${width}`}
          x={x - width / 2}
          y={y - height / 2}
          width={width}
          height={height}
          rx={radius}
          pathLength={1}
        />
      ))}
    </svg>
  );
}
