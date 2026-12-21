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
  { id: "fortune", label: "Bóc Bánh Mở Vận", hint: "Quẻ vui theo ngày", icon: Cookie },
  { id: "scan", label: "Chỉ Tay & Tướng", hint: "Quét ảnh AI", icon: Hand },
  { id: "tarot", label: "Tarot", hint: "Trải bài Đạo – Nho", icon: Layers },
  { id: "numerology", label: "Thần Số Học", hint: "Số Chủ Đạo & 3×3", icon: Hash },
  { id: "zodiac", label: "Hoàng Đạo", hint: "12 Cung sao", icon: Sun },
  { id: "iching", label: "Gieo Quẻ", hint: "64 Quẻ Kinh Dịch", icon: CircleDot },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("bazi");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | null>(null);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);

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

  const handleUpdateProfile = (patch: Partial<UserBirthProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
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
                Bát Tự · Bóc Bánh Mở Vận · Trợ Lý AI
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

        {/* Single Unified Navigation Strip — The ONLY tab menu on the entire page */}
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
        {/* Compact Synced Birth Profile Bar (1 place to edit for all 7 modules) */}
        <section className="rounded-2xl bg-[#131722] border border-white/10 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#F3EFE6]">
                  {profile.fullName || "Chưa nhập họ tên"}
                </span>
                <span className="text-[#A9B2C2] font-mono tabular-nums">
                  {liveSummary.bazi
                    ? `${liveSummary.bazi.inputSummary.solarDate} · ${liveSummary.bazi.inputSummary.timeLabel} · ${profile.gender}`
                    : profile.birthDate}
                </span>
              </div>

              {liveSummary.bazi && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#F3EFE6]">
                    Mệnh: <strong className="text-[#C8A25A]">{liveSummary.bazi.napAmYear.name}</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#F3EFE6]">
                    Nhật Chủ:{" "}
                    <strong className="text-[#C8A25A]">
                      {liveSummary.bazi.dayMaster.stem.name} {liveSummary.bazi.dayMaster.stem.element}
                    </strong>{" "}
                    ({liveSummary.bazi.dayMaster.strengthStatus})
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
                    Dụng Thần: <strong>{liveSummary.bazi.usefulGod.dungThan}</strong>
                  </span>
                  {liveSummary.num && (
                    <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#A9B2C2]">
                      Số Chủ Đạo: <strong className="text-[#F3EFE6]">{liveSummary.num.lifePath}</strong>
                    </span>
                  )}
                  {liveSummary.zodiac && (
                    <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#A9B2C2]">
                      Cung: <strong className="text-[#F3EFE6]">{liveSummary.zodiac.viName}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setProfileEditorOpen((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A2030] border border-[#C8A25A]/40 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors shrink-0 cursor-pointer"
            >
              {profileEditorOpen ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Thu gọn
                </>
              ) : (
                <>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A25A]" />
                  Nhập ngày giờ sinh của bạn
                </>
              )}
            </button>
          </div>

          {profileEditorOpen && (
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              <label className="lg:col-span-3 space-y-1">
                <span className="text-[11px] text-[#A9B2C2]">Họ và tên</span>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => handleUpdateProfile({ fullName: e.target.value })}
                  placeholder="VD: Nguyễn Minh Anh"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
                />
              </label>

              <label className="lg:col-span-3 space-y-1">
                <span className="text-[11px] text-[#A9B2C2]">Ngày sinh (Dương lịch)</span>
                <input
                  type="date"
                  value={profile.birthDate}
                  onChange={(e) => handleUpdateProfile({ birthDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
                />
              </label>

              <label className="lg:col-span-3 space-y-1">
                <span className="text-[11px] text-[#A9B2C2]">Giờ sinh (để tính đúng Bát Tự)</span>
                <select
                  value={profile.birthHour}
                  onChange={(e) => handleUpdateProfile({ birthHour: e.target.value })}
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
                <span className="text-[11px] text-[#A9B2C2]">Phút</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  disabled={profile.birthHour === "unknown"}
                  value={profile.birthMinute}
                  onChange={(e) =>
                    handleUpdateProfile({
                      birthMinute: String(
                        Math.max(0, Math.min(59, Number(e.target.value) || 0))
                      ).padStart(2, "0"),
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] disabled:opacity-40 focus:outline-none focus:border-[#C8A25A] tabular-nums"
                />
              </label>

              <div className="lg:col-span-2 space-y-1">
                <span className="text-[11px] text-[#A9B2C2] block">Giới tính</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["Nữ", "Nam"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleUpdateProfile({ gender: g })}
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
