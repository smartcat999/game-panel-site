"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import Countdown from "./Countdown";
import { WintersFeastGuide } from "./WintersFeastGuide";
import s from "./variants.module.css";

const base = "/images/tools/dst/";
const cast = (name: string) => base + "cast/" + name + ".png";
interface FeastGiftItem {
  title: string;
  text: string;
  sectionId: string;
  links?: ReadonlyArray<{ label: string; href: string }>;
}

const news: readonly FeastGiftItem[] = [
  {
    title: "海上滑冰帽",
    text: "不用造船直接踩海面滑冰！霜颚第 6 次重鱼换全年可用「冰霜鱼鳍帽」。",
    sectionId: "#skating",
  },
  {
    title: "蜡烛新装备",
    text: "点燃冬季盛宴蜡烛打铃铛嗡嗡虫，打造 80% 减伤「响铃护甲」与圣诞袜。",
    sectionId: "#candle",
  },
  {
    title: "直播与新装",
    text: "B站/斗鱼挂播 3h 领「爬行捕鸟陷阱」，登录免费穿 5 件圣诞装。",
    sectionId: "#drops",
    links: [
      { label: "查看直播掉落", href: "http://klei.gg/currentdrop" },
    ],
  },
  {
    title: "点数与暗改",
    text: "5 条 2026 点数链实测有效（共 +4,776 点），寒冰护符变随身冰箱。",
    sectionId: "#rewards",
    links: [
      { label: "领冬促 +750 点", href: "https://accounts.klei.com/link/WinterSale2026" },
      { label: "领盛宴 +1,000 点", href: "https://accounts.klei.com/link/HappyHolidays2026" },
    ],
  },
];

function Sprite({ src, className }: { src: string; className?: string }) {
  return <Image src={src} alt="" width={180} height={180} draggable={false} className={className} unoptimized loading="eager" />;
}

const giftBox = base + "events/finders-feast-2026/skins/day5-skin.png";

function Box({ index }: { index: number }) {
  return (
    <span className={s.box} style={{ "--hue": [0, 154, 58, -35][index] + "deg" } as CSSProperties} aria-hidden="true">
      <Sprite src={giftBox} className={s.bottom} />
      <Sprite src={giftBox} className={s.lid} />
    </span>
  );
}

function AdventCalendar() {
  return (
    <section className={s.paper} aria-label="2026 年 12 月活动日历">
      <span className={s.holly} aria-hidden="true">❄</span>
      <h2>2026 年 12 月</h2>
      <div className={s.month}>
        {Array.from("一二三四五六日", day => <b key={day}>{day}</b>)}
        <span />
        {Array.from({ length: 31 }, (_, i) => (
          <span key={i} data-event={i === 17 ? "winter" : i === 0 ? "finders" : undefined}>{i + 1}</span>
        ))}
      </div>
      <div className={s.legend}>
        <span>1 日　网页寻宝开始</span>
        <strong>18 日　冬季盛宴开启</strong>
      </div>
    </section>
  );
}

function TreeMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div className={s.music}>
      <audio ref={audio} src="/audio/dst-winter.mp3" preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" aria-label={playing ? "关闭节日原声" : "播放节日原声"}
        onClick={() => {
          const track = audio.current;
          if (!track) return;
          if (playing) track.pause();
          else {
            setFailed(false);
            track.play().catch((error: unknown) => {
              if (error instanceof DOMException && error.name === "AbortError") return;
              setFailed(true);
            });
          }
        }}>
        {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      {failed && <span role="status">原声暂不可用</span>}
    </div>
  );
}

const snowBanks = [[32, 42], [58, 43], [41, 55], [76, 52], [17, 69], [54, 73]];

const breezes = ["sway", "gust"];
const birdActions = ["peck", "hop", "look", "peck"];

// Choose again only after the previous movement has settled.
function useAmbientAction(choices: string[], pause: number) {
  const [action, setAction] = useState("idle");
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (motion.matches || document.hidden) {
        setAction("idle");
      } else if (action === "idle") {
        timer = window.setTimeout(() => {
          setAction(choices[Math.floor(Math.random() * choices.length)]);
        }, pause * (1 + Math.random()));
      }
    }
    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [action, choices, pause]);
  return [action, setAction] as const;
}

