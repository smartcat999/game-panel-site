"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { OrigamiPuppet3D, type TimeOfDay } from "../../_components/OrigamiPuppet3D";
import { DST_EVENT_TIMELINE } from "../../_lib/events";
import { dstAudio } from "../../_lib/dstAudio";
import styles from "./winter.module.css";

const winter = DST_EVENT_TIMELINE.find(event => event.seasonTag === "冬")!;
const notices = [
  ["新宝物", "今年要一路“溜”进冬季盛宴。新宝物究竟能跑多快？"],
  ["节日衣橱", "今年有全新皮肤，往年的节日服饰也会回归。"],
  ["直播掉落", "本次盛宴有直播掉落，观看时长和领取条件待公布。"],
  ["掉落加成", "活动期间游戏内物品掉落率提高，具体倍率尚未公布。"],
  ["往年玩法", "往年可以在盛宴树下睡一觉等礼物，也能用节日烤炉做大餐。"],
];

export default function Scene() {
  const [selected, setSelected] = useState(0);
  const [time, setTime] = useState<TimeOfDay>("fullmoon");
  const [audio, setAudio] = useState(false);
  const [message, setMessage] = useState("");
  const night = time === "fullmoon";

  useEffect(() => {
    const previousMute = dstAudio.isMuted();
    dstAudio.setBgmEnabled(false);
    dstAudio.setMuted(true);
    return () => {
      dstAudio.setBgmEnabled(false);
      dstAudio.setMuted(previousMute);
    };
  }, []);

  function toggleAudio() {
    dstAudio.setMuted(audio);
    dstAudio.setBgmEnabled(!audio);
    if (!audio) dstAudio.unlockAndStartBgm();
    setAudio(!audio);
  }

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2600);
    return () => window.clearTimeout(timer);
  }, [message]);

  function toggleTime() {
    setTime(night ? "dusk" : "fullmoon");
  }

  return (
    <>
      <div className={styles.stage}>
        <OrigamiPuppet3D
          activeEventId={winter.id}
          camTarget={winter.camPreset}
          timeOfDay={time}
          unfoldKey={0}
          onCycleTimeOfDay={toggleTime}
          onLoreToast={setMessage}
        />
      </div>
      <footer className={styles.dock}>
        <div className={styles.controls}>
          <button type="button" onClick={toggleTime} aria-label={night ? "切换到黄昏" : "切换到满月"}>
            {night ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <span role="status">{message || "点篝火添柴，长按放烟花"}</span>
          <button type="button" onClick={toggleAudio} aria-label={audio ? "关闭原声" : "开启原声"}>
            {audio ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
        </div>
        <div className={styles.news}>
          <div role="group" aria-label="盛宴消息">
            {notices.map(([title], i) => (
              <button key={title} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {title}
              </button>
            ))}
          </div>
          <p key={selected} aria-live="polite">{notices[selected][1]}</p>
        </div>
      </footer>
    </>
  );
}
