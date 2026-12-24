import React, { useMemo, useRef, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Bookmark,
  Download,
  RefreshCw,
  Calendar,
  Shuffle,
  Stamp,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  COOKIE_STAMP_PHRASES,
  getTodayWeekdayFortune,
  LUCK_GROUP_FORTUNES,
  LuckGroupId,
  WEEKDAY_FORTUNES,
} from "../data/dailyFortunes";
import { SavedReading, UserBirthProfile } from "../types/divination";
import { calculateBaziChart } from "../utils/bazi";

type FortuneMode = "weekday" | "random" | "stamp";
type CakeStyle = "cookie" | "dorayaki" | "bao" | "tag";
type ShakePhase = "idle" | "shaking" | "dropped";

interface ActiveFortuneSlip {
  stickNumber: number;
  sourceLabel: string;
  vibeTitle: string;
  quote: string;
  cookieStamp: string;
  luckyAction: string;
  sweetPairing: string;
  luckyHours?: string;
}

interface DailyFortuneStudioProps {
  profile: UserBirthProfile;
  onSaveReading: (reading: SavedReading) => void;
  onAskAi?: (prompt?: string) => void;
}

// Gentle procedural bamboo-stick rattle sound using Web Audio API (no external audio files needed)
function playShakeRattleSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const clickTimes = [0.05, 0.16, 0.28, 0.4, 0.52, 0.65, 0.82];
    clickTimes.forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const isFinalDrop = idx === clickTimes.length - 1;
      osc.type = isFinalDrop ? "triangle" : "sine";
      osc.frequency.setValueAtTime(isFinalDrop ? 680 : 320 + (idx % 3) * 75, ctx.currentTime + offset);
      osc.frequency.exponentialRampToValueAtTime(
        isFinalDrop ? 420 : 160,
        ctx.currentTime + offset + (isFinalDrop ? 0.16 : 0.05)
      );
      gain.gain.setValueAtTime(isFinalDrop ? 0.12 : 0.06, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + offset + (isFinalDrop ? 0.18 : 0.06)
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + (isFinalDrop ? 0.2 : 0.07));
    });
    window.setTimeout(() => {
      void ctx.close();
    }, 1200);
  } catch {
    // Ignore audio errors if autoplay policy blocks
  }
}

