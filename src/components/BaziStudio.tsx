import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Sparkles,
  Clock,
  Info,
  ArrowLeft,
  ArrowRight,
  User,
  Cookie,
} from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "../types/divination";
import { BaziPillar, calculateBaziChart } from "../utils/bazi";
import { ElementName } from "../utils/fiveElements";
import FiveElementsDiagram from "./FiveElementsDiagram";
import Tilt3DCard from "./Tilt3DCard";

const STEPS = [
  { id: 0, short: "1. Tứ Trụ", title: "Bản Mệnh & 4 Trụ Của Bạn" },
  { id: 1, short: "2. Ngũ Hành", title: "Cân Bằng Ngũ Hành & Nghề Hợp" },
  { id: 2, short: "3. Tam Vận", title: "Tiền Vận · Trung Vận · Hậu Vận" },
  { id: 3, short: "4. Đại Vận", title: "Lộ Trình Đại Vận 10 Năm" },
] as const;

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

const PATTERN_TONE_STYLES: Record<"gold" | "emerald" | "sky" | "rose", string> = {
  gold: "bg-[#C8A25A]/15 text-[#E8C988] border-[#C8A25A]/35",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  sky: "bg-sky-500/15 text-sky-300 border-sky-400/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-400/30",
};

interface BaziStudioProps {
  profile: UserBirthProfile;
  onOpenProfileModal: () => void;
  onSaveReading: (reading: SavedReading) => void;
  onNavigateStudio: (tab: StudioTab) => void;
  onAskAi?: (prompt?: string) => void;
}

