import type { CSSProperties } from "react";

type Tone = "gold" | "frost" | "ember" | "ivory";

interface ArtTitleProps {
  id?: string;
  text: string;
  as?: "h1" | "h2" | "h3" | "div";
  tone?: Tone;
  className?: string;
  subtle?: boolean;
}

const RHYTHM = [
  { r: -3.0, y: -3, s: 1.04 },
  { r: 2.3, y: 2, s: 0.98 },
  { r: -1.7, y: -2, s: 1.06 },
  { r: 2.8, y: 2, s: 0.99 },
  { r: -2.4, y: 3, s: 1.03 },
  { r: 1.8, y: -3, s: 0.97 },
  { r: -2.0, y: 1, s: 1.04 },
] as const;

const TONE_STYLES: Record<Tone, { color: string; shadow: string }> = {
  gold: {
    color: "#ffe296",
    shadow:
      "0 2px 0 #7b4e16, 0 5px 0 rgba(16, 10, 5, 0.92), 0 0 22px rgba(255, 200, 92, 0.42)",
  },
  frost: {
    color: "#d9f3ff",
    shadow:
      "0 2px 0 #2f6c94, 0 5px 0 rgba(6, 18, 30, 0.92), 0 0 24px rgba(125, 211, 252, 0.45)",
  },
  ember: {
    color: "#ffda82",
    shadow:
      "0 2px 0 #8a4614, 0 5px 0 rgba(20, 10, 4, 0.92), 0 0 26px rgba(255, 174, 62, 0.48)",
  },
  ivory: {
    color: "#f7ead0",
    shadow:
      "0 2px 0 #5b4528, 0 4px 0 rgba(12, 8, 5, 0.88), 0 0 18px rgba(246, 214, 152, 0.25)",
  },
};

export function ArtTitle({
  id,
  text,
  as: Tag = "h2",
  tone = "gold",
  className = "",
  subtle = false,
}: ArtTitleProps) {
  const factor = subtle ? 0.5 : 1;
  const chars = Array.from(text);
  const { color, shadow } = TONE_STYLES[tone];

  return (
    <Tag
      id={id}
      aria-label={text}
      className={className}
      style={{
        fontFamily: '"DSTFeastBrush", "Kaiti SC", "STKaiti", "Songti SC", serif',
        fontWeight: 400,
        color,
        textShadow: shadow,
      }}
    >
      {chars.map((ch, i) => {
        if (ch === " ") {
          return (
            <span key={i} aria-hidden="true" style={{ display: "inline-block", width: "0.28em" }}>
              {" "}
            </span>
          );
        }
        const m = RHYTHM[i % RHYTHM.length];
        const rot = (m.r * factor).toFixed(2);
        const ty = (m.y * factor).toFixed(1);
        const sc = (1 + (m.s - 1) * factor).toFixed(3);
        const glyphStyle: CSSProperties = {
          display: "inline-block",
          transform: `translateY(${ty}px) rotate(${rot}deg) scale(${sc})`,
          paddingInline: "0.025em",
        };
        return (
          <span key={i} aria-hidden="true" style={glyphStyle}>
            {ch}
          </span>
        );
      })}
    </Tag>
  );
}
