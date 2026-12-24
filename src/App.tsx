import React, { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Cookie,
  Compass,
  Hand,
  Layers,
  Hash,
  Sun,
  CircleDot,
  SlidersHorizontal,
  ChevronUp,
  Bookmark,
  Search,
  Check,
} from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "./types/divination";
import BaziStudio from "./components/BaziStudio";
import DailyFortuneStudio from "./components/DailyFortuneStudio";
import PalmFaceScanner from "./components/PalmFaceScanner";
import TarotStudio from "./components/TarotStudio";
import NumerologyStudio from "./components/NumerologyStudio";
import ZodiacStudio from "./components/ZodiacStudio";
import IChingStudio from "./components/IChingStudio";
import ArchiveDrawer from "./components/ArchiveDrawer";
import AiAdvisorDrawer from "./components/AiAdvisorDrawer";
import { calculateBaziChart, HOUR_BRANCH_OPTIONS } from "./utils/bazi";
import { calculateNumerology } from "./utils/numerology";
import { findZodiacByDate } from "./data/zodiacSigns";

const STORAGE_KEY = "thien_co_cac_readings_v1";
const PROFILE_STORAGE_KEY = "thien_co_cac_profile_v1";

const DEFAULT_PROFILE: UserBirthProfile = {
  fullName: "Nguyễn Minh Anh",
  birthDate: "1996-08-15",
  birthHour: "09",
  birthMinute: "30",
  gender: "Nữ",
};

const NAV_TABS: Array<{
  id: StudioTab;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "bazi", label: "Bát Tự", hint: "Tứ Trụ · Nhật Chủ · Tam Vận", icon: Compass },
  { id: "fortune", label: "Lắc Quẻ Mở Vận", hint: "Quẻ vui theo ngày", icon: Cookie },
  { id: "scan", label: "Chỉ Tay & Tướng", hint: "Quét ảnh AI", icon: Hand },
  { id: "tarot", label: "Tarot", hint: "Trải bài Đạo – Nho", icon: Layers },
  { id: "numerology", label: "Thần Số Học", hint: "Số Chủ Đạo & 3×3", icon: Hash },
  { id: "zodiac", label: "Hoàng Đạo", hint: "12 Cung sao", icon: Sun },
  { id: "iching", label: "Gieo Quẻ", hint: "64 Quẻ Kinh Dịch", icon: CircleDot },
];