export default function BaziStudio({
  profile,
  onOpenProfileModal,
  onSaveReading,
  onNavigateStudio,
  onAskAi,
}: BaziStudioProps) {
  const [step, setStep] = useState<number>(0);
  const [selectedPillarKey, setSelectedPillarKey] = useState<"year" | "month" | "day" | "hour">(
    "day"
  );
  const [activeStage, setActiveStage] = useState<"tienVan" | "trungVan" | "hauVan">("tienVan");
  const [savedNotice, setSavedNotice] = useState(false);

  const chart = useMemo(() => {
    return calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
      fullName: profile.fullName,
    });
  }, [profile.birthDate, profile.birthHour, profile.birthMinute, profile.gender, profile.fullName]);

  const currentAge = useMemo(() => {
    const birthYear = Number(profile.birthDate.split("-")[0]);
    return Number.isInteger(birthYear) && birthYear > 1900 ? 2026 - birthYear : null;
  }, [profile.birthDate]);

  const goStep = (next: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, next)));
    window.scrollTo({ top: 0, behavior: "smooth" });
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
        `Dụng Thần: ${chart.usefulGod.reason}`,
        `Tiền Vận: ${chart.lifeStages.tienVan.overview}`,
        `Trung Vận: ${chart.lifeStages.trungVan.overview}`,
        `Hậu Vận: ${chart.lifeStages.hauVan.overview}`,
      ],
    });
    setSavedNotice(true);
  };

  const selectedPillar: BaziPillar | null = chart ? chart.pillars[selectedPillarKey] : null;
  const currentStage = chart ? chart.lifeStages[activeStage] : null;

  return (
    <section className="space-y-7">
      {/* Subject Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A9B2C2]">
            <span className="text-[#C8A25A] font-semibold">Lá Số Bát Tự</span>
            <span>·</span>
            <span className="font-mono tabular-nums">
              {chart
                ? `${profile.fullName} · ${chart.inputSummary.solarDate} · ${chart.inputSummary.timeLabel} · ${profile.gender}`
                : profile.fullName}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6]">
            {STEPS[step].title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#151A26] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-[#C8A25A]" />
            {chart ? "Đổi người xem" : "Nhập ngày sinh"}
          </button>

          {chart && (
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#151A26] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
            >
              {savedNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Đã lưu
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Lưu
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Guided 4-Step Progress Bar */}
      {chart && (
        <nav aria-label="Tiến trình xem Bát Tự" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STEPS.map((s) => {
            const isCurrent = step === s.id;
            const isPassed = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goStep(s.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-[#C8A25A] text-[#0B0E14] border-[#C8A25A]"
                    : isPassed
                      ? "bg-[#182032] text-[#F3EFE6] border-[#C8A25A]/35 hover:border-[#C8A25A]"
                      : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
                }`}
              >
                {s.short}
              </button>
            );
          })}
        </nav>
      )}

      {!chart && (
        <div className="p-8 sm:p-10 rounded-3xl bg-[#131722] border border-white/10 text-center space-y-4">
          <h2 className="text-xl font-serif font-semibold text-[#F3EFE6]">
            Chưa có ngày giờ sinh để lập lá số
          </h2>
          <p className="text-sm text-[#A9B2C2] max-w-md mx-auto leading-relaxed">
            Nhập ngày tháng năm và giờ sinh (Dương lịch) để hệ thống tính chuẩn Tứ Trụ, Nhật Chủ, Ngũ Hành, nghề hợp và Tiền – Trung – Hậu vận của riêng bạn.
          </p>
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8A25A] text-[#0B0E14] text-sm font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
            Nhập ngày giờ sinh ngay
          </button>
        </div>
      )}

      {chart && (
        <>
          {/* STEP 1: TỨ TRỤ & BẢN MỆNH */}
          {step === 0 && (
            <div className="space-y-6">
              {/* Plain-Vietnamese Summary */}
              <div className="p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <p className="text-xs text-[#A9B2C2]">Mệnh năm sinh (Nạp Âm)</p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-1">
                      {chart.napAmYear.name}
                    </p>
                    <p className="text-xs text-[#C8A25A] mt-0.5">
                      Hành {chart.napAmYear.element} · Năm {chart.pillars.year.canChi}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#C8A25A]">Nhật Chủ (Mệnh thật Bát Tự)</p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-1">
                      {chart.dayMaster.stem.name} {chart.dayMaster.stem.element}
                    </p>
                    <p className="text-xs text-[#A9B2C2] mt-0.5">
                      {chart.dayMaster.stem.yinYang} · {chart.dayMaster.strengthStatus}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-emerald-300">Hành nên bổ sung (Dụng Thần)</p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-1">
                      Hành {chart.usefulGod.dungThan}
                    </p>
                    <p className="text-xs text-[#A9B2C2] mt-0.5">
                      Hỷ Thần: {chart.usefulGod.hyThan} · {chart.kuaInfo.group}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#C8A25A]/15 border border-[#C8A25A]/35 text-[11px] font-semibold text-[#E8C988]">
                      Khí Tượng Mùa {chart.seasonalImage.season}: {chart.seasonalImage.title}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-[#D7DDE8]">
                      Nhật Trụ {chart.pillars.day.canChi}: {chart.dayPillarSignature.title}
                    </span>
                  </div>
                  <p className="text-sm text-[#D7DDE8] leading-relaxed">
                    {chart.dayMaster.corePersonality}
                  </p>
                </div>

                {/* Unique Stars & Patterns (Thần Sát & Hợp/Xung) */}
                {chart.specialPatterns.length > 0 && (
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <p className="text-xs font-semibold text-[#C8A25A]">
                      Sao Đặc Trưng &amp; Cách Cục Riêng Trong Lá Số ({chart.specialPatterns.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {chart.specialPatterns.map((pat) => (
                        <div
                          key={pat.id}
                          className="p-3 rounded-xl bg-[#0B0E14]/80 border border-white/10 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${PATTERN_TONE_STYLES[pat.tone]}`}
                            >
                              {pat.badge}
                            </span>
                            <span className="text-xs font-semibold text-[#F3EFE6]">
                              {pat.title}
                            </span>
                          </div>
                          <p className="text-xs text-[#A9B2C2] leading-relaxed">{pat.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Name + Birth Hour Personal Resonance */}
                {(chart.nameResonance || chart.hourSignature) && (
                  <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {chart.nameResonance && (
                      <div className="p-3.5 rounded-xl bg-[#0B0E14]/70 border border-white/10 space-y-1">
                        <p className="text-[11px] font-semibold text-[#C8A25A]">
                          Cộng Hưởng Họ Tên · {chart.nameResonance.harmonyLabel}
                        </p>
                        <p className="text-xs text-[#D7DDE8] leading-relaxed">
                          {chart.nameResonance.summary}
                        </p>
                      </div>
                    )}
                    {chart.hourSignature && (
                      <div className="p-3.5 rounded-xl bg-[#0B0E14]/70 border border-white/10 space-y-1">
                        <p className="text-[11px] font-semibold text-sky-300">
                          Dấu Ấn {chart.hourSignature.periodTitle}
                        </p>
                        <p className="text-xs text-[#D7DDE8] leading-relaxed">
                          {chart.hourSignature.energyPeak}. {chart.hourSignature.hiddenTalent}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {!chart.inputSummary.hasExactHour && (
                  <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-[#C8A25A]/30 flex items-start gap-2.5 text-xs text-[#A9B2C2]">
                    <Info className="w-4 h-4 text-[#C8A25A] shrink-0 mt-0.5" />
                    <p>
                      Bạn chưa chọn giờ sinh nên hiện mới tính 3 trụ (6 chữ). Bấm{" "}
                      <button
                        type="button"
                        onClick={onOpenProfileModal}
                        className="text-[#C8A25A] underline cursor-pointer"
                      >
                        Đổi người xem
                      </button>{" "}
                      để thêm giờ sinh nếu muốn xem chuẩn Trụ Giờ &amp; Hậu Vận.
                    </p>
                  </div>
                )}
              </div>

              {/* 4 Pillars Grid */}
              <div className="space-y-3">
                <p className="text-xs text-[#A9B2C2]">
                  Bấm vào từng cột để xem ý nghĩa chi tiết:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["year", "month", "day", "hour"] as const).map((key) => {
                    const pillar = chart.pillars[key];
                    const isSelected = selectedPillarKey === key;
                    if (!pillar) {
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={onOpenProfileModal}
                          className="p-4 rounded-2xl border border-dashed border-white/15 bg-[#131722] text-left flex flex-col justify-between min-h-[145px] hover:border-[#C8A25A] transition-colors cursor-pointer"
                        >
                          <span className="text-xs text-[#A9B2C2]">Trụ Giờ</span>
                          <div className="text-center space-y-1 py-2">
                            <Clock className="w-5 h-5 text-[#C8A25A]/75 mx-auto" />
                            <p className="text-xs text-[#C8A25A]">+ Thêm giờ sinh</p>
                          </div>
                        </button>
                      );
                    }
                    return (
                      <Tilt3DCard
                        key={key}
                        maxTilt={6}
                        onClick={() => setSelectedPillarKey(key)}
                        className={`rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "mystic-glass border-[#C8A25A] shadow-[0_0_24px_rgba(200,162,90,0.18)]"
                            : "mystic-glass border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#C8A25A]">{pillar.label}</span>
                            <span className="text-[11px] text-[#A9B2C2] font-mono">
                              {pillar.ageSpan}
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xl font-serif font-semibold text-[#F3EFE6]">
                                {pillar.stem.name}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] border ${
                                  ELEMENT_BADGE_STYLES[pillar.stem.element]
                                }`}
                              >
                                {pillar.stem.element}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xl font-serif font-semibold text-[#F3EFE6]">
                                {pillar.branch.name}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] border ${
                                  ELEMENT_BADGE_STYLES[pillar.branch.element]
                                }`}
                              >
                                {pillar.branch.element}
                              </span>
                            </div>
                          </div>
                          <p className="text-[11px] text-[#A9B2C2] truncate">
                            {key === "day" ? "★ Nhật Chủ" : pillar.stemTenGod}
                          </p>
                        </div>
                      </Tilt3DCard>
                    );
                  })}
                </div>

                {selectedPillar && (
                  <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#F3EFE6]">
                        {selectedPillar.label}: {selectedPillar.canChi} · {selectedPillar.subLabel}
                      </h3>
                      <span className="text-xs text-[#C8A25A]">{selectedPillar.napAm}</span>
                    </div>
                    <p className="text-sm text-[#A9B2C2] leading-relaxed">
                      Thiên Can <strong className="text-[#F3EFE6]">{selectedPillar.stem.name}</strong> ({selectedPillar.stem.yinYang}{" "}
                      {selectedPillar.stem.element}) —{" "}
                      {selectedPillar.key === "day"
                        ? "là bản thân bạn (Nhật Chủ)."
                        : `đóng vai trò ${selectedPillar.stemTenGod}.`}{" "}
                      Địa Chi <strong className="text-[#F3EFE6]">{selectedPillar.branch.name}</strong> (con giáp{" "}
                      {selectedPillar.branch.zodiacAnimal}) quản giai đoạn {selectedPillar.ageSpan}.
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-xs text-[#A9B2C2]">Tàng Can:</span>
                      {selectedPillar.hiddenStemsDetail.map((hs, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-[#0B0E14] border border-white/10 text-xs text-[#E2E7F0]"
                        >
                          {hs.stem.name} ({hs.stem.element}) · {hs.tenGod}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: NGŨ HÀNH & NGHỀ HỢP */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 rounded-2xl bg-[#131722] border border-white/10">
                <div className="md:col-span-7 space-y-3.5">
                  <p className="text-sm font-semibold text-[#F3EFE6]">
                    Tỷ lệ Kim – Mộc – Thủy – Hỏa – Thổ trong lá số
                  </p>
                  {(["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as ElementName[]).map((el) => {
                    const info = chart.elementDistribution[el];
                    return (
                      <div key={el} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#F3EFE6] w-10">{el}</span>
                            {el === chart.dayMaster.stem.element && (
                              <span className="px-1.5 py-0.5 rounded bg-[#C8A25A]/20 text-[#C8A25A] text-[10px]">
                                Nhật Chủ
                              </span>
                            )}
                            {el === chart.usefulGod.dungThan && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                                Nên bổ sung
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[#A9B2C2] tabular-nums">
                            {info.percent}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${ELEMENT_BAR_STYLES[el]}`}
                            style={{ width: `${Math.max(4, Math.min(100, info.percent))}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-xs text-[#A9B2C2] leading-relaxed pt-2">
                    {chart.usefulGod.reason}
                  </p>
                </div>

                <div className="md:col-span-5 flex justify-center">
                  <FiveElementsDiagram
                    dominantElement={chart.dayMaster.stem.element}
                    supportingElement={chart.usefulGod.dungThan}
                    restrainingElement={chart.usefulGod.kyThan}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-2.5">
                  <h3 className="text-sm font-semibold text-[#C8A25A]">
                    Ngành nghề phù hợp ({chart.dayMaster.dominantTenGodGroup.split("(")[0].trim()})
                  </h3>
                  <ul className="space-y-2 text-sm text-[#E2E7F0] list-disc list-inside leading-relaxed">
                    {chart.usefulGod.careerSuggestions.map((job, idx) => (
                      <li key={idx}>{job}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-[#131722] border border-white/10 space-y-3">
                  <h3 className="text-sm font-semibold text-[#C8A25A]">
                    Màu sắc &amp; không gian kích vận ({chart.usefulGod.dungThan})
                  </h3>
                  <p className="text-sm text-[#F3EFE6]">
                    <strong>Màu hợp:</strong> {chart.usefulGod.luckyColors}
                  </p>
                  <p className="text-sm text-[#F3EFE6]">
                    <strong>Hướng tốt ({chart.kuaInfo.trigram}):</strong> {chart.usefulGod.luckyDirections}
                  </p>
                  <p className="text-xs text-[#A9B2C2] leading-relaxed">
                    {chart.usefulGod.dailyHabit}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TIỀN · TRUNG · HẬU VẬN */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-3 gap-2.5">
                {(["tienVan", "trungVan", "hauVan"] as const).map((key) => {
                  const st = chart.lifeStages[key];
                  const isSelected = activeStage === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveStage(key)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                        isSelected
                          ? "bg-[#192031] border-[#C8A25A]"
                          : "bg-[#131722] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <span className="text-[11px] font-mono text-[#C8A25A] block">
                        {st.ageRange}
                      </span>
                      <span className="text-base font-serif font-semibold text-[#F3EFE6] block">
                        {st.label}
                      </span>
                      <span className="text-[11px] text-[#A9B2C2] hidden sm:block">
                        {st.ratingLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {currentStage && (
                <div className="p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <div>
                      <p className="text-xs text-[#C8A25A]">
                        {currentStage.label} ({currentStage.ageRange}) · {currentStage.governingPillars}
                      </p>
                      <h3 className="text-lg font-serif font-semibold text-[#F3EFE6] mt-0.5">
                        {currentStage.headline}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#C8A25A]/15 text-[#C8A25A] text-xs font-semibold">
                      {currentStage.ratingLabel}
                    </span>
                  </div>

                  <p className="text-sm text-[#E2E7F0] leading-relaxed">{currentStage.overview}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#C8A25A]">Sự nghiệp &amp; Tài lộc</p>
                      <p className="text-sm text-[#A9B2C2] leading-relaxed">
                        {currentStage.careerAndWealth}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#C8A25A]">Tình duyên &amp; Sức khỏe</p>
                      <p className="text-sm text-[#A9B2C2] leading-relaxed">
                        {currentStage.relationshipsAndHealth}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B0E14] border border-[#C8A25A]/30">
                    <p className="text-xs font-semibold text-[#C8A25A] mb-1">Lời khuyên trọng tâm</p>
                    <p className="text-sm text-[#F3EFE6] leading-relaxed">
                      {currentStage.keyAdvice}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: ĐẠI VẬN 10 NĂM */}
          {step === 3 && (
            <div className="space-y-5">
              <p className="text-sm text-[#A9B2C2]">
                Chiều Đại Vận: <strong className="text-[#F3EFE6]">{chart.daYunDirection}</strong>. Các chu kỳ{" "}
                <span className="text-emerald-300 font-medium">Cát Vận</span> là thập kỷ gặp hành trợ mệnh thuận lợi nhất.
              </p>

              <div className="space-y-3">
                {chart.daYunCycles.map((cycle) => {
                  const isCurrent =
                    currentAge !== null &&
                    currentAge >= cycle.startAge &&
                    currentAge <= cycle.endAge;
                  const badgeClass =
                    cycle.favorability === "Cát Vận"
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                      : cycle.favorability === "Rèn Lực"
                        ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
                        : "bg-white/5 text-[#A9B2C2] border-white/15";
                  return (
                    <div
                      key={cycle.index}
                      className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isCurrent
                          ? "bg-[#192031] border-[#C8A25A]"
                          : "bg-[#131722] border-white/10"
                      }`}
                    >
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="w-24 shrink-0">
                          <p className="text-xs font-mono font-semibold text-[#C8A25A] tabular-nums">
                            {cycle.startAge}–{cycle.endAge} tuổi
                          </p>
                          <p className="text-[11px] font-mono text-[#A9B2C2] tabular-nums">
                            {cycle.startYear}–{cycle.endYear}
                          </p>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-serif font-semibold text-[#F3EFE6]">
                              {cycle.canChi}
                            </span>
                            <span className="text-xs text-[#A9B2C2]">({cycle.tenGod})</span>
                            {isCurrent && (
                              <span className="px-2 py-0.5 rounded-full bg-[#C8A25A] text-[#0B0E14] text-[10px] font-bold">
                                Đang ở đây
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#A9B2C2] mt-0.5 leading-relaxed break-words">
                            {cycle.theme}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`self-start sm:self-center px-2.5 py-1 rounded-full text-[11px] font-medium border shrink-0 ${badgeClass}`}
                      >
                        {cycle.favorability}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Step Navigation — Makes Following Effortless */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goStep(step - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#151A26] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại: {STEPS[step - 1].short}
              </button>
            ) : (
              <div />
            )}

            <div className="flex flex-wrap items-center gap-2">
              {onAskAi && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi("Tóm tắt lá số Bát Tự, nghề hợp và Tiền–Trung–Hậu vận của mình thật dễ hiểu")
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#151A26] border border-[#C8A25A]/45 text-xs font-semibold text-[#C8A25A] hover:bg-[#C8A25A]/15 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Hỏi AI giải thích thêm
                </button>
              )}

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goStep(step + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
                >
                  Tiếp theo: {STEPS[step + 1].short}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigateStudio("fortune")}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
                >
                  <Cookie className="w-3.5 h-3.5" />
                  Qua Lắc Quẻ Mở Vận Hôm Nay
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
