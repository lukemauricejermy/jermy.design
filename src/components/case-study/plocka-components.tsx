import Image from "next/image";
import type { ReactNode } from "react";

// Real components from Plocka, captured one element at a time from the app, in
// two straight columns either side of a phone. Shared by the case hero and the
// homepage card, so the two can't drift apart.
//
// Each capture is cut a few pixels inside its edge; r is the corner radius
// that leaves, in source pixels, so the rounding here matches the component's.
type Piece = { src: string; w: number; h: number; r: number; alt: string };

// Each entry is a row. Pieces share a row by their real widths, so everything
// in a column is at the same scale.
const LEFT: Piece[][] = [
  [{ src: "frost", w: 1018, h: 232, r: 62, alt: "Warning banner: frost tonight, cover anything tender that's planted out" }],
  [
    { src: "soil", w: 487, h: 292, r: 62, alt: "Soil: 13 °C, warm enough to sow" },
    { src: "daylight", w: 487, h: 292, r: 62, alt: "Daylight: 19h 34m, gaining 1 minute a day" },
  ],
  [{ src: "stack", w: 1018, h: 406, r: 62, alt: "Task stack: sow and plant, 4 jobs, 3 overdue" }],
];
const RIGHT: Piece[][] = [
  [{ src: "task", w: 1018, h: 319, r: 62, alt: "Task card: sow carrots in the top bed, overdue" }],
  [
    { src: "spinach", w: 508, h: 838, r: 56, alt: "Crop tile: spinach, easy here, chosen" },
    { src: "radish", w: 508, h: 838, r: 56, alt: "Crop tile: radish, easy here" },
  ],
];
const ROW_WIDTH = 1018;

/**
 * One column. `width` and `gap` are CSS lengths in the parent's container
 * units; `wrap` lets the hero animate each row in.
 */
export function PlockaComponents({
  side,
  width,
  gap,
  sizes,
  wrap = (row) => row,
}: {
  side: "left" | "right";
  width: string;
  gap: string;
  sizes: string;
  wrap?: (row: ReactNode, index: number) => ReactNode;
}) {
  return (side === "left" ? LEFT : RIGHT).map((row, i) => (
    <div key={row[0].src} style={{ width }}>
      {wrap(
        <div className="flex" style={{ gap }}>
          {row.map((piece) => (
            <div
              key={piece.src}
              className="min-w-0 overflow-hidden"
              style={{
                flex: `${piece.w} 1 0`,
                borderRadius: `calc(${width} * ${(piece.r / ROW_WIDTH).toFixed(4)})`,
                boxShadow: `0 calc(${width} * 0.06) calc(${width} * 0.12) calc(${width} * -0.05) rgb(25 14 85 / 0.55)`,
              }}
            >
              <Image
                src={`/images/cases/plocka-v2/components/${piece.src}.webp`}
                alt={piece.alt}
                width={piece.w}
                height={piece.h}
                sizes={sizes}
                className="block h-auto w-full"
              />
            </div>
          ))}
        </div>,
        i,
      )}
    </div>
  ));
}
