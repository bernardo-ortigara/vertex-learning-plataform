import { cn } from "@/lib/cn";

/** Positions are percentages of the 1120 by 420 Figma frame. Figma layer blur is twice the CSS value. */
const shapes = [
  { color: "bg-backdrop-accent", left: -10.71, top: -38.1, width: 50, blur: 45 },
  { color: "bg-backdrop-accent", left: 57.14, top: 28.57, width: 55.36, blur: 45 },
  { color: "bg-surface", left: 33.93, top: -52.38, width: 37.5, blur: 35 },
  { color: "bg-backdrop-soft", left: 73.21, top: -14.29, width: 26.79, blur: 35 },
  { color: "bg-backdrop-soft", left: 16.07, top: 54.76, width: 23.21, blur: 35 },
  { color: "bg-surface", left: 50, top: 59.52, width: 10.71, blur: 25 },
];

/** Soft shapes that give glass something to refract. Use behind heroes and sign-in. */
export function Backdrop({
  fade = false,
  className,
}: {
  /** Dissolves the bottom edge into the canvas. */
  fade?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none overflow-hidden bg-canvas", className)}>
      <div className="relative size-full">
        {shapes.map((shape, index) => (
          <div
            key={index}
            className={cn("absolute aspect-square rounded-full", shape.color)}
            style={{
              left: `${shape.left}%`,
              top: `${shape.top}%`,
              width: `${shape.width}%`,
              filter: `blur(${shape.blur}px)`,
            }}
          />
        ))}
        {fade && (
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-(--bg-canvas)" />
        )}
      </div>
    </div>
  );
}