function FestiveTree({ onShake }: { onShake: () => void }) {
  const [wind, setWind] = useAmbientAction(breezes, 600);
  const tree = <Sprite src={cast("festive-tree")} />;
  return (
    <button type="button" className={s.fir} aria-label="摇一摇圣诞树" onClick={() => {
      if (wind === "shake") return;
      setWind("shake");
      onShake();
    }}>
      <span data-wind={wind} className={wind === "shake" ? s.shaking : undefined} aria-hidden="true">
        <span className={s.roots}>{tree}</span>
        <span className={s.bough}>
          {tree}
          <span className={s.crown} onAnimationEnd={e => {
            if (e.target === e.currentTarget) setWind("idle");
          }}>
            {tree}
            <i className={s.gold} /><i className={s.red} />
          </span>
          <i className={s.amber} /><i className={s.ice} />
        </span>
        {wind === "shake" && snowBanks.map(([x, y], bank) => (
          <span key={bank} className={s.powder} style={{ left: x + "%", top: y + "%", "--side": x < 50 ? -1 : 1,
            "--lag": 110 + bank * 53 + "ms" } as CSSProperties}>
            <b /><b /><b /><b /><b />
          </span>
        ))}
      </span>
    </button>
  );
}

function Clearing({ complete, children }: { complete: boolean; children: ReactNode }) {
  const [action, setAction] = useAmbientAction(birdActions, 1350);
  const [lit, setLit] = useState(true);
  return (
    <div className={s.clearing} data-complete={complete}>
      <FestiveTree onShake={() => { if (action !== "flight") setAction("hop"); }} />
      <button type="button" className={s.bird} aria-label="逗逗雪鸟" onClick={() => setAction("flight")}>
        <span data-action={action} className={action === "flight" ? s.flight : undefined}>
          <span className={s.body} onAnimationEnd={e => {
            if (e.target === e.currentTarget) setAction("idle");
          }}>
            <Sprite src={cast("snowbird")} />
            <svg className={s.wing} viewBox="0 0 64 64" aria-hidden="true" stroke="#0b1316" strokeLinejoin="round">
              <path fill="#426977" strokeWidth="1.7" d="M39 32Q34 23 26 19L6 6 12 17 4 14Q8 23 14 26L7 24Q10 32 19 34L14 35Q26 44 38 37Z" />
              <path fill="#b1dce3" d="M36 31 14 14 24 26 12 20 25 32 15 29Q27 39 36 35Z" />
              <path fill="none" d="m17 18 13 11m-15-6 12 8m-7 1 9 3" />
            </svg>
          </span>
        </span>
      </button>
      <TreeMusic />
      <button type="button" className={s.lamp} aria-label="提灯" aria-pressed={lit} onClick={() => setLit(!lit)}>
        <Sprite src={cast("lantern")} />
      </button>
      <div className={s.gifts}>{children}</div>
    </div>
  );
}

function Surprise() {
  return (
    <span className={s.surprise} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ "--angle": i * 25 - 138 + "deg", "--distance": 34 + i % 4 * 11 + "px" } as CSSProperties} />
      ))}
    </span>
  );
}

type Variant = "tree" | "table" | "calendar";

