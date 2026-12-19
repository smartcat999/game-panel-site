"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Snowflake, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./EventPaper.module.css";

const INVITE_SPRITES = [
  { src: "/images/tools/dst/events/winters-feast-2026/items/frosted-fin-cap.png", alt: "冰霜鱼鳍帽" },
  { src: "/images/tools/dst/events/winters-feast-2026/items/candle.png", alt: "冬季盛宴蜡烛" },
  { src: "/images/tools/dst/events/winters-feast-2026/items/chiming-armor.png", alt: "响铃护甲" },
] as const;

type PaperProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

function PaperDialog({ title, onClose, children }: PaperProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} aria-label={title} className={s.dialog}
      onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={s.sheet}>
        <button type="button" className={s.close} aria-label="关闭" onClick={onClose}><X size={20} /></button>
        <h2>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function EventInvitation({ title, children, onClose, href, action }: PaperProps & {
  href: string;
  action: string;
}) {
  useEffect(() => {
    const img = new window.Image();
    img.src = "/images/tools/dst/events/winters-feast-2026/forest-warm.webp";
  }, []);

  return (
    <PaperDialog title={title} onClose={onClose}>
      <div className={s.letter}>
        <div className={s.envelope} aria-hidden="true">
          <span className={s.flap} />
          <span className={s.seal}><Snowflake size={26} /></span>
        </div>
        <div className={s.spriteStrip} aria-hidden="true">
          {INVITE_SPRITES.map((sp) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={sp.src} src={sp.src} alt={sp.alt} className={s.spriteIcon} />
          ))}
        </div>
        {children}
        <div className={s.actions}>
          <Link href={href} className={s.action}>
            <span>{action}</span>
            <ArrowRight size={15} />
          </Link>
          <button type="button" onClick={onClose} className={s.later}>
            先逛寻宝地图
          </button>
        </div>
      </div>
    </PaperDialog>
  );
}

type RewardDay = {
  day: number;
  status: "locked" | "unlocked";
  reward: string;
  rewardImage: string | null;
};

export function RewardCalendar({ year, month, days, selectedDay, onSelect, onClose }: {
  year: number;
  month: number;
  days: RewardDay[];
  selectedDay: number;
  onSelect: (day: number) => void;
  onClose: () => void;
}) {
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const selected = days.find(d => d.day === selectedDay);
  return (
    <PaperDialog title={`${year} 年 ${month} 月奖励日历`} onClose={onClose}>
      <div className={s.month}>
        {Array.from("一二三四五六日", day => <b key={day}>{day}</b>)}
        {days.map(({ day, status, reward, rewardImage }) => {
          const locked = status === "locked";
          const label = `${month} 月 ${day} 日，${locked ? "待解锁" : reward}`;
          return (
            <button key={day} type="button" title={label} aria-label={label} disabled={locked}
              style={{ gridColumnStart: (day - 1 + offset) % 7 + 1 }}
              aria-current={day === selectedDay ? "date" : undefined}
              onClick={() => { onSelect(day); onClose(); }}>
              {day}
              {locked ? <Lock size={14} /> : rewardImage && (
                <Image src={rewardImage} width={36} height={36} alt="" unoptimized />
              )}
            </button>
          );
        })}
      </div>
      <p className={s.reward}>{month} 月 {selectedDay} 日　{selected?.reward}</p>
      <p className={s.help}>点击已解锁的日期查看当天的寻宝点位</p>
    </PaperDialog>
  );
}
