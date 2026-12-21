import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Sparkles,
  Clock,
  Info,
  Cookie,
} from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "../types/divination";
import {
  BaziPillar,
  calculateBaziChart,
  HOUR_BRANCH_OPTIONS,
} from "../utils/bazi";
import { ElementName } from "../utils/fiveElements";
import FiveElementsDiagram from "./FiveElementsDiagram";

type BaziSubTab = "pillars" | "elements" | "stages" | "dayun";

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
  onAskAi?: (prompt?: string) => void;
}

export default function BaziStudio({
  profile,
  onUpdateProfile,
  onSaveReading,
  onNavigateStudio,
  onAskAi,
}: BaziStudioProps) {
  const [subTab, setSubTab] = useState<BaziSubTab>("pillars");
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
    });
  }, [profile.birthDate, profile.birthHour, profile.birthMinute, profile.gender]);

  const currentAge = useMemo(() => {
    const birthYear = Number(profile.birthDate.split("-")[0]);
    return Number.isInteger(birthYear) && birthYear > 1900 ? 2026 - birthYear : null;
  }, [profile.birthDate]);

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
    <section className="space-y-6">
      {/* Compact Header + Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6]">
            Lập Lá Số Bát Tự (Tứ Trụ)
          </h1>
          <p className="text-sm text-[#A9B2C2]">
            Nhập ngày tháng năm &amp; giờ sinh để xem Can Chi, Nhật Chủ, Ngũ Hành thực sự và Tiền – Trung – Hậu vận.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onAskAi && (
            <button
              type="button"
              onClick={() =>
                onAskAi("Tóm tắt lá số Bát Tự, điểm mạnh và Tiền–Trung–Hậu vận của mình thật dễ hiểu")
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Nhờ AI Giải Thích Lá Số
            </button>
          )}
          {chart && (
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#151A26] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer"
            >
              {savedNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Đã lưu
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Lưu lá số
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Step 1: Super Clean 1-Row Input Form */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#131722] border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <label className="lg:col-span-3 space-y-1">
          <span className="text-xs text-[#A9B2C2]">Họ và tên</span>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => {
              onUpdateProfile({ fullName: e.target.value });
              setSavedNotice(false);
            }}
            placeholder="VD: Nguyễn Minh Anh"
            className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
          />
        </label>

        <label className="lg:col-span-3 space-y-1">
          <span className="text-xs text-[#A9B2C2]">Ngày sinh (Dương lịch)</span>
          <input
            type="date"
            value={profile.birthDate}
            onChange={(e) => {
              onUpdateProfile({ birthDate: e.target.value });
              setSavedNotice(false);
            }}
            className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
          />
        </label>

        <label className="lg:col-span-3 space-y-1">
          <span className="text-xs text-[#A9B2C2]">Giờ sinh (12 Canh Giờ)</span>
          <select
            value={profile.birthHour}
            onChange={(e) => {
              onUpdateProfile({ birthHour: e.target.value });
              setSavedNotice(false);
            }}
            className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
          >
            <option value="unknown">Chưa rõ giờ sinh</option>
            {HOUR_BRANCH_OPTIONS.map((opt) => (
              <option key={opt.branchIndex} value={opt.hourValue}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="lg:col-span-1 space-y-1">
          <span className="text-xs text-[#A9B2C2]">Phút</span>
          <input
            type="number"
            min={0}
            max={59}
            disabled={profile.birthHour === "unknown"}
            value={profile.birthMinute}
            onChange={(e) =>
              onUpdateProfile({
                birthMinute: String(
                  Math.max(0, Math.min(59, Number(e.target.value) || 0))
                ).padStart(2, "0"),
              })
            }
            className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] disabled:opacity-40 focus:outline-none focus:border-[#C8A25A] tabular-nums"
          />
        </label>

        <div className="lg:col-span-2 space-y-1">
          <span className="text-xs text-[#A9B2C2] block">Giới tính</span>
          <div className="grid grid-cols-2 gap-1.5">
            {(["Nữ", "Nam"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  onUpdateProfile({ gender: g });
                  setSavedNotice(false);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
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

      {chart && (
        <>
          {/* Step 2: 4 Clean Inner Section Tabs — Read 1 clear view at a time! */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
            {(
              [
                { id: "pillars", label: "1. Tứ Trụ & Bản Mệnh" },
                { id: "elements", label: "2. Ngũ Hành & Dụng Thần" },
                { id: "stages", label: "3. Tiền · Trung · Hậu Vận" },
                { id: "dayun", label: "4. Đại Vận 10 Năm" },
              ] as const
            ).map((t) => {
              const active = subTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSubTab(t.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1C2233] text-[#C8A25A] border-[#C8A25A]"
                      : "bg-[#131722] text-[#A9B2C2] border-white/10 hover:text-[#F3EFE6]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* VIEW 1: TỨ TRỤ & BẢN MỆNH */}
          {subTab === "pillars" && (
            <div className="space-y-5">
              {/* Clear answer: Mệnh năm sinh vs Nhật Chủ vs Giờ sinh */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#161B29] border border-[#C8A25A]/30 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#A9B2C2]">
                      Mệnh Nạp Âm (theo Năm sinh)
                    </p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-0.5">
                      {chart.napAmYear.name}
                    </p>
                    <p className="text-xs text-[#C8A25A]">
                      Hành {chart.napAmYear.element} · Năm {chart.pillars.year.canChi}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#C8A25A]">
                      Nhật Chủ (Mệnh thật Bát Tự)
                    </p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-0.5">
                      {chart.dayMaster.stem.name} {chart.dayMaster.stem.element}{" "}
                      <span className="text-sm font-sans text-[#A9B2C2]">
                        ({chart.dayMaster.stem.yinYang})
                      </span>
                    </p>
                    <p className="text-xs text-[#C8A25A]">
                      {chart.dayMaster.strengthStatus} · {chart.dayMaster.seasonSupport}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-emerald-300">
                      Hành Cần Bổ (Dụng Thần)
                    </p>
                    <p className="text-xl font-serif font-semibold text-[#F3EFE6] mt-0.5">
                      Hành {chart.usefulGod.dungThan}
                    </p>
                    <p className="text-xs text-[#A9B2C2]">
                      Hỷ Thần: {chart.usefulGod.hyThan} · {chart.kuaInfo.group}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#A9B2C2] leading-relaxed">
                  <Info className="w-4 h-4 text-[#C8A25A] shrink-0 mt-0.5" />
                  <p>{chart.dayMaster.whyHourMatters}</p>
                </div>
              </div>

              {/* 4 Clickable Pillars */}
              <div className="space-y-2">
                <p className="text-xs text-[#A9B2C2]">
                  Nhấn vào từng Trụ bên dưới để xem chi tiết Tàng Can &amp; ý nghĩa:
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {(["year", "month", "day", "hour"] as const).map((key) => {
                    const pillar = chart.pillars[key];
                    const isSelected = selectedPillarKey === key;
                    if (!pillar) {
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedPillarKey(key)}
                          className={`p-4 rounded-xl border border-dashed text-left flex flex-col justify-between min-h-[160px] cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[#181D2B] border-[#C8A25A]"
                              : "bg-[#131722] border-white/15 hover:border-white/30"
                          }`}
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#A9B2C2]">Trụ Giờ</p>
                            <p className="text-[11px] text-[#A9B2C2]/70">56+ tuổi</p>
                          </div>
                          <div className="py-3 text-center space-y-1">
                            <Clock className="w-5 h-5 text-[#C8A25A]/70 mx-auto" />
                            <p className="text-xs text-[#A9B2C2]">Chưa chọn giờ sinh</p>
                          </div>
                        </button>
                      );
                    }
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedPillarKey(key)}
                        className={`p-4 rounded-xl border text-left space-y-3 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#192031] border-[#C8A25A] shadow-[0_0_20px_rgba(200,162,90,0.12)]"
                            : "bg-[#131722] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-[#C8A25A]">
                            {pillar.label}
                          </span>
                          <span className="text-[11px] text-[#A9B2C2] font-mono">
                            {pillar.ageSpan}
                          </span>
                        </div>

                        <div className="space-y-1.5">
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
                              {pillar.branch.element} · {pillar.branch.zodiacAnimal}
                            </span>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#A9B2C2] pt-2 border-t border-white/10 truncate">
                          {key === "day" ? "★ Nhật Chủ" : pillar.stemTenGod} · {pillar.napAm}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Panel for Selected Pillar */}
              <div className="p-5 rounded-xl bg-[#131722] border border-white/10 space-y-3">
                {selectedPillar ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-serif font-semibold text-[#F3EFE6]">
                        {selectedPillar.label}: {selectedPillar.canChi} ({selectedPillar.subLabel})
                      </h3>
                      <span className="text-xs text-[#C8A25A]">{selectedPillar.napAm}</span>
                    </div>
                    <p className="text-sm text-[#A9B2C2] leading-relaxed">
                      {selectedPillar.key === "day"
                        ? `${chart.dayMaster.stem.natureTitle}: ${chart.dayMaster.corePersonality}`
                        : `Thiên Can ${selectedPillar.stem.name} (${selectedPillar.stem.yinYang} ${selectedPillar.stem.element}) đóng vai trò ${selectedPillar.stemTenGod} so với Nhật Chủ ${chart.dayMaster.stem.name} ${chart.dayMaster.stem.element}. Địa Chi ${selectedPillar.branch.name} (${selectedPillar.branch.zodiacAnimal}) cai quản giai đoạn ${selectedPillar.ageSpan}.`}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs text-[#A9B2C2]">Tàng Can ẩn trong Chi:</span>
                      {selectedPillar.hiddenStemsDetail.map((hs, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#0B0E14] border border-white/10 text-xs text-[#F3EFE6]"
                        >
                          {hs.stem.name} ({hs.stem.element}) · {hs.tenGod}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-[#A9B2C2]">
                    Hãy chọn khung giờ sinh (12 canh giờ Tý–Hợi) ở ô phía trên để hệ thống tính chính xác Trụ Giờ và Hậu Vận của bạn.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* VIEW 2: NGŨ HÀNH & DỤNG THẦN */}
          {subTab === "elements" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-xl font-serif font-semibold text-[#F3EFE6]">
                    Tỷ Lệ Kim – Mộc – Thủy – Hỏa – Thổ Trong Lá Số
                  </h3>
                  <p className="text-xs text-[#A9B2C2]">
                    Đã tính cả Thiên Can, Lệnh Tháng và Tàng Can ẩn trong Địa Chi.
                  </p>
                </div>

                <div className="space-y-3">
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
                                Dụng Thần (Nên bổ)
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[#A9B2C2] tabular-nums">
                            {info.percent}% · {info.status}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${ELEMENT_BAR_STYLES[el]}`}
                            style={{ width: `${Math.max(4, Math.min(100, info.percent))}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm text-[#D7DDE8] leading-relaxed pt-3 border-t border-white/10">
                  {chart.usefulGod.reason}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                    <p className="text-xs font-semibold text-[#C8A25A]">Màu &amp; Hướng hợp mệnh</p>
                    <p className="text-xs text-[#F3EFE6]">{chart.usefulGod.luckyColors}</p>
                    <p className="text-xs text-[#A9B2C2]">
                      Hướng tốt: {chart.usefulGod.luckyDirections} ({chart.kuaInfo.trigram})
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                    <p className="text-xs font-semibold text-[#C8A25A]">
                      Ngành nghề hợp Dụng Thần {chart.usefulGod.dungThan}
                    </p>
                    <ul className="text-xs text-[#F3EFE6]/90 space-y-0.5 list-disc list-inside">
                      {chart.usefulGod.careerSuggestions.map((job, idx) => (
                        <li key={idx}>{job}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-4">
                <p className="text-xs uppercase tracking-[0.15em] text-[#C8A25A] text-center">
                  Đồ Hình Sinh Khắc ({chart.dayMaster.stem.element})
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
            </div>
          )}

          {/* VIEW 3: TIỀN · TRUNG · HẬU VẬN */}
          {subTab === "stages" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["tienVan", "trungVan", "hauVan"] as const).map((key) => {
                  const st = chart.lifeStages[key];
                  const isSelected = activeStage === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveStage(key)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                        isSelected
                          ? "bg-[#192031] border-[#C8A25A]"
                          : "bg-[#131722] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[#C8A25A]">{st.ageRange}</span>
                        <span className="px-2 py-0.5 rounded bg-[#C8A25A]/15 text-[#C8A25A] text-[11px] font-medium">
                          {st.ratingLabel}
                        </span>
                      </div>
                      <h3 className="text-lg font-serif font-semibold text-[#F3EFE6]">{st.label}</h3>
                      <p className="text-xs text-[#A9B2C2]">{st.governingPillars}</p>
                    </button>
                  );
                })}
              </div>

              {currentStage && (
                <div className="p-6 rounded-2xl bg-[#131722] border border-white/10 space-y-4">
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-[#C8A25A] font-medium">
                      {currentStage.label} ({currentStage.ageRange}) · {currentStage.governingPillars}
                    </p>
                    <h4 className="text-xl font-serif font-semibold text-[#F3EFE6] mt-1">
                      {currentStage.headline}
                    </h4>
                  </div>

                  <p className="text-sm text-[#E2E7F0] leading-relaxed">{currentStage.overview}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                      <p className="text-xs font-semibold text-[#C8A25A]">Sự nghiệp &amp; Tài lộc</p>
                      <p className="text-xs text-[#A9B2C2] leading-relaxed">
                        {currentStage.careerAndWealth}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#0B0E14] border border-white/10 space-y-1">
                      <p className="text-xs font-semibold text-[#C8A25A]">
                        Tình duyên &amp; Sức khỏe
                      </p>
                      <p className="text-xs text-[#A9B2C2] leading-relaxed">
                        {currentStage.relationshipsAndHealth}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#181D2B] border border-[#C8A25A]/30">
                    <p className="text-xs font-semibold text-[#C8A25A] mb-1">
                      Lời khuyên trọng tâm cho {currentStage.label}
                    </p>
                    <p className="text-sm text-[#F3EFE6] leading-relaxed">{currentStage.keyAdvice}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW 4: ĐẠI VẬN 10 NĂM */}
          {subTab === "dayun" && (
            <div className="space-y-4">
              <p className="text-xs text-[#A9B2C2]">
                Đại vận đi theo chiều <strong className="text-[#F3EFE6]">{chart.daYunDirection}</strong>. Chu kỳ{" "}
                <span className="text-emerald-300 font-medium">Cát Vận</span> là thập kỷ gặp hành trợ Dụng–Hỷ Thần ({chart.usefulGod.dungThan}/{chart.usefulGod.hyThan}).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                      className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 ${
                        isCurrent
                          ? "bg-[#192031] border-[#C8A25A]"
                          : "bg-[#131722] border-white/10"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-mono text-[#C8A25A] tabular-nums">
                            {cycle.startAge}–{cycle.endAge} tuổi
                          </span>
                          {isCurrent && (
                            <span className="px-1.5 py-0.5 rounded bg-[#C8A25A] text-[#0B0E14] text-[10px] font-bold">
                              Hiện tại
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-[#A9B2C2] tabular-nums">
                          {cycle.startYear}–{cycle.endYear}
                        </p>
                        <p className="text-lg font-serif font-semibold text-[#F3EFE6]">
                          {cycle.canChi}
                        </p>
                        <p className="text-[11px] text-[#A9B2C2]">
                          {cycle.stemElement}/{cycle.branchElement} · {cycle.tenGod}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium border ${badgeClass}`}
                        >
                          {cycle.favorability}
                        </span>
                        <p className="text-xs text-[#A9B2C2] leading-relaxed">{cycle.theme}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Friendly Shortcut to Daily Fortune Cookie */}
          <div className="p-4 rounded-xl bg-[#131722] border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#A9B2C2]">
              Xem xong lá số dài hạn rồi — muốn bóc 1 chiếc bánh ngọt lấy vía vui cho hôm nay không?
            </p>
            <button
              type="button"
              onClick={() => onNavigateStudio("fortune")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A2030] border border-[#C8A25A]/45 text-xs font-semibold text-[#C8A25A] hover:bg-[#C8A25A] hover:text-[#0B0E14] transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5" />
              Qua Bóc Bánh Mở Vận
            </button>
          </div>
        </>
      )}
    </section>
  );
}
