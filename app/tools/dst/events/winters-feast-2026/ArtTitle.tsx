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
  { r: -3.2, y: -3, s: 1.04 },
  { r: 2.4, y: 3, s: 0.97 },
  { r: -1.8, y: -2, s: 1.07 },
  { r: 3.1, y: 2, s: 0.99 },
  { r: -2.6, y: 4, s: 1.03 },
  { r: 1.9, y: -4, s: 0.96 },
  { r: -2.2, y: 1, s: 1.05 },
] as const;

const TONE_GRADIENTS: Record<Tone, string> = {
  gold: "linear-gradient(180deg, #fffbe8 6%, #f8cf72 62%, #c9862d 100%)",
  frost: "linear-gradient(180deg, #ffffff 8%, #cbeeff 60%, #72c0ea 100%)",
  ember: "linear-gradient(180deg, #fff9de 8%, #ffd26e 58%, #db8230 100%)",
  ivory: "linear-gradient(180deg, #fffdf4 10%, #f1dfb9 78%, #d2b37c 100%)",
};

const TONE_SHADOWS: Record<Tone, string> = {
  gold: "drop-shadow(0 5px 0 rgba(16, 10, 5, 0.85)) drop-shadow(0 0 22px rgba(255, 198, 92, 0.36))",
  frost: "drop-shadow(0 5px 0 rgba(6, 18, 30, 0.85)) drop-shadow(0 0 24px rgba(125, 211, 252, 0.42))",
  ember: "drop-shadow(0 5px 0 rgba(20, 10, 4, 0.88)) drop-shadow(0 0 26px rgba(255, 178, 66, 0.44))",
  ivory: "drop-shadow(0 4px 0 rgba(12, 8, 5, 0.82)) drop-shadow(0 0 18px rgba(246, 214, 152, 0.24))",
};

export function ArtTitle({
  id,
  text,
  as: Tag = "h2",
  tone = "gold",
  className = "",
  subtle = false,
}: ArtTitleProps) {
  const factor = subtle ? 0.52 : 1;
  const chars = Array.from(text);

  return (
    <Tag
      id={id}
      aria-label={text}
      className={className}
      style={{
        fontFamily: '"DSTFeastBrush", "Kaiti SC", "STKaiti", "Songti SC", serif',
        fontWeight: 400,
        textShadow: "none",
        filter: TONE_SHADOWS[tone],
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
          backgroundImage: TONE_GRADIENTS[tone],
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          textShadow: "none",
          paddingInline: "0.02em",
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
