"use client";

import { useEffect, useState } from "react";

const start = Date.parse("2026-12-18T02:00:00+08:00");

export default function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      const left = Math.ceil((start - Date.now()) / 1000);
      setSeconds(Math.max(left, 0));
      if (left <= 0) clearInterval(timer);
    };
    const timer = setInterval(tick, 1000);
    tick();
    return () => clearInterval(timer);
  }, []);

  if (seconds === 0) return <p className="text-2xl font-bold text-[#ffd48a]">活动已开启</p>;
  const t = seconds ?? 0;
  const values = [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60];
  return (
    <div role="timer" aria-label="距离冬季盛宴开启" className="flex items-baseline justify-center gap-3 text-[#ffdb95] tabular-nums md:gap-5">
      {["天", "时", "分", "秒"].map((unit, i) => (
        <span key={unit} className="text-[clamp(1.15rem,3dvh,1.8rem)] leading-tight font-semibold">
          <span key={values[i]} className="inline-block min-w-[2ch]">{seconds === null ? "--" : String(values[i]).padStart(2, "0")}</span>
          <span className="ml-1 text-xs font-medium text-[#f6dbac] md:text-sm">{unit}</span>
        </span>
      ))}
    </div>
  );
}
