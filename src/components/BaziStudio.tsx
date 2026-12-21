import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Sparkles,
  Clock,
  Compass,
  Info,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "../types/divination";
import {
  BaziPillar,
  calculateBaziChart,
  HOUR_BRANCH_OPTIONS,
} from "../utils/bazi";
import { ElementName } from "../utils/fiveElements";
import { generateHuggingFaceCommentary, isLocalLlmReady } from "../ai/hfLocalLlm";
import FiveElementsDiagram from "./FiveElementsDiagram";

const ELEMENT_BADGE_STYLES: Record<ElementName, string> = {
  Kim: "bg-slate-200/15 text-slate-200 border-slate-300/30",
  Mộc: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  Thủy: "bg-sky-500/15 text-sky-300 border-sky-400/30",
  Hỏa: "bg-rose-500/15 text-rose-300 border-rose-400/30",
  Thổ: "bg-amber-500/15 text-amber-300 border-amber-400/30",
};

const ELEMENT_BAR_STYLES: Record<ElementName, string> = {
  Kim: "bg-slate-300",
  Mộc: "bg-emerald-400",
  Thủy: "bg-sky-400",
  Hỏa: "bg-rose-400",
  Thổ: "bg-amber-400",
};

interface BaziStudioProps {
  profile: UserBirthProfile;
  onUpdateProfile: (patch: Partial<UserBirthProfile>) => void;
  onSaveReading: (reading: SavedReading) => void;
  onNavigateStudio: (tab: StudioTab) => void;
}