function parseDateParts(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return {
    year: Number.isInteger(y) && y >= 1924 && y <= 2099 ? y : 1996,
    month: Number.isInteger(m) && m >= 1 && m <= 12 ? m : 1,
    day: Number.isInteger(d) && d >= 1 && d <= 31 ? d : 1,
  };
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function toIsoDate(year: number, month: number, day: number): string {
  const maxDay = daysInMonth(year, month);
  const safeDay = Math.min(Math.max(1, day), maxDay);
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(
    safeDay
  ).padStart(2, "0")}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("bazi");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | null>(null);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [lookupToast, setLookupToast] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserBirthProfile>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return DEFAULT_PROFILE;
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_PROFILE, ...parsed };
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Draft state so user edits freely and clicks "Xác Nhận & Tra Cứu" to apply!
  const [draft, setDraft] = useState<UserBirthProfile>(profile);

  const [savedReadings, setSavedReadings] = useState<SavedReading[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedReadings));
    } catch {
      // ignore
    }
  }, [savedReadings]);

  const hasPendingChanges =
    draft.fullName !== profile.fullName ||
    draft.birthDate !== profile.birthDate ||
    draft.birthHour !== profile.birthHour ||
    draft.birthMinute !== profile.birthMinute ||
    draft.gender !== profile.gender;

  const draftDate = useMemo(() => parseDateParts(draft.birthDate), [draft.birthDate]);
  const maxDayForDraft = useMemo(
    () => daysInMonth(draftDate.year, draftDate.month),
    [draftDate.year, draftDate.month]
  );

  const liveSummary = useMemo(() => {
    const bazi = calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
    });
    const zodiac = profile.birthDate ? findZodiacByDate(profile.birthDate) : null;
    const num =
      profile.fullName.trim() && profile.birthDate
        ? calculateNumerology(profile.fullName, profile.birthDate, 2026)
        : null;
    return { bazi, zodiac, num };
  }, [profile]);

  // Direct update helper used by secondary tabs (Zodiac/Numerology/Palm/IChing)
  const handleUpdateProfile = (patch: Partial<UserBirthProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      setDraft(next);
      return next;
    });
  };

  const handleConfirmLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: UserBirthProfile = {
      ...draft,
      fullName: draft.fullName.trim() || "Bạn",
    };
    setProfile(cleaned);
    setDraft(cleaned);
    setLookupToast(`Đã tra cứu cho ${cleaned.fullName}`);
    if (activeTab !== "bazi") {
      setProfileEditorOpen(false);
    }
    window.setTimeout(() => setLookupToast(null), 2800);
  };

  const handleOpenAi = (prompt?: string) => {
    setAiPrompt(prompt ? `${prompt}` : null);
    setAiOpen(true);
  };

  const handleSaveReading = (reading: SavedReading) => {
    setSavedReadings((prev) => [reading, ...prev].slice(0, 50));
  };

  const handleDeleteReading = (id: string) => {
    setSavedReadings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearReadings = () => {
    setSavedReadings([]);
  };

  const handleSwitchTab = (tab: StudioTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showEditorForm = profileEditorOpen || activeTab === "bazi";

  return (
    <div id="top" className="min-h-screen bg-[#0B0E14] text-[#F3EFE6] flex flex-col">
      {/* Clean Single Top Header */}
      <header className="sticky top-0 z-40 bg-[#0B0E14]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleSwitchTab("bazi")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-[#C8A25A]/15 border border-[#C8A25A]/45 flex items-center justify-center text-[#C8A25A] font-serif font-bold text-sm">
              天
            </span>
            <div className="leading-tight">
              <span className="font-serif text-lg font-semibold tracking-tight text-[#F3EFE6] block">
                Thiên Cơ Các
              </span>
              <span className="text-[11px] text-[#A9B2C2] hidden sm:block">
                Bát Tự · Lắc Quẻ Mở Vận · Trợ Lý AI
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpenAi()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Hỏi AI Ngay
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151A26] border border-white/12 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#C8A25A]" />
              {savedReadings.length > 0 ? `Đã lưu (${savedReadings.length})` : "Đã lưu"}
            </button>
          </div>
        </div>

        {/* Single Unified Navigation Strip */}
        <div className="border-t border-white/8 bg-[#0E121B]">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-1.5 overflow-x-auto py-2"
            role="tablist"
            aria-label="Chọn bộ môn"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => handleSwitchTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#C8A25A] text-[#0B0E14] font-semibold shadow-sm"
                      : "text-[#A9B2C2] hover:text-[#F3EFE6] hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Single Unified Profile Bar with Explicit "Xác Nhận & Tra Cứu" Button */}
        <section className="rounded-2xl bg-[#131722] border border-white/10 p-4 space-y-3">
          {/* Compact summary row when editor is closed (on non-Bát Tự tabs) */}
          {!showEditorForm && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs min-w-0">
                <span className="font-semibold text-[#F3EFE6]">
                  {profile.fullName || "Chưa nhập tên"}
                </span>
                <span className="text-[#A9B2C2] font-mono tabular-nums">
                  {liveSummary.bazi
                    ? `${liveSummary.bazi.inputSummary.solarDate} · ${liveSummary.bazi.inputSummary.timeLabel} · ${profile.gender}`
                    : profile.birthDate}
                </span>
                {liveSummary.bazi && (
                  <span className="text-[#C8A25A] hidden md:inline">
                    · {liveSummary.bazi.napAmYear.name} · Nhật Chủ{" "}
                    {liveSummary.bazi.dayMaster.stem.name} {liveSummary.bazi.dayMaster.stem.element}
                    {liveSummary.zodiac ? ` · ${liveSummary.zodiac.viName}` : ""}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setProfileEditorOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A2030] border border-[#C8A25A]/40 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A25A]" />
                Đổi người tra cứu
              </button>
            </div>
          )}

          {/* Clean Form with Vietnamese Ngày / Tháng / Năm & Confirm Button */}
          {showEditorForm && (
            <form onSubmit={handleConfirmLookup} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#C8A25A]">
                    Nhập thông tin người cần tra cứu
                  </span>
                  {lookupToast && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-medium">
                      <Check className="w-3 h-3" />
                      {lookupToast}
                    </span>
                  )}
                  {!lookupToast && hasPendingChanges && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px]">
                      Nhấn “Xác Nhận &amp; Tra Cứu” để cập nhật kết quả
                    </span>
                  )}
                </div>

                {activeTab !== "bazi" && (
                  <button
                    type="button"
                    onClick={() => setProfileEditorOpen(false)}
                    className="inline-flex items-center gap-1 text-xs text-[#A9B2C2] hover:text-[#F3EFE6] cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                    Thu gọn
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
                {/* Họ tên */}
                <label className="lg:col-span-3 space-y-1">
                  <span className="text-[11px] text-[#A9B2C2]">Họ và tên</span>
                  <input
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => setDraft((prev) => ({ ...prev, fullName: e.target.value }))}
                    placeholder="VD: Phạm Thành Hiệp"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
                  />
                </label>

                {/* Ngày / Tháng / Năm (chuẩn Việt Nam DD/MM/YYYY) */}
                <div className="lg:col-span-3 space-y-1">
                  <span className="text-[11px] text-[#A9B2C2] block">
                    Ngày / Tháng / Năm sinh (Dương lịch)
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    <select
                      aria-label="Ngày sinh"
                      value={draftDate.day}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          birthDate: toIsoDate(draftDate.year, draftDate.month, Number(e.target.value)),
                        }))
                      }
                      className="px-2 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
                    >
                      {Array.from({ length: maxDayForDraft }, (_, i) => i + 1).map((d) => (
                        <option key={d} value={d}>
                          {String(d).padStart(2, "0")}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Tháng sinh"
                      value={draftDate.month}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          birthDate: toIsoDate(draftDate.year, Number(e.target.value), draftDate.day),
                        }))
                      }
                      className="px-2 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                        <option key={m} value={m}>
                          Th {String(m).padStart(2, "0")}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Năm sinh"
                      value={draftDate.year}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          birthDate: toIsoDate(Number(e.target.value), draftDate.month, draftDate.day),
                        }))
                      }
                      className="px-2 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
                    >
                      {Array.from({ length: 87 }, (_, i) => 2026 - i).map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Giờ sinh */}
                <label className="lg:col-span-2 space-y-1">
                  <span className="text-[11px] text-[#A9B2C2]">Giờ sinh</span>
                  <select
                    value={draft.birthHour}
                    onChange={(e) => setDraft((prev) => ({ ...prev, birthHour: e.target.value }))}
                    className="w-full px-2.5 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
                  >
                    <option value="unknown">Chưa rõ giờ</option>
                    {HOUR_BRANCH_OPTIONS.map((opt) => (
                      <option key={opt.branchIndex} value={opt.hourValue}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Giới tính */}
                <div className="lg:col-span-2 space-y-1">
                  <span className="text-[11px] text-[#A9B2C2] block">Giới tính</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(["Nữ", "Nam"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setDraft((prev) => ({ ...prev, gender: g }))}
                        className={`py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          draft.gender === g
                            ? "bg-[#1F273B] text-[#C8A25A] border-[#C8A25A]"
                            : "bg-[#0B0E14] text-[#A9B2C2] border-white/15 hover:text-[#F3EFE6]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Explicit Confirm / Lookup Button */}
                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className={`w-full py-2.5 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      hasPendingChanges
                        ? "bg-[#C8A25A] text-[#0B0E14] hover:bg-[#d8b46d] shadow-[0_0_18px_rgba(200,162,90,0.35)]"
                        : "bg-[#C8A25A]/85 text-[#0B0E14] hover:bg-[#C8A25A]"
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" />
                    Xác Nhận &amp; Tra Cứu
                  </button>
                </div>
              </div>
            </form>
          )}
        </section>

        {/* Active Studio Panel */}
        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
        >
          {activeTab === "bazi" && (
            <BaziStudio
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
              onNavigateStudio={handleSwitchTab}
              onAskAi={handleOpenAi}
            />
          )}
          {activeTab === "fortune" && (
            <DailyFortuneStudio
              profile={profile}
              onSaveReading={handleSaveReading}
              onAskAi={handleOpenAi}
            />
          )}
          {activeTab === "scan" && (
            <PalmFaceScanner
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
            />
          )}
          {activeTab === "tarot" && (
            <TarotStudio
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
            />
          )}
          {activeTab === "numerology" && (
            <NumerologyStudio
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
            />
          )}
          {activeTab === "zodiac" && (
            <ZodiacStudio
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
            />
          )}
          {activeTab === "iching" && (
            <IChingStudio
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onSaveReading={handleSaveReading}
            />
          )}
        </div>
      </main>

      {/* Minimal Quiet Footer */}
      <footer className="border-t border-white/8 bg-[#0B0E14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A9B2C2]">
          <p>
            <strong className="font-serif text-[#F3EFE6]">Thiên Cơ Các</strong> — Dữ liệu ngày sinh
            và ảnh của bạn được xử lý cục bộ ngay trên trình duyệt, không lưu lên máy chủ.
          </p>
          <p className="text-[11px] text-[#A9B2C2]/75">
            Nội dung mang tính chiêm nghiệm &amp; truyền năng lượng tích cực mỗi ngày.
          </p>
        </div>
      </footer>

      <AiAdvisorDrawer
        open={aiOpen}
        profile={profile}
        initialPrompt={aiPrompt}
        onClose={() => setAiOpen(false)}
      />

      <ArchiveDrawer
        open={drawerOpen}
        readings={savedReadings}
        onClose={() => setDrawerOpen(false)}
        onDelete={handleDeleteReading}
        onClearAll={handleClearReadings}
      />
    </div>
  );
}
