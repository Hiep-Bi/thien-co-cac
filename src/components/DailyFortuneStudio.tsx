import React, { useMemo, useRef, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Bookmark,
  Download,
  RefreshCw,
  Cookie,
  Calendar,
  Shuffle,
  Stamp,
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

interface ActiveFortuneSlip {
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
  ctx.fillText("THIÊN CƠ CÁC · BÓC BÁNH MỞ VẬN", 540, 140);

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
  const [cracking, setCracking] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const [activeSlip, setActiveSlip] = useState<ActiveFortuneSlip>({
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

  const baziMini = useMemo(() => {
    if (!profile.birthDate) return null;
    return calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
    });
  }, [profile.birthDate, profile.birthHour, profile.birthMinute, profile.gender]);

  const triggerCrack = (nextSlip: ActiveFortuneSlip, scrollToAltar = false) => {
    setCracking(true);
    setSavedNotice(false);
    setCopiedNotice(false);
    if (scrollToAltar && window.innerWidth < 1024) {
      altarRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    window.setTimeout(() => {
      setActiveSlip(nextSlip);
      setCracking(false);
      setIsOpened(true);
    }, 340);
  };

  // Guaranteed to pick a DIFFERENT quote when cycling!
  const pickNextDistinct = (pool: string[], current: string): string => {
    if (pool.length <= 1) return pool[0] || current;
    const idx = pool.indexOf(current);
    if (idx >= 0) return pool[(idx + 1) % pool.length];
    return pool[0];
  };

  const handleOpenWeekdayCookie = (dayIdx: number, cycleNext = false) => {
    const item = WEEKDAY_FORTUNES.find((d) => d.dayIndex === dayIdx) || todayFortune;
    setSelectedWeekdayIdx(item.dayIndex);
    const pool = [item.featuredQuote, ...item.bonusQuotes];
    const pickedQuote = cycleNext ? pickNextDistinct(pool, activeSlip.quote) : item.featuredQuote;
    triggerCrack(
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

  const handleOpenRandomLuckCookie = (groupId: LuckGroupId | "all", cycleNext = false) => {
    setSelectedLuckGroup(groupId);
    let chosenGroup = LUCK_GROUP_FORTUNES[0];

    if (groupId === "all") {
      // Pick a different group than the current one so every click visibly changes!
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

    triggerCrack(
      {
        sourceLabel: "Bốc Thăm Mở Vận",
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
      kindLabel: "Bóc Bánh Mở Vận",
      title: `${activeSlip.sourceLabel} — ${activeSlip.vibeTitle}`,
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

  return (
    <section className="space-y-6">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6]">
            Bóc Bánh Mở Vận Hôm Nay
          </h1>
          <p className="text-sm text-[#A9B2C2]">
            Chạm vào chiếc bánh để mở lời chúc vui — cười nhiều một chút, tâm sáng lên là may mắn tự kéo tới!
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
          {/* Cookie Altar FIRST so it is immediately visible on mobile & desktop */}
          <div
            ref={altarRef}
            className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#171C2A] to-[#111520] border border-[#C8A25A]/30 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.14em] text-[#C8A25A] font-semibold">
                {activeSlip.sourceLabel} · {activeSlip.vibeTitle}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                Độ Khai Tâm: 100%
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-2 space-y-4">
              <button
                type="button"
                onClick={() =>
                  mode === "weekday"
                    ? handleOpenWeekdayCookie(selectedWeekdayIdx, isOpened)
                    : handleOpenRandomLuckCookie(selectedLuckGroup, isOpened)
                }
                aria-label="Nhấn để bóc bánh may mắn"
                className={`group relative focus:outline-none cursor-pointer transition-transform duration-300 ${
                  cracking ? "scale-95 rotate-6" : "hover:scale-105"
                }`}
              >
                <svg
                  viewBox="0 0 320 190"
                  className="w-56 sm:w-64 h-auto drop-shadow-[0_14px_28px_rgba(200,162,90,0.22)]"
                >
                  <defs>
                    <linearGradient id="cookieGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F5CF7E" />
                      <stop offset="55%" stopColor="#D99B43" />
                      <stop offset="100%" stopColor="#A9691E" />
                    </linearGradient>
                  </defs>

                  <circle cx="52" cy="40" r="3" fill="#F5CF7E" opacity="0.8" />
                  <circle cx="272" cy="34" r="2.5" fill="#F5CF7E" opacity="0.7" />
                  <circle cx="282" cy="144" r="3.5" fill="#C8A25A" opacity="0.6" />

                  {isOpened ? (
                    <>
                      <rect
                        x="92"
                        y="60"
                        width="136"
                        height="44"
                        rx="6"
                        fill="#FAF2E1"
                        stroke="#C8A25A"
                        strokeWidth="2"
                      />
                      <text
                        x="160"
                        y="87"
                        textAnchor="middle"
                        fill="#5A2E0C"
                        fontSize="12"
                        fontWeight="700"
                        fontFamily="Georgia, serif"
                      >
                        {activeSlip.cookieStamp}
                      </text>
                      <path
                        d="M 38 114 C 36 58, 92 38, 132 74 C 118 110, 114 144, 80 152 C 54 156, 40 138, 38 114 Z"
                        fill="url(#cookieGold)"
                        stroke="#8B5116"
                        strokeWidth="3"
                      />
                      <path
                        d="M 282 114 C 284 58, 228 38, 188 74 C 202 110, 206 144, 240 152 C 266 156, 280 138, 282 114 Z"
                        fill="url(#cookieGold)"
                        stroke="#8B5116"
                        strokeWidth="3"
                      />
                    </>
                  ) : (
                    <>
                      <path
                        d="M 60 120 C 54 54, 128 20, 160 50 C 192 20, 266 54, 260 120 C 254 160, 208 168, 184 130 C 170 108, 150 108, 136 130 C 112 168, 66 160, 60 120 Z"
                        fill="url(#cookieGold)"
                        stroke="#8B5116"
                        strokeWidth="3.5"
                      />
                      <path
                        d="M 160 50 C 154 84, 154 102, 160 118"
                        stroke="#734010"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <polygon
                        points="232,122 274,112 278,130 236,138"
                        fill="#FAF2E1"
                        stroke="#C8A25A"
                        strokeWidth="1.5"
                      />
                    </>
                  )}
                </svg>

                <span className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold group-hover:bg-[#d8b46d] transition-colors">
                  <Sparkles className="w-3.5 h-3.5" />
                  {cracking
                    ? "Đang bóc bánh..."
                    : isOpened
                      ? "Bóc Chiếc Khác!"
                      : "Chạm Để Bóc Bánh Mở Vận!"}
                </span>
              </button>

              {/* Paper Fortune Slip */}
              <div
                className={`w-full rounded-2xl p-5 sm:p-6 bg-[#FAF3E3] text-[#1F1A14] border-2 border-[#C8A25A] shadow-xl transition-all duration-300 ${
                  cracking ? "opacity-40 scale-95" : "opacity-100 scale-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8E6526] font-semibold pb-2.5 border-b border-[#C8A25A]/30">
                  <span>Phiếu Quẻ Bánh May Mắn</span>
                  <span>Tem: “{activeSlip.cookieStamp}”</span>
                </div>

                <blockquote className="py-4 text-center font-serif italic text-xl sm:text-2xl font-semibold text-[#1B150E] leading-relaxed">
                  “{activeSlip.quote}”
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
                onClick={() =>
                  mode === "weekday"
                    ? handleOpenWeekdayCookie(selectedWeekdayIdx, true)
                    : handleOpenRandomLuckCookie(selectedLuckGroup, true)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Đổi Câu Khác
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
                  Hỏi AI thêm về hôm nay
                </button>
              )}
            </div>
          </div>

          {/* Right: Selector List */}
          <div className="lg:col-span-5">
            {mode === "weekday" ? (
              <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#C8A25A]">Lịch mở vận 7 ngày</p>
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
                        onClick={() => handleOpenWeekdayCookie(item.dayIndex, false)}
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
                        <Cookie className="w-4 h-4 text-[#C8A25A] shrink-0 mt-0.5" />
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
                    onClick={() => handleOpenRandomLuckCookie("all", false)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Bốc Ngẫu Nhiên
                  </button>
                </div>

                <div className="space-y-2">
                  {LUCK_GROUP_FORTUNES.map((group) => {
                    const isSelected = selectedLuckGroup === group.id;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => handleOpenRandomLuckCookie(group.id, false)}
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
                          <span className="text-[11px] text-[#A9B2C2]">Bóc quẻ →</span>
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
