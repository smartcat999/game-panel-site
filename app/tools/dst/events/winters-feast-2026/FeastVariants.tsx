"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import Countdown from "./Countdown";
import { WintersFeastGuide } from "./WintersFeastGuide";
import s from "./variants.module.css";

const base = "/images/tools/dst/";
const cast = (name: string) => base + "cast/" + name + ".png";
const itemImg = (name: string) => base + "events/winters-feast-2026/items/" + name;

interface FeastGiftItem {
  title: string;
  text: string;
  sectionId: string;
  loot: ReadonlyArray<{ src: string; alt: string }>;
  links?: ReadonlyArray<{ label: string; href: string }>;
}

const news: readonly FeastGiftItem[] = [
  {
    title: "海上滑冰帽",
    text: "踩海面直接滑冰，喂冰块无限修。",
    sectionId: "#skating",
    loot: [
      { src: itemImg("frosted-fin-cap.png"), alt: "冰霜鱼鳍帽" },
      { src: itemImg("elf-cap.png"), alt: "精灵帽" },
    ],
  },
  {
    title: "蜡烛新装备",
    text: "点蜡烛打虫，做 80% 减伤新护甲。",
    sectionId: "#candle",
    loot: [
      { src: itemImg("candle.png"), alt: "冬季盛宴蜡烛" },
      { src: itemImg("chiming-armor.png"), alt: "响铃护甲" },
      { src: itemImg("stocking.png"), alt: "圣诞袜" },
    ],
  },
  {
    title: "皮肤与加强",
    text: "看播领陷阱皮肤，登录穿 5 件圣诞装。",
    sectionId: "#drops",
    loot: [
      { src: itemImg("free-attire.png"), alt: "5 件圣诞皮肤" },
      { src: itemImg("chilled-amulet.png"), alt: "寒冰护符" },
    ],
    links: [
      { label: "查看直播掉落", href: "http://klei.gg/currentdrop" },
    ],
  },
  {
    title: "免费科雷点数",
    text: "5 条直领链共 +4,776 点，无需兑换码。",
    sectionId: "#rewards",
    loot: [
      { src: cast("firepit-bowl-homestyle"), alt: "0 点数火坑皮肤" },
      { src: itemImg("pearl-tea-shop.png"), alt: "冬季盛宴福利" },
    ],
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

type Variant = "tree" | "table" | "calendar";

export default function FeastVariants({ view, children }: { view: Variant; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [round, setRound] = useState(0);
  const [opened, setOpened] = useState<number[]>([]);
  const item = news[selected];

  function unwrap(index: number, button: HTMLButtonElement) {
    setSelected(index);
    setRound(n => n + 1);
    setOpened(prev => prev.includes(index) ? prev : [...prev, index]);
    const rect = button.getBoundingClientRect();
    dialog.current?.style.setProperty("--from-x", (rect.left + rect.width / 2 - window.innerWidth / 2) + "px");
    dialog.current?.style.setProperty("--from-y", (rect.top + rect.height / 2 - window.innerHeight / 2) + "px");
    if (!dialog.current?.open) {
      dialog.current?.showModal();
    }
  }

  function jumpToSection(sectionId: string) {
    dialog.current?.close();
    const target = document.querySelector(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const gifts = news.map(({ title }, i) => (
    <button type="button" key={title} className={s.gift}
      data-open={opened.includes(i)}
      aria-label={`拆开礼物：${title}`} onClick={e => unwrap(i, e.currentTarget)}>
      <span className={s.wrap}>
        <Box index={i} />
      </span>
      <span className={s.tag}>{opened.includes(i) && <Check size={14} />}{title}</span>
    </button>
  ));

  return (
    <div className="bg-[#16100b]">
      <section className={`${s.page} ${s[view]}`}>
        {children}
        {view === "tree" && <div className={s.weather} aria-hidden="true"><i /><i /><i /><b /></div>}
        <div className={s.content}>
          <section className={s.heading}>
            <h1>2026 冬季盛宴</h1>
            <p><time dateTime="2026-12-18T02:00:00+08:00">12 月 18 日</time> 已正式开席 · 点下方礼盒开箱</p>
            <Countdown />
          </section>

          {view === "tree" && <Clearing complete={opened.length === news.length}>{gifts}</Clearing>}
          {view === "table" && (
            <div className={s.supper}>
              <div className={s.gifts}>{gifts}</div>
              <div className={s.invitation}>
                <span className={s.holly} aria-hidden="true">❄</span>
                <h2>给幸存者的请柬</h2>
                <p>快从寒风里进屋来吧！<br />给你留了个位子。</p>
                <a href="https://steamcommunity.com/app/322330/announcements/?l=schinese" target="_blank" rel="noopener noreferrer">官方公告</a>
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
            <a
              href="#guide"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6a962]/65 bg-[#23170e]/90 px-4 py-1.5 text-xs font-bold text-[#ffebbd] shadow-lg transition hover:border-[#ffd98f] hover:bg-[#342214] sm:text-sm"
            >
              <ArrowDown size={14} />
              下滑进盛宴长桌（图鉴 &amp; 免费点数）
            </a>
          </div>
        </div>

        {/* True Gift Unboxing Modal bursting from the clicked box */}
        <dialog className={s.dialog} ref={dialog} aria-labelledby="gift-name"
          onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
          <div className={s.reveal} key={round}>
            <button type="button" aria-label="关闭" className={s.close} onClick={() => dialog.current?.close()}><X /></button>
            <div className={s.burst} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} style={{ "--angle": i * 20 + "deg", "--distance": 86 + (i % 4) * 18 + "px" } as CSSProperties} />
              ))}
              <div className={s.lootRow}>
                {item.loot.map((l, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={l.src}
                    src={l.src}
                    alt={l.alt}
                    className={s.lootItem}
                    style={{ "--loot-delay": `${0.55 + idx * 0.08}s` } as CSSProperties}
                  />
                ))}
              </div>
              <Box index={selected} />
            </div>

            <div className={s.message}>
              <h2 id="gift-name">{item.title}</h2>
              <p>{item.text}</p>
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToSection(item.sectionId)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#8c2d21] px-4 py-2 text-xs font-bold text-[#fff1d0] shadow-md transition hover:bg-[#a63729]"
                >
                  直达互动台 <ArrowDown size={13} />
                </button>
                {item.links?.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#7c5024] bg-[#fff5d8]/80 px-3.5 py-2 text-xs font-extrabold text-[#472711] transition hover:bg-[#fff8e6]"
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
              }}><RotateCcw size={15} />再拆一次</button>
            </div>
          </div>
        </dialog>
      </section>

      <WintersFeastGuide />
    </div>
  );
}
