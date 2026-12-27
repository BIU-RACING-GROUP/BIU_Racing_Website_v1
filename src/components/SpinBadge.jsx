import { useId } from "react";

const SIZE = 200;

// Text running round a circle. The text is repeated as many times as fits
// near the target letter size, then the size is tuned so it fills the whole
// outline in a tight, even ring (textLength fixes the last few pixels).
const CHAR_WIDTH = 0.6; // Rajdhani bold capitals, in em

export function SpinText({ text, r = 80, size = 20, repeat, className = "" }) {
  const id = `spin-${useId().replace(/:/g, "")}`;
  const c = SIZE / 2;
  const circumference = 2 * Math.PI * r;
  const unitWidth = text.length * CHAR_WIDTH;
  const repeats =
    repeat || Math.max(1, Math.round(circumference / (unitWidth * size)));
  const fontSize = circumference / (unitWidth * repeats);
  const full = text.repeat(repeats);
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={`spin-text ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path
          id={id}
          d={`M${c},${c} m-${r},0 a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 -${2 * r},0`}
        />
      </defs>
      <text style={{ fontSize }}>
        <textPath
          href={`#${id}`}
          textLength={circumference - 4}
          lengthAdjust="spacing"
        >
          {full}
        </textPath>
      </text>
    </svg>
  );
}