export default function FeastVariants({ view, children }: { view: Variant; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [round, setRound] = useState(0);
  const [opened, setOpened] = useState<number[]>([]);
  const item = news[selected];
  const [reading, setReading] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function dismiss() {
    setReading(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!reading) return;
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") dismiss(); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [reading]);

  function unwrap(index: number, button: HTMLButtonElement) {
    setSelected(index);
    setRound(n => n + 1);
    setOpened(prev => prev.includes(index) ? prev : [...prev, index]);
    if (view === "tree") {
      trigger.current = button;
      setReading(true);
      return;
    }
    const rect = button.getBoundingClientRect();
    dialog.current?.style.setProperty("--from-x", (rect.left + rect.width / 2 - window.innerWidth / 2) + "px");
    dialog.current?.style.setProperty("--from-y", (rect.top + rect.height / 2 - window.innerHeight / 2) + "px");
    dialog.current?.showModal();
  }

  const gifts = news.map(({ title }, i) => (
    <button type="button" key={title} className={s.gift}
      data-open={view === "tree" && opened.includes(i)}
      data-active={reading && i === selected}
      aria-label={`拆开礼物：${title}`} onClick={e => unwrap(i, e.currentTarget)}>
      <span className={s.wrap} key={reading && selected === i ? round : 0}>
        <Box index={i} />
        {reading && selected === i && <Surprise />}
      </span>
      <span className={s.tag}>{opened.includes(i) && <Check size={14} />}{title}</span>
    </button>
  ));

  return (
    <div className="bg-[#0d141a]">
      <section className={`${s.page} ${s[view]}`} onClick={e => {
        if (reading && e.target instanceof Element && !e.target.closest("button, a")) dismiss();
      }}>
        {children}
        {view === "tree" && <div className={s.weather} aria-hidden="true"><i /><i /><i /><b /></div>}
        <div className={s.content}>
          <section className={s.heading} aria-hidden={reading}>
            <h1>2026 冬季盛宴</h1>
            <p>已于 <time dateTime="2026-12-18T02:00:00+08:00">12 月 18 日</time> 正式开席 · 768736 热修已同步</p>
            <Countdown />
          </section>

          {view === "tree" && (
            <div className={s.note} role="status" aria-atomic="true">
              {reading && (
                <div key={round}>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                  <div className="pointer-events-auto mt-2.5 flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={item.sectionId}
                      className="inline-flex items-center gap-1 rounded-full bg-[#f3c579] px-3.5 py-1 text-xs font-bold text-[#1a140c] shadow-md transition hover:bg-[#ffe19c]"
                    >
                      查看详细图鉴
                      <ArrowDown size={13} />
                    </a>
                    {item.links?.map(link => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#ffdb95]/50 bg-[#141c2a]/90 px-3.5 py-1 text-xs font-semibold text-[#ffdb95] transition hover:border-[#ffdb95] hover:bg-[#1f2c42]"
                      >
                        {link.label}
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {view === "tree" && <Clearing complete={opened.length === news.length}>{gifts}</Clearing>}
          {view === "table" && (
            <div className={s.supper}>
              <div className={s.gifts}>{gifts}</div>
              <div className={s.invitation}>
                <span className={s.holly} aria-hidden="true">❄</span>
                <h2>给幸存者的请柬</h2>
                <p>快从寒风里进屋来吧！<br />给你留了个位子。</p>
                <a href="https://steamcommunity.com/app/322330/announcements/?l=schinese" target="_blank" rel="noopener noreferrer">读 Klei 公告</a>
              </div>
            </div>
          )}
          {view === "calendar" && (
            <div className={s.almanac}>
              <AdventCalendar />
              <div className={s.inventory}>
                <h2>盛宴礼物</h2>
                <div className={s.gifts}>{gifts}</div>
              </div>
            </div>
          )}
          <div className={s.hint}>
            {reading ? (
              <button type="button" onClick={dismiss} className={s.back}>
                <ArrowLeft size={15} />返回主视图
              </button>
            ) : (
              <a
                href="#guide"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ffdb95]/35 bg-[#121924]/80 px-4 py-1.5 text-xs font-semibold text-[#ffdf99] transition hover:border-[#ffdb95] hover:bg-[#1a2434] sm:text-sm"
              >
                <ArrowDown size={14} />
                下滑查看 2026 完整物品图鉴、配方与 +4,776 点数直链
              </a>
            )}
          </div>
        </div>

        <dialog className={s.dialog} ref={dialog} aria-labelledby="gift-name"
          onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
          <div className={s.reveal} key={round}>
            <button type="button" aria-label="关闭" className={s.close} onClick={() => dialog.current?.close()}><X /></button>
            <div className={s.burst} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} style={{ "--angle": i * 20 + "deg", "--distance": 78 + (i % 4) * 17 + "px" } as CSSProperties} />
              ))}
              <Box index={selected} />
            </div>
            <div className={s.message}>
              <h2 id="gift-name">{item.title}</h2>
              <p>{item.text}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <a
                  href={item.sectionId}
                  onClick={() => dialog.current?.close()}
                  className="inline-flex items-center gap-1 rounded-full bg-[#f3c579] px-3.5 py-1.5 text-xs font-bold text-[#1a140c]"
                >
                  查看详细图鉴 <ArrowDown size={13} />
                </a>
                {item.links?.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#ffdb95]/45 bg-[#1b2436]/90 px-3.5 py-1.5 text-xs font-semibold text-[#ffdb95]"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
              <button type="button" className={s.replay} onClick={() => {
                dialog.current?.style.removeProperty("--from-x");
                dialog.current?.style.removeProperty("--from-y");
                setRound(n => n + 1);
              }}><RotateCcw size={16} />再拆一次</button>
            </div>
          </div>
        </dialog>
      </section>

      <WintersFeastGuide />
    </div>
  );
}