function PillarCard({
  pillar,
  isDayMaster,
  emptyLabel,
}: {
  pillar: BaziPillar | null;
  isDayMaster?: boolean;
  emptyLabel?: string;
}) {
  if (!pillar) {
    return (
      <div className="p-5 rounded-xl bg-[#131722]/70 border border-dashed border-white/15 flex flex-col justify-between min-h-[250px]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A9B2C2]">Trụ Giờ</p>
          <p className="text-xs text-[#A9B2C2]/70 mt-0.5">Con Cái &amp; Hậu Vận · 56+ tuổi</p>
        </div>
        <div className="py-6 text-center space-y-2">
          <Clock className="w-6 h-6 text-[#C8A25A]/70 mx-auto" />
          <p className="text-xs text-[#A9B2C2] leading-relaxed">
            {emptyLabel || "Chọn giờ sinh ở trên để mở khóa Trụ Giờ & Hậu Vận chuẩn xác."}
          </p>
        </div>
        <p className="text-[11px] text-[#C8A25A]/80 text-center">Thiếu 2/8 chữ Bát Tự</p>
      </div>
    );
  }

  return (
    <div
      className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${
        isDayMaster
          ? "bg-[#181D2B] border-[#C8A25A]/60 shadow-[0_0_24px_rgba(200,162,90,0.08)]"
          : "bg-[#131722] border-white/10"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A25A]">{pillar.label}</p>
          <p className="text-xs text-[#A9B2C2] mt-0.5">{pillar.subLabel}</p>
        </div>
        <span className="text-[11px] font-mono text-[#A9B2C2] tabular-nums">{pillar.ageSpan}</span>
      </div>

      {/* Thiên Can & Địa Chi */}
      <div className="space-y-2.5 py-2 border-y border-white/10">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#A9B2C2]">Thiên Can</p>
            <p className="text-2xl font-serif font-semibold text-[#F3EFE6]">{pillar.stem.name}</p>
          </div>
          <div className="text-right space-y-1">
            <span
              className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium border ${
                ELEMENT_BADGE_STYLES[pillar.stem.element]
              }`}
            >
              {pillar.stem.yinYang} {pillar.stem.element}
            </span>
            <p className="text-[11px] text-[#C8A25A] font-medium">
              {isDayMaster ? "★ Nhật Chủ" : pillar.stemTenGod}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#A9B2C2]">Địa Chi</p>
            <p className="text-2xl font-serif font-semibold text-[#F3EFE6]">{pillar.branch.name}</p>
          </div>
          <div className="text-right space-y-1">
            <span
              className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium border ${
                ELEMENT_BADGE_STYLES[pillar.branch.element]
              }`}
            >
              {pillar.branch.element} · {pillar.branch.zodiacAnimal}
            </span>
            <p className="text-[11px] text-[#A9B2C2]">{pillar.napAm}</p>
          </div>
        </div>
      </div>

      {/* Tàng Can */}
      <div className="space-y-1">
        <p className="text-[10px] uppercase tracking-wider text-[#A9B2C2]">Tàng Can trong Chi</p>
        <div className="flex flex-wrap gap-1.5">
          {pillar.hiddenStemsDetail.map((hs, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-[#F3EFE6]/85 border border-white/10"
            >
              {hs.stem.name} ({hs.stem.element}) · {hs.tenGod}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BaziStudio({
  profile,
  onUpdateProfile,
  onSaveReading,
  onNavigateStudio,
}: BaziStudioProps) {
  const [activeStage, setActiveStage] = useState<"tienVan" | "trungVan" | "hauVan">("tienVan");
  const [aiNote, setAiNote] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const chart = useMemo(() => {
    return calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
    });
  }, [profile.birthDate, profile.birthHour, profile.birthMinute, profile.gender]);

  const handleGenerateAiInsight = async () => {
    if (!chart) return;
    setAiLoading(true);
    setAiNote(null);
    try {
      const hfText = await generateHuggingFaceCommentary({
        topic: `Lá số Bát Tự Tứ Trụ cho ${profile.fullName || "bạn"}`,
        contextSummary: `${chart.aiSummaryNote}. Tiền vận: ${chart.lifeStages.tienVan.ratingLabel}; Trung vận: ${chart.lifeStages.trungVan.ratingLabel}; Hậu vận: ${chart.lifeStages.hauVan.ratingLabel}.`,
        userQuestion: "Hãy đúc kết điểm mạnh lớn nhất và lời khuyên giữ vận cho Tiền – Trung – Hậu vận.",
      });
      if (hfText) {
        setAiNote(hfText);
      } else {
        setAiNote(
          `Với Nhật Chủ ${chart.dayMaster.stem.name} ${chart.dayMaster.stem.element} (${chart.dayMaster.strengthStatus}) trên nền Bản Mệnh ${chart.napAmYear.name}, chìa khóa mở vận của ${
            profile.fullName.trim() || "bạn"
          } nằm ở Dụng Thần ${chart.usefulGod.dungThan} và Hỷ Thần ${
            chart.usefulGod.hyThan
          }. Tiền vận tập trung xây nền vững, Trung vận bứt tốc đúng ngành hợp hành ${
            chart.usefulGod.dungThan
          }, còn Hậu vận giữ tâm an hòa và truyền trao giá trị sẽ tự khắc tụ phúc lâu bền.`
        );
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleSave = () => {
    if (!chart) return;
    const nameLabel = profile.fullName.trim() || "Lá Số Bát Tự";
    onSaveReading({
      id: `bazi-${Date.now()}`,
      kind: "bazi",
      kindLabel: "Bát Tự Tứ Trụ",
      title: `${nameLabel} — Nhật Chủ ${chart.dayMaster.stem.name} ${chart.dayMaster.stem.element}`,
      subtitle: `${chart.napAmYear.name} · ${chart.dayMaster.strengthStatus} · Dụng Thần ${chart.usefulGod.dungThan}`,
      summary: chart.aiSummaryNote,
      createdAt: new Date().toLocaleString("vi-VN"),
      details: [
        `Tứ Trụ: Năm ${chart.pillars.year.canChi} · Tháng ${chart.pillars.month.canChi} · Ngày ${chart.pillars.day.canChi}${
          chart.pillars.hour ? ` · Giờ ${chart.pillars.hour.canChi}` : " (chưa có giờ sinh)"
        }`,
        `Dụng Thần & Hỷ Thần: ${chart.usefulGod.reason}`,
        `Tiền Vận (1–30 tuổi): ${chart.lifeStages.tienVan.overview}`,
        `Trung Vận (31–55 tuổi): ${chart.lifeStages.trungVan.overview}`,
        `Hậu Vận (56+ tuổi): ${chart.lifeStages.hauVan.overview}`,
      ],
    });
    setSavedNotice(true);
  };

  const currentStage = chart ? chart.lifeStages[activeStage] : null;

  return (
    <section className="space-y-10">
      {/* Studio Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C8A25A]">
            01 · Lập Lá Số Bát Tự (Tứ Trụ) · Ngũ Hành · Tiền – Trung – Hậu Vận
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#F3EFE6]">
            Giải Mã Mệnh, Can Chi, Nhật Chủ &amp; Ba Chặng Cuộc Đời
          </h2>
          <p className="text-sm text-[#A9B2C2] leading-relaxed">
            Nhập ngày tháng năm sinh và giờ sinh để tự động tính đủ <strong className="text-[#F3EFE6]">Tứ Trụ (Năm – Tháng – Ngày – Giờ)</strong> theo tiết khí, phân biệt rõ <strong className="text-[#F3EFE6]">Mệnh Nạp Âm</strong> và <strong className="text-[#F3EFE6]">Nhật Chủ</strong>, chấm điểm Kim–Mộc–Thủy–Hỏa–Thổ, tìm <strong className="text-[#F3EFE6]">Dụng Thần</strong> và luận <strong className="text-[#F3EFE6]">Tiền Vận · Trung Vận · Hậu Vận</strong>.
          </p>
        </div>

        {chart && (
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4 text-[#C8A25A]" />
                Đã Lưu Lá Số
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4 text-[#C8A25A]" />
                Lưu Lá Số Vào Hồ Sơ
              </>
            )}
          </button>
        )}
      </div>

      {/* Smart Birth Input Panel (auto-synced across all studios) */}
      <div className="p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C8A25A] inline-flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            Hồ Sơ Ngày Giờ Sinh (Tự Động Đồng Bộ Sang Thần Số Học, Hoàng Đạo, Chỉ Tay &amp; Bóc Bánh)
          </p>
          {chart && (
            <span className="text-xs text-[#A9B2C2] font-mono tabular-nums">
              {chart.inputSummary.solarTermNote}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          <label className="lg:col-span-3 space-y-1.5">
            <span className="text-xs text-[#A9B2C2]">Họ và tên</span>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => {
                onUpdateProfile({ fullName: e.target.value });
                setSavedNotice(false);
              }}
              placeholder="VD: Nguyễn Minh Anh"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
            />
          </label>

          <label className="lg:col-span-3 space-y-1.5">
            <span className="text-xs text-[#A9B2C2]">Ngày sinh (Dương lịch)</span>
            <input
              type="date"
              value={profile.birthDate}
              onChange={(e) => {
                onUpdateProfile({ birthDate: e.target.value });
                setSavedNotice(false);
                setAiNote(null);
              }}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
            />
          </label>

          <label className="lg:col-span-3 space-y-1.5">
            <span className="text-xs text-[#A9B2C2]">Giờ sinh (12 Canh Giờ)</span>
            <select
              value={profile.birthHour}
              onChange={(e) => {
                onUpdateProfile({ birthHour: e.target.value });
                setSavedNotice(false);
                setAiNote(null);
              }}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
            >
              <option value="unknown">Chưa rõ giờ sinh (chỉ tính 3 trụ)</option>
              {HOUR_BRANCH_OPTIONS.map((opt) => (
                <option key={opt.branchIndex} value={opt.hourValue}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="lg:col-span-1 space-y-1.5">
            <span className="text-xs text-[#A9B2C2]">Phút</span>
            <input
              type="number"
              min={0}
              max={59}
              disabled={profile.birthHour === "unknown"}
              value={profile.birthMinute}
              onChange={(e) =>
                onUpdateProfile({
                  birthMinute: String(Math.max(0, Math.min(59, Number(e.target.value) || 0))).padStart(
                    2,
                    "0"
                  ),
                })
              }
              className="w-full px-3 py-2.5 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] disabled:opacity-40 focus:outline-none focus:border-[#C8A25A] tabular-nums"
            />
          </label>

          <div className="lg:col-span-2 space-y-1.5">
            <span className="text-xs text-[#A9B2C2] block">Giới tính (tính Đại Vận)</span>
            <div className="grid grid-cols-2 gap-2">
              {(["Nữ", "Nam"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    onUpdateProfile({ gender: g });
                    setSavedNotice(false);
                  }}
                  className={`py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    profile.gender === g
                      ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                      : "bg-[#0B0E14] text-[#A9B2C2] border-white/15 hover:text-[#F3EFE6]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Helpful explanation of Nạp Âm vs Nhật Chủ vs Giờ Sinh */}
        {chart && (
          <div className="p-4 rounded-xl bg-[#0B0E14]/90 border border-[#C8A25A]/25 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#C8A25A] shrink-0 mt-0.5" />
            <p className="text-xs text-[#A9B2C2] leading-relaxed">
              <strong className="text-[#F3EFE6]">Tại sao cần đủ Ngày &amp; Giờ sinh để biết đúng mệnh Kim–Mộc–Thủy–Hỏa–Thổ?</strong>{" "}
              {chart.dayMaster.whyHourMatters}
            </p>
          </div>
        )}
      </div>

      {chart && (
        <>
          {/* Headline Summary Strip: 4 Core Identity Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#131722] border border-white/10 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#A9B2C2]">
                Bản Mệnh Nạp Âm (Năm Sinh)
              </p>
              <p className="text-xl font-serif font-semibold text-[#F3EFE6]">
                {chart.napAmYear.name}
              </p>
              <p className="text-xs text-[#C8A25A]">
                Hành {chart.napAmYear.element} · Năm {chart.pillars.year.canChi}
              </p>
              <p className="text-xs text-[#A9B2C2] leading-relaxed pt-1">
                {chart.napAmYear.explanation}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#181D2B] border border-[#C8A25A]/45 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#C8A25A]">
                Nhật Chủ (Mệnh Thân Bát Tự)
              </p>
              <p className="text-xl font-serif font-semibold text-[#F3EFE6]">
                {chart.dayMaster.stem.name} {chart.dayMaster.stem.element}{" "}
                <span className="text-sm font-sans font-normal text-[#A9B2C2]">
                  ({chart.dayMaster.stem.yinYang})
                </span>
              </p>
              <p className="text-xs text-[#C8A25A]">
                {chart.dayMaster.strengthStatus} · {chart.dayMaster.seasonSupport} ({chart.dayMaster.supportRatio}%)
              </p>
              <p className="text-xs text-[#A9B2C2] leading-relaxed pt-1">
                Tượng trưng: {chart.dayMaster.stem.symbol}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131722] border border-white/10 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#A9B2C2]">
                Dụng Thần &amp; Hỷ Thần (Hành Cần Bổ)
              </p>
              <p className="text-xl font-serif font-semibold text-[#F3EFE6]">
                Dụng {chart.usefulGod.dungThan} · Hỷ {chart.usefulGod.hyThan}
              </p>
              <p className="text-xs text-[#C8A25A]">
                Tiết chế hành: {chart.usefulGod.kyThan}
              </p>
              <p className="text-xs text-[#A9B2C2] leading-relaxed pt-1">
                {chart.missingElements.length > 0
                  ? `Bát Tự đang thiếu: ${chart.missingElements.join(", ")}.`
                  : "Ngũ Hành có mặt đủ cả 5 hành."}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#131722] border border-white/10 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#A9B2C2]">
                Cung Phi &amp; Chiều Đại Vận
              </p>
              <p className="text-xl font-serif font-semibold text-[#F3EFE6]">
                {chart.kuaInfo.trigram}
              </p>
              <p className="text-xs text-[#C8A25A]">
                {chart.kuaInfo.group} · Đại Vận {chart.daYunDirection}
              </p>
              <p className="text-xs text-[#A9B2C2] leading-relaxed pt-1">
                Hướng vượng Dụng Thần: {chart.usefulGod.luckyDirections}
              </p>
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-serif font-semibold text-[#F3EFE6]">
                Bản Đồ Tứ Trụ (Bát Tự 8 Chữ)
              </h3>
              <p className="text-xs text-[#A9B2C2] font-mono tabular-nums">
                {chart.inputSummary.solarDate} · {chart.inputSummary.timeLabel} · {chart.inputSummary.gender}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <PillarCard pillar={chart.pillars.year} />
              <PillarCard pillar={chart.pillars.month} />
              <PillarCard pillar={chart.pillars.day} isDayMaster />
              <PillarCard pillar={chart.pillars.hour} />
            </div>
          </div>

          {/* Five Elements Balance + Useful God + Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-6">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8A25A]">
                  Phân Tích Tỷ Lệ Ngũ Hành Tứ Trụ (Có Tính Lệnh Tháng &amp; Tàng Can)
                </p>
                <h3 className="text-2xl font-serif font-semibold text-[#F3EFE6]">
                  {chart.dayMaster.stem.natureTitle}
                </h3>
                <p className="text-sm text-[#A9B2C2] leading-relaxed">
                  {chart.dayMaster.corePersonality}
                </p>
              </div>

              <div className="space-y-3">
                {(["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as ElementName[]).map((el) => {
                  const info = chart.elementDistribution[el];
                  const isDung = el === chart.usefulGod.dungThan;
                  const isDm = el === chart.dayMaster.stem.element;
                  return (
                    <div key={el} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#F3EFE6] w-10">{el}</span>
                          {isDm && (
                            <span className="px-1.5 py-0.5 rounded bg-[#C8A25A]/20 text-[#C8A25A] text-[10px]">
                              Nhật Chủ
                            </span>
                          )}
                          {isDung && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                              Dụng Thần
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[#A9B2C2] tabular-nums">
                          {info.percent}% · {info.status}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${ELEMENT_BAR_STYLES[el]}`}
                          style={{ width: `${Math.max(4, Math.min(100, info.percent))}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3 text-sm text-[#A9B2C2] leading-relaxed">
                <p>
                  <strong className="text-[#F3EFE6]">Luận Dụng Thần:</strong> {chart.usefulGod.reason}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#C8A25A]">
                      Màu Sắc &amp; Phương Hướng Trợ Vận
                    </p>
                    <p className="text-xs text-[#F3EFE6]">{chart.usefulGod.luckyColors}</p>
                    <p className="text-xs text-[#A9B2C2]">Hướng: {chart.usefulGod.luckyDirections}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#C8A25A]">
                      Ngành Nghề Hợp Dụng Thần ({chart.usefulGod.dungThan})
                    </p>
                    <ul className="text-xs text-[#F3EFE6]/90 space-y-0.5 list-disc list-inside">
                      {chart.usefulGod.careerSuggestions.map((job, idx) => (
                        <li key={idx}>{job}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Five Elements Interactive Pentagon + AI Commentary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8A25A] text-center">
                  Đồ Hình Sinh Khắc Theo Nhật Chủ ({chart.dayMaster.stem.element})
                </p>
                <FiveElementsDiagram
                  dominantElement={chart.dayMaster.stem.element}
                  supportingElement={chart.usefulGod.dungThan}
                  restrainingElement={chart.usefulGod.kyThan}
                />
                <p className="text-xs text-[#A9B2C2] text-center leading-relaxed">
                  {chart.usefulGod.dailyHabit}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#181D2B] border border-[#C8A25A]/30 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#C8A25A] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Tổng Luận Nhanh Bằng AI
                  </p>
                  <span className="text-[11px] text-[#A9B2C2]">
                    {isLocalLlmReady() ? "Qwen 2.5 Sẵn Sàng" : "Hệ Tri Thức Cục Bộ"}
                  </span>
                </div>
                {aiNote ? (
                  <p className="text-sm text-[#F3EFE6]/90 leading-relaxed">{aiNote}</p>
                ) : (
                  <p className="text-xs text-[#A9B2C2] leading-relaxed">
                    Nhấn nút bên dưới để AI đúc kết cốt lõi lá số Bát Tự và lời khuyên hành động cho cả 3 chặng Tiền – Trung – Hậu vận.
                  </p>
                )}
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleGenerateAiInsight}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {aiLoading ? "Đang luận giải lá số..." : aiNote ? "Luận Lại Lời Khuyên AI" : "Đúc Kết Lá Số Bát Tự"}
                </button>
              </div>
            </div>
          </div>

          {/* Tiền Vận - Trung Vận - Hậu Vận Section */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A25A]">
                  Tam Vận Cuộc Đời
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6]">
                  Luận Giải Tiền Vận · Trung Vận · Hậu Vận
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {(["tienVan", "trungVan", "hauVan"] as const).map((key) => {
                  const st = chart.lifeStages[key];
                  const active = activeStage === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveStage(key)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                          : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
                      }`}
                    >
                      {st.label} ({st.ageRange})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(["tienVan", "trungVan", "hauVan"] as const).map((key) => {
                const st = chart.lifeStages[key];
                const isSelected = activeStage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveStage(key)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? "bg-[#181D2B] border-[#C8A25A]"
                        : "bg-[#131722] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#C8A25A] tabular-nums">
                        {st.ageRange}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#C8A25A]/15 text-[#C8A25A] text-[11px] font-medium">
                        {st.ratingLabel}
                      </span>
                    </div>
                    <h4 className="text-xl font-serif font-semibold text-[#F3EFE6]">{st.label}</h4>
                    <p className="text-xs text-[#A9B2C2]">{st.governingPillars}</p>
                  </button>
                );
              })}
            </div>

            {/* Selected Stage Deep-Dive */}
            {currentStage && (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#131722] border border-white/10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs text-[#C8A25A] uppercase tracking-[0.15em]">
                      {currentStage.label} · {currentStage.ageRange} · {currentStage.governingPillars}
                    </p>
                    <h4 className="text-xl sm:text-2xl font-serif font-semibold text-[#F3EFE6] mt-1">
                      {currentStage.headline}
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#C8A25A]/15 border border-[#C8A25A]/40 text-xs font-semibold text-[#C8A25A]">
                    {currentStage.ratingLabel}
                  </span>
                </div>

                <p className="text-sm text-[#F3EFE6]/90 leading-[1.8]">{currentStage.overview}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1.5">
                    <p className="text-xs font-semibold text-[#C8A25A]">Sự Nghiệp &amp; Tài Lộc</p>
                    <p className="text-xs text-[#A9B2C2] leading-relaxed">
                      {currentStage.careerAndWealth}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1.5">
                    <p className="text-xs font-semibold text-[#C8A25A]">
                      Tình Duyên, Gia Đạo &amp; Sức Khỏe
                    </p>
                    <p className="text-xs text-[#A9B2C2] leading-relaxed">
                      {currentStage.relationshipsAndHealth}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#181D2B] border border-[#C8A25A]/30">
                  <p className="text-xs font-semibold text-[#C8A25A] mb-1">
                    Chìa Khóa Hành Động Giai Đoạn {currentStage.label}
                  </p>
                  <p className="text-sm text-[#F3EFE6] leading-relaxed">{currentStage.keyAdvice}</p>
                </div>
              </div>
            )}
          </div>

          {/* Đại Vận 10-Year Roadmap */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A25A]">
                  Lộ Trình Đại Vận 10 Năm ({chart.daYunDirection})
                </p>
                <h3 className="text-2xl font-serif font-semibold text-[#F3EFE6]">
                  Nhịp Biến Chuyển Từng Thập Kỷ
                </h3>
              </div>
              <p className="text-xs text-[#A9B2C2]">
                Dấu hiệu <span className="text-emerald-300 font-medium">Cát Vận</span> là chu kỳ chạm Dụng–Hỷ Thần ({chart.usefulGod.dungThan}/{chart.usefulGod.hyThan})
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {chart.daYunCycles.map((cycle) => {
                const badgeClass =
                  cycle.favorability === "Cát Vận"
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                    : cycle.favorability === "Rèn Lực"
                      ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
                      : "bg-white/5 text-[#A9B2C2] border-white/15";
                return (
                  <div
                    key={cycle.index}
                    className="p-4 rounded-xl bg-[#131722] border border-white/10 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono text-[#C8A25A] tabular-nums">
                        {cycle.startAge}–{cycle.endAge} tuổi
                      </p>
                      <p className="text-[10px] font-mono text-[#A9B2C2] tabular-nums">
                        {cycle.startYear}–{cycle.endYear}
                      </p>
                      <p className="text-lg font-serif font-semibold text-[#F3EFE6] pt-1">
                        {cycle.canChi}
                      </p>
                      <p className="text-[11px] text-[#A9B2C2]">
                        {cycle.stemElement} / {cycle.branchElement} · {cycle.tenGod}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium border ${badgeClass}`}
                      >
                        {cycle.favorability}
                      </span>
                      <p className="text-[11px] text-[#A9B2C2] leading-relaxed">{cycle.theme}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Smart Cross-Discipline Links */}
          <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#C8A25A] inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Hồ sơ ngày sinh đã đồng bộ sẵn sang các phòng khác
              </p>
              <p className="text-xs text-[#A9B2C2]">
                Tiếp tục đối chiếu cùng bộ dữ liệu ngày sinh mà không cần nhập lại:
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigateStudio("fortune")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
              >
                Bóc Bánh Mở Vận Hôm Nay
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateStudio("numerology")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                Xem Thần Số Học
              </button>
              <button
                type="button"
                onClick={() => onNavigateStudio("zodiac")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                Xem Cung Hoàng Đạo
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