function drawFortuneCardPng(params: {
  vibeTitle: string;
  sourceLabel: string;
  quote: string;
  cookieStamp: string;
  luckyAction: string;
  cakeStyle: CakeStyle;
  isStampOnly?: boolean;
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
  grad.addColorStop(0, "#121622");
  grad.addColorStop(1, "#0B0E14");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = "rgba(200, 162, 90, 0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, 984, 984);
  ctx.strokeStyle = "rgba(200, 162, 90, 0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 66, 948, 948);

  ctx.fillStyle = "#C8A25A";
  ctx.font = "600 28px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("THIÊN CƠ CÁC · LẮC QUẺ MỞ VẬN", 540, 140);

  const cx = 540;
  const cy = params.isStampOnly ? 480 : 330;
  const r = params.isStampOnly ? 210 : 120;

  if (params.cakeStyle === "tag") {
    ctx.fillStyle = "#F6EBD4";
    ctx.beginPath();
    ctx.roundRect(cx - r * 1.35, cy - r * 0.72, r * 2.7, r * 1.44, 24);
    ctx.fill();
    ctx.strokeStyle = "#C8A25A";
    ctx.lineWidth = 5;
    ctx.stroke();
  } else {
    const cakeFill =
      params.cakeStyle === "dorayaki"
        ? "#B86B2B"
        : params.cakeStyle === "bao"
          ? "#F5EFE4"
          : "#E1A955";
    const cakeEdge =
      params.cakeStyle === "dorayaki"
        ? "#7D4214"
        : params.cakeStyle === "bao"
          ? "#D8CEBC"
          : "#B97D2E";
    ctx.fillStyle = cakeFill;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = cakeEdge;
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.strokeStyle = "rgba(120, 62, 16, 0.28)";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = params.cakeStyle === "dorayaki" ? "#FFF2D6" : "#5A2E0C";
  ctx.font = `700 ${params.isStampOnly ? 42 : 26}px 'Lora', Georgia, serif`;
  ctx.fillText(params.cookieStamp, cx, cy + 12);

  if (params.isStampOnly) {
    ctx.fillStyle = "#F3EFE6";
    ctx.font = "600 36px 'Lora', Georgia, serif";
    ctx.fillText(`"${params.cookieStamp}"`, 540, 800);
    ctx.fillStyle = "#A9B2C2";
    ctx.font = "400 24px 'Be Vietnam Pro', sans-serif";
    ctx.fillText("Cười nhiều một chút · Tâm khai sáng · Vận lành tự kéo tới", 540, 865);
  } else {
    ctx.fillStyle = "#C8A25A";
    ctx.font = "600 26px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`${params.sourceLabel} · ${params.vibeTitle}`.toUpperCase(), 540, 520);

    ctx.fillStyle = "#FAF3E3";
    ctx.beginPath();
    ctx.roundRect(110, 558, 860, 230, 18);
    ctx.fill();
    ctx.strokeStyle = "#C8A25A";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#1E1914";
    ctx.font = "italic 600 34px 'Lora', Georgia, serif";
    const words = `“${params.quote}”`.split(" ");
    const lines: string[] = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > 760) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    const startY = 675 - ((lines.length - 1) * 48) / 2;
    lines.forEach((line, i) => {
      ctx.fillText(line, 540, startY + i * 50);
    });

    ctx.fillStyle = "#A9B2C2";
    ctx.font = "400 23px 'Be Vietnam Pro', sans-serif";
    const actionText = `Mẹo khai vận: ${params.luckyAction}`;
    const actionWords = actionText.split(" ");
    const aLines: string[] = [];
    let aCurr = "";
    for (const w of actionWords) {
      const test = aCurr ? `${aCurr} ${w}` : w;
      if (ctx.measureText(test).width > 860) {
        aLines.push(aCurr);
        aCurr = w;
      } else {
        aCurr = test;
      }
    }
    if (aCurr) aLines.push(aCurr);
    aLines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, 540, 860 + i * 36);
    });
  }

  ctx.fillStyle = "rgba(200, 162, 90, 0.75)";
  ctx.font = "500 22px 'JetBrains Mono', monospace";
  ctx.fillText("hiep-bi.github.io/thien-co-cac", 540, 975);

  const link = document.createElement("a");
  link.download = `thien-co-cac-mo-van-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function DailyFortuneStudio({
  profile,
  onSaveReading,
  onAskAi,
}: DailyFortuneStudioProps) {
  const todayFortune = useMemo(() => getTodayWeekdayFortune(new Date()), []);
  const [mode, setMode] = useState<FortuneMode>("weekday");
  const [selectedWeekdayIdx, setSelectedWeekdayIdx] = useState<number>(todayFortune.dayIndex);
  const [selectedLuckGroup, setSelectedLuckGroup] = useState<LuckGroupId | "all">("all");
  const [phase, setPhase] = useState<ShakePhase>("idle");
  const [dropKey, setDropKey] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [activeSlip, setActiveSlip] = useState<ActiveFortuneSlip>({
    stickNumber: 68,
    sourceLabel: todayFortune.dayLabel,
    vibeTitle: todayFortune.vibeTitle,
    quote: todayFortune.featuredQuote,
    cookieStamp: todayFortune.cookieStamp,
    luckyAction: todayFortune.luckyAction,
    sweetPairing: todayFortune.sweetPairing,
    luckyHours: todayFortune.luckyHours,
  });

  const [cakeStyle, setCakeStyle] = useState<CakeStyle>("cookie");
  const [stampText, setStampText] = useState<string>(COOKIE_STAMP_PHRASES[0].text);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const altarRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const baziMini = useMemo(() => {
    if (!profile.birthDate) return null;
    return calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
    });
  }, [profile.birthDate, profile.birthHour, profile.birthMinute, profile.gender]);

  const triggerShakeAndDrop = (nextSlip: Omit<ActiveFortuneSlip, "stickNumber">, scroll = false) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase("shaking");
    setSavedNotice(false);
    setCopiedNotice(false);

    if (soundEnabled) {
      playShakeRattleSound();
    }

    if (scroll && window.innerWidth < 1024) {
      altarRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    const luckyNumbers = [8, 16, 18, 26, 28, 36, 39, 66, 68, 79, 86, 88, 99];
    const stickNumber = luckyNumbers[Math.floor(Math.random() * luckyNumbers.length)];

    timerRef.current = window.setTimeout(() => {
      setActiveSlip({ ...nextSlip, stickNumber });
      setDropKey((k) => k + 1);
      setPhase("dropped");
    }, 850);
  };

  const pickNextDistinct = (pool: string[], current: string): string => {
    if (pool.length <= 1) return pool[0] || current;
    const idx = pool.indexOf(current);
    if (idx >= 0) return pool[(idx + 1) % pool.length];
    return pool[0];
  };

  const handleShakeWeekday = (dayIdx: number, cycleNext = false) => {
    const item = WEEKDAY_FORTUNES.find((d) => d.dayIndex === dayIdx) || todayFortune;
    setSelectedWeekdayIdx(item.dayIndex);
    const pool = [item.featuredQuote, ...item.bonusQuotes];
    const pickedQuote = cycleNext ? pickNextDistinct(pool, activeSlip.quote) : item.featuredQuote;
    triggerShakeAndDrop(
      {
        sourceLabel: item.dayLabel,
        vibeTitle: item.vibeTitle,
        quote: pickedQuote,
        cookieStamp: item.cookieStamp,
        luckyAction: item.luckyAction,
        sweetPairing: item.sweetPairing,
        luckyHours: item.luckyHours,
      },
      true
    );
  };

  const handleShakeRandomGroup = (groupId: LuckGroupId | "all", cycleNext = false) => {
    setSelectedLuckGroup(groupId);
    let chosenGroup = LUCK_GROUP_FORTUNES[0];

    if (groupId === "all") {
      const others = LUCK_GROUP_FORTUNES.filter((g) => g.label !== activeSlip.vibeTitle);
      const source = others.length > 0 ? others : LUCK_GROUP_FORTUNES;
      chosenGroup = source[Math.floor(Math.random() * source.length)];
    } else {
      chosenGroup = LUCK_GROUP_FORTUNES.find((g) => g.id === groupId) || LUCK_GROUP_FORTUNES[0];
    }

    const pool = [chosenGroup.featuredQuote, ...chosenGroup.extraQuotes];
    const pickedQuote = cycleNext
      ? pickNextDistinct(pool, activeSlip.quote)
      : chosenGroup.featuredQuote;

    triggerShakeAndDrop(
      {
        sourceLabel: "Lắc Quẻ Mở Vận",
        vibeTitle: chosenGroup.label,
        quote: pickedQuote,
        cookieStamp: chosenGroup.cookieStamp,
        luckyAction: chosenGroup.luckyAction,
        sweetPairing: chosenGroup.sweetPairing,
      },
      true
    );
  };

  const handleCopyQuote = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSaveTodayFortune = () => {
    onSaveReading({
      id: `fortune-${Date.now()}`,
      kind: "fortune",
      kindLabel: "Lắc Quẻ Mở Vận",
      title: `Quẻ số ${activeSlip.stickNumber} · ${activeSlip.sourceLabel} (${activeSlip.vibeTitle})`,
      subtitle: `Tem bánh: “${activeSlip.cookieStamp}”`,
      summary: `“${activeSlip.quote}”`,
      createdAt: new Date().toLocaleString("vi-VN"),
      details: [
        `Câu chúc mở vận: “${activeSlip.quote}”`,
        `Mẹo nhỏ kích hoạt vận may: ${activeSlip.luckyAction}`,
        `Món ngọt hợp vía: ${activeSlip.sweetPairing}`,
        ...(activeSlip.luckyHours ? [`Khung giờ dễ gặp tin vui: ${activeSlip.luckyHours}`] : []),
      ],
    });
    setSavedNotice(true);
  };

  const cakeVisualStyle: Record<
    CakeStyle,
    { label: string; bg: string; ring: string; text: string; shape: string }
  > = {
    cookie: {
      label: "Bánh Quy Bơ",
      bg: "bg-gradient-to-br from-[#ECC172] via-[#D99D47] to-[#B77728]",
      ring: "border-[#915A19]",
      text: "text-[#4D2608]",
      shape: "rounded-full w-56 h-56",
    },
    dorayaki: {
      label: "Bánh Dorayaki",
      bg: "bg-gradient-to-br from-[#C87A35] via-[#A95D1E] to-[#7C3E0E]",
      ring: "border-[#5D2C07]",
      text: "text-[#FFF1D4]",
      shape: "rounded-full w-60 h-56",
    },
    bao: {
      label: "Bánh Bao Sữa",
      bg: "bg-gradient-to-br from-[#FFFDF9] via-[#F4EBDC] to-[#E2D4BD]",
      ring: "border-[#CBBAA0]",
      text: "text-[#7A3528]",
      shape: "rounded-[48%_48%_44%_44%] w-56 h-52",
    },
    tag: {
      label: "Thẻ Kẹp Vàng Kim",
      bg: "bg-gradient-to-br from-[#FBF4E4] via-[#F3E4C2] to-[#E7D09D]",
      ring: "border-[#C8A25A]",
      text: "text-[#3B2610]",
      shape: "rounded-2xl w-68 h-40",
    },
  };

  const isShaking = phase === "shaking";
  const isDropped = phase === "dropped";

  return (
    <section className="space-y-6">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6]">
            Lắc Quẻ &amp; Bóc Bánh Mở Vận Hôm Nay
          </h1>
          <p className="text-sm text-[#A9B2C2]">
            Bấm lắc ống xăm cho rớt thẻ quẻ may mắn — đọc thấy vui, cười nhiều một chút là vận lành tự kéo tới!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("weekday")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              mode === "weekday"
                ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            1. Theo Thứ
          </button>
          <button
            type="button"
            onClick={() => setMode("random")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              mode === "random"
                ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            2. Bốc 5 Nhóm Vận
          </button>
          <button
            type="button"
            onClick={() => setMode("stamp")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              mode === "stamp"
                ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
            }`}
          >
            <Stamp className="w-3.5 h-3.5" />
            3. Khắc Chữ Lên Bánh
          </button>
        </div>
      </div>

      {mode !== "stamp" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Fortune Stick Shaker Stage */}
          <div
            ref={altarRef}
            className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#171C2A] to-[#111520] border border-[#C8A25A]/30 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.14em] text-[#C8A25A] font-semibold">
                {activeSlip.sourceLabel} · {activeSlip.vibeTitle}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  title={soundEnabled ? "Tắt tiếng lắc quẻ" : "Bật tiếng lắc quẻ"}
                  className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#A9B2C2] hover:text-[#F3EFE6] cursor-pointer"
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                  Độ Khai Tâm: 100%
                </span>
              </div>
            </div>

            {/* Shake-and-Drop Cylinder Interaction */}
            <div className="flex flex-col items-center justify-center py-3 space-y-4">
              <button
                type="button"
                disabled={isShaking}
                onClick={() =>
                  mode === "weekday"
                    ? handleShakeWeekday(selectedWeekdayIdx, isDropped)
                    : handleShakeRandomGroup(selectedLuckGroup, isDropped)
                }
                aria-label="Nhấn để lắc ống rớt quẻ"
                className="group relative flex flex-col items-center focus:outline-none cursor-pointer disabled:cursor-wait"
              >
                {/* Animated Bamboo Fortune Cylinder (Ống Lắc Quẻ) */}
                <div
                  className={`relative w-44 h-48 flex items-end justify-center ${
                    isShaking ? "animate-shaker-wiggle" : "group-hover:scale-105 transition-transform"
                  }`}
                >
                  {/* Protruding Bamboo Sticks */}
                  <div className="absolute top-3 inset-x-0 flex items-end justify-center gap-1.5 pointer-events-none">
                    {[
                      { h: "h-20", rot: "-rotate-12", delay: "0ms" },
                      { h: "h-24", rot: "-rotate-6", delay: "60ms" },
                      { h: "h-28", rot: "-rotate-2", delay: "120ms" },
                      { h: "h-26", rot: "rotate-3", delay: "40ms" },
                      { h: "h-24", rot: "rotate-8", delay: "90ms" },
                      { h: "h-20", rot: "rotate-14", delay: "150ms" },
                    ].map((st, idx) => (
                      <div
                        key={idx}
                        style={{ animationDelay: st.delay }}
                        className={`w-3 ${st.h} rounded-t-full bg-gradient-to-b from-[#F4D58D] via-[#D9A752] to-[#9E6B24] border border-[#7D4F12] shadow-sm origin-bottom ${st.rot} ${
                          isShaking ? "animate-stick-rattle" : ""
                        }`}
                      >
                        <div className="w-full h-3.5 rounded-t-full bg-[#B9382C]/90" />
                      </div>
                    ))}
                  </div>

                  {/* Crimson & Gold Lacquered Tube Body */}
                  <div className="relative z-10 w-28 h-32 rounded-b-2xl rounded-t-lg bg-gradient-to-r from-[#6C1D1B] via-[#982B26] to-[#5D1715] border-2 border-[#C8A25A] shadow-[0_16px_34px_rgba(0,0,0,0.55)] flex flex-col items-center justify-between py-2.5 overflow-hidden">
                    {/* Top gold rim */}
                    <div className="w-full h-1.5 bg-gradient-to-r from-[#9E7835] via-[#F2D184] to-[#9E7835]" />
                    {/* Center medallion */}
                    <div className="w-12 h-12 rounded-full bg-[#151822]/90 border-2 border-[#E5C172] flex items-center justify-center shadow-inner">
                      <span className="font-serif font-bold text-lg text-[#F3D185]">Vận</span>
                    </div>
                    {/* Bottom gold rim */}
                    <div className="w-full h-1.5 bg-gradient-to-r from-[#9E7835] via-[#F2D184] to-[#9E7835]" />
                  </div>
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold group-hover:bg-[#d8b46d] transition-colors shadow-md">
                  <Sparkles className={`w-3.5 h-3.5 ${isShaking ? "animate-spin" : ""}`} />
                  {isShaking
                    ? "Đang lắc ống xăm..."
                    : isDropped
                      ? "Lắc Rớt Quẻ Khác!"
                      : "Bấm Lắc Ống Rớt Quẻ!"}
                </span>
              </button>

              {/* Dropped Golden Fortune Stick Badge (clean HTML — ZERO clipped Vietnamese accents!) */}
              {isDropped && (
                <div
                  key={`stick-${dropKey}`}
                  className="animate-stick-drop inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-[#F4D896] via-[#E5B95C] to-[#D4A045] text-[#2C1806] border-2 border-[#FFF1C7]/70 shadow-lg"
                >
                  <span className="px-2 py-0.5 rounded-full bg-[#8D2420] text-[#FFF4DC] text-[11px] font-mono font-bold tabular-nums">
                    Quẻ #{activeSlip.stickNumber}
                  </span>
                  <span className="text-xs font-bold tracking-wide">
                    ★ {activeSlip.cookieStamp} ★
                  </span>
                </div>
              )}

              {/* Fortune Paper Slip */}
              <div
                key={`slip-${dropKey}`}
                className={`w-full rounded-2xl p-5 sm:p-6 bg-[#FAF3E3] text-[#1F1A14] border-2 border-[#C8A25A] shadow-xl transition-all duration-300 ${
                  isShaking
                    ? "opacity-35 scale-95 blur-[1px]"
                    : isDropped
                      ? "animate-slip-unroll opacity-100"
                      : "opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8E6526] font-semibold pb-2.5 border-b border-[#C8A25A]/30">
                  <span>
                    {isDropped ? `Thẻ Quẻ #${activeSlip.stickNumber} Vừa Rớt` : "Quẻ Gợi Ý Hôm Nay"}
                  </span>
                  <span>Tem bánh: “{activeSlip.cookieStamp}”</span>
                </div>

                <blockquote className="py-4 text-center font-serif italic text-xl sm:text-2xl font-semibold text-[#1B150E] leading-relaxed">
                  {isShaking ? "Đang lắc quẻ lành cho bạn..." : `“${activeSlip.quote}”`}
                </blockquote>

                <div className="pt-2.5 border-t border-[#C8A25A]/30 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5335]">
                  <span>Món hợp vía: {activeSlip.sweetPairing}</span>
                  {activeSlip.luckyHours && (
                    <span className="font-mono tabular-nums">Giờ đẹp: {activeSlip.luckyHours}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                <p className="text-[11px] font-semibold text-[#C8A25A]">Mẹo nhỏ kích vía lành</p>
                <p className="text-xs text-[#E2E7F0] leading-relaxed">{activeSlip.luckyAction}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                <p className="text-[11px] font-semibold text-[#C8A25A]">
                  {baziMini
                    ? `Màu hợp Dụng Thần (${baziMini.usefulGod.dungThan})`
                    : "Bí kíp khai tâm"}
                </p>
                <p className="text-xs text-[#A9B2C2] leading-relaxed">
                  {baziMini
                    ? `Ưu tiên sắc ${baziMini.usefulGod.luckyColors.toLowerCase()} để nhân đôi vía suôn sẻ hôm nay!`
                    : "Cười nhiều, lòng nhẹ, tin điều tốt đang tới — tâm sáng là may mắn tự kéo tới."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isShaking}
                onClick={() =>
                  mode === "weekday"
                    ? handleShakeWeekday(selectedWeekdayIdx, true)
                    : handleShakeRandomGroup(selectedLuckGroup, true)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isShaking ? "animate-spin" : ""}`} />
                Lắc Quẻ Khác
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopyQuote(
                    `${activeSlip.sourceLabel} – ${activeSlip.vibeTitle}: "${activeSlip.quote}" (${activeSlip.cookieStamp})`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                {copiedNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Đã copy
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Copy
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  drawFortuneCardPng({
                    vibeTitle: activeSlip.vibeTitle,
                    sourceLabel: activeSlip.sourceLabel,
                    quote: activeSlip.quote,
                    cookieStamp: activeSlip.cookieStamp,
                    luckyAction: activeSlip.luckyAction,
                    cakeStyle: "cookie",
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#C8A25A]" />
                Tải Thẻ PNG
              </button>

              <button
                type="button"
                onClick={handleSaveTodayFortune}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Đã lưu
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Lưu quẻ
                  </>
                )}
              </button>

              {onAskAi && (
                <button
                  type="button"
                  onClick={() => onAskAi("Hôm nay mình làm gì, mặc màu gì cho may mắn?")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-[#C8A25A]/40 text-xs font-medium text-[#C8A25A] hover:bg-[#C8A25A]/15 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Hỏi AI thêm
                </button>
              )}
            </div>
          </div>

          {/* Right: Selector List */}
          <div className="lg:col-span-5">
            {mode === "weekday" ? (
              <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#C8A25A]">Chọn thứ để lắc quẻ</p>
                  <span className="text-xs text-emerald-300">Hôm nay: {todayFortune.dayLabel}</span>
                </div>

                <div className="space-y-2">
                  {WEEKDAY_FORTUNES.map((item) => {
                    const isToday = item.dayIndex === todayFortune.dayIndex;
                    const isSelected = item.dayIndex === selectedWeekdayIdx;
                    return (
                      <button
                        key={item.dayIndex}
                        type="button"
                        disabled={isShaking}
                        onClick={() => handleShakeWeekday(item.dayIndex, false)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                          isSelected
                            ? "bg-[#192031] border-[#C8A25A]"
                            : "bg-[#0B0E14]/70 border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#F3EFE6]">
                              {item.dayLabel} – {item.vibeTitle}
                            </span>
                            {isToday && (
                              <span className="px-1.5 py-0.5 rounded bg-[#C8A25A]/20 text-[#C8A25A] text-[10px] font-semibold">
                                Hôm nay
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#A9B2C2]">“{item.featuredQuote}”</p>
                        </div>
                        <span className="text-[11px] text-[#C8A25A] shrink-0 mt-0.5">Lắc →</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#C8A25A]">5 nhóm “mở vận”</p>
                  <button
                    type="button"
                    disabled={isShaking}
                    onClick={() => handleShakeRandomGroup("all", false)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Lắc Ngẫu Nhiên
                  </button>
                </div>

                <div className="space-y-2">
                  {LUCK_GROUP_FORTUNES.map((group) => {
                    const isSelected = selectedLuckGroup === group.id;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        disabled={isShaking}
                        onClick={() => handleShakeRandomGroup(group.id, false)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1 ${
                          isSelected
                            ? "bg-[#192031] border-[#C8A25A]"
                            : "bg-[#0B0E14]/70 border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold" style={{ color: group.accentColor }}>
                            {group.label}
                          </span>
                          <span className="text-[11px] text-[#A9B2C2]">Lắc quẻ →</span>
                        </div>
                        <p className="text-xs text-[#F3EFE6]/85">“{group.featuredQuote}”</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* MODE 3: Cookie Stamp Studio */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#F3EFE6]">
                Câu ngắn viết thẳng lên bánh / bánh quy / cookie
              </h3>
              <p className="text-xs text-[#A9B2C2]">
                Chọn nhanh câu có sẵn hoặc tự gõ câu bạn muốn in lên bánh và thẻ kẹp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COOKIE_STAMP_PHRASES.map((item) => {
                const active = stampText === item.text;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStampText(item.text)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-0.5 ${
                      active
                        ? "bg-[#192031] border-[#C8A25A]"
                        : "bg-[#0B0E14] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <p className="text-sm font-serif font-semibold text-[#F3EFE6]">“{item.text}”</p>
                    <p className="text-[11px] text-[#A9B2C2]">{item.tagline}</p>
                  </button>
                );
              })}
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs text-[#A9B2C2]">Hoặc tự nhập chữ khắc:</span>
              <input
                type="text"
                maxLength={28}
                value={stampText}
                onChange={(e) => setStampText(e.target.value)}
                placeholder="VD: Cắn là đỏ"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
              />
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(cakeVisualStyle) as CakeStyle[]).map((styleKey) => (
                <button
                  key={styleKey}
                  type="button"
                  onClick={() => setCakeStyle(styleKey)}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    cakeStyle === styleKey
                      ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                      : "bg-[#0B0E14] text-[#A9B2C2] border-white/15 hover:text-[#F3EFE6]"
                  }`}
                >
                  {cakeVisualStyle[styleKey].label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-7 rounded-2xl bg-gradient-to-b from-[#171C2A] to-[#111520] border border-[#C8A25A]/30 flex flex-col items-center justify-center space-y-6">
            <p className="text-xs uppercase tracking-[0.14em] text-[#C8A25A]">
              Xem Trước: {cakeVisualStyle[cakeStyle].label}
            </p>

            <div className="py-3 flex items-center justify-center">
              <div
                className={`relative flex items-center justify-center border-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-300 ${cakeVisualStyle[cakeStyle].bg} ${cakeVisualStyle[cakeStyle].ring} ${cakeVisualStyle[cakeStyle].shape}`}
              >
                <div className="inset-3 absolute border-2 border-dashed border-black/15 rounded-[inherit] pointer-events-none" />
                <div className="px-5 text-center space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] opacity-65 font-semibold text-current">
                    ★ THIÊN CƠ CÁC ★
                  </p>
                  <p
                    className={`font-serif font-bold text-xl leading-snug ${cakeVisualStyle[cakeStyle].text}`}
                  >
                    {stampText || "Mở vận hôm nay"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  drawFortuneCardPng({
                    vibeTitle: cakeVisualStyle[cakeStyle].label,
                    sourceLabel: "Tem Bánh Mở Vận",
                    quote: stampText || "Mở vận hôm nay",
                    cookieStamp: stampText || "Mở vận hôm nay",
                    luckyAction: "",
                    cakeStyle,
                    isStampOnly: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Tải Ảnh PNG
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopyQuote(
                    COOKIE_STAMP_PHRASES.filter((p) => p.isFeatured)
                      .map((p) => `• "${p.text}"`)
                      .join("\n")
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                {copiedNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Đã Copy 5 Câu!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C8A25A]" />
                    Copy Trọn Bộ 5 Câu
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
