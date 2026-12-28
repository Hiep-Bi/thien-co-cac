import React, { Suspense, lazy, useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Cookie,
  Compass,
  Hand,
  Layers,
  Hash,
  Sun,
  CircleDot,
  Bookmark,
  ArrowLeft,
  ArrowRight,
  User,
  Check,
  Home,
} from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "./types/divination";
import ProfileModal from "./components/ProfileModal";
import Celestial3DBackground from "./components/Celestial3DBackground";
import ArmillarySphere3D from "./components/ArmillarySphere3D";
import Tilt3DCard from "./components/Tilt3DCard";
import { calculateBaziChart } from "./utils/bazi";
import { calculateNumerology } from "./utils/numerology";
import { findZodiacByDate } from "./data/zodiacSigns";
import { getTodayWeekdayFortune } from "./data/dailyFortunes";

// Route-level code splitting so initial mobile 4G/5G load stays lightning fast
const BaziStudio = lazy(() => import("./components/BaziStudio"));
const DailyFortuneStudio = lazy(() => import("./components/DailyFortuneStudio"));
const PalmFaceScanner = lazy(() => import("./components/PalmFaceScanner"));
const TarotStudio = lazy(() => import("./components/TarotStudio"));
const NumerologyStudio = lazy(() => import("./components/NumerologyStudio"));
const ZodiacStudio = lazy(() => import("./components/ZodiacStudio"));
const IChingStudio = lazy(() => import("./components/IChingStudio"));
const ArchiveDrawer = lazy(() => import("./components/ArchiveDrawer"));
const AiAdvisorDrawer = lazy(() => import("./components/AiAdvisorDrawer"));

function StudioLoadingFallback() {
  return (
    <div className="mystic-glass rounded-3xl border border-white/10 p-10 text-center space-y-3 animate-pulse">
      <div className="w-10 h-10 rounded-full bg-[#C8A25A]/20 border border-[#C8A25A]/40 mx-auto flex items-center justify-center text-[#C8A25A] font-serif">
        天
      </div>
      <p className="text-sm text-[#A9B2C2]">Đang mở không gian luận giải...</p>
    </div>
  );
}

const STORAGE_KEY = "thien_co_cac_readings_v1";
const PROFILE_STORAGE_KEY = "thien_co_cac_profile_v2";

const DEFAULT_PROFILE: UserBirthProfile = {
  fullName: "",
  birthDate: "",
  birthHour: "unknown",
  birthMinute: "00",
  gender: "Nữ",
};

const STUDIO_META: Record<
  Exclude<StudioTab, "home">,
  {
    title: string;
    shortDesc: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  bazi: {
    title: "Lá Số Bát Tự",
    shortDesc: "Xem Mệnh, Can Chi, Nhật Chủ theo giờ sinh & Tiền – Trung – Hậu vận",
    icon: Compass,
  },
  fortune: {
    title: "Lắc Quẻ Mở Vận",
    shortDesc: "Lắc ống xăm rớt quẻ vui mỗi ngày & khắc câu chúc lên bánh",
    icon: Cookie,
  },
  scan: {
    title: "Chỉ Tay & Tướng Mặt",
    shortDesc: "Chụp hoặc tải ảnh bàn tay, khuôn mặt để AI phân tích",
    icon: Hand,
  },
  tarot: {
    title: "Trải Bài Tarot",
    shortDesc: "Rút 1–3 lá từ bộ đủ 78 lá Tarot giải đáp công việc, tình cảm",
    icon: Layers,
  },
  numerology: {
    title: "Thần Số Học",
    shortDesc: "Con Số Chủ Đạo, Biểu Đồ 3×3 & chu kỳ 5 năm tới",
    icon: Hash,
  },
  zodiac: {
    title: "12 Cung Hoàng Đạo",
    shortDesc: "Vận trình hôm nay, tuần này, tháng này & độ hợp 2 cung",
    icon: Sun,
  },
  iching: {
    title: "Gieo Quẻ Kinh Dịch",
    shortDesc: "Gieo 3 đồng xu cổ lập 64 quẻ & lời khuyên tiến thoái",
    icon: CircleDot,
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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
      fullName: profile.fullName,
    });
    const zodiac = profile.birthDate ? findZodiacByDate(profile.birthDate) : null;
    const num =
      profile.fullName.trim() && profile.birthDate
        ? calculateNumerology(profile.fullName, profile.birthDate, 2026)
        : null;
    return { bazi, zodiac, num };
  }, [profile]);

  const todayFortune = useMemo(() => getTodayWeekdayFortune(new Date()), []);

  const handleConfirmProfile = (next: UserBirthProfile) => {
    setProfile(next);
    setToastMsg(`Đã cập nhật hồ sơ cho ${next.fullName}`);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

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

  const navigateTo = (tab: StudioTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentMeta = activeTab !== "home" ? STUDIO_META[activeTab] : null;

  return (
    <div id="top" className="relative min-h-screen bg-[#0B0E14] text-[#F3EFE6] flex flex-col">
      <Celestial3DBackground />

      {/* Ultra-Clean Top Bar — Mobile Touch-Friendly & Safe-Area Aware */}
      <header className="sticky top-0 z-40 bg-[#0B0E14]/85 backdrop-blur-xl border-b border-white/10 safe-top">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
          {activeTab === "home" ? (
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#C8A25A]/15 border border-[#C8A25A]/45 flex items-center justify-center text-[#C8A25A] font-serif font-bold text-sm shrink-0">
                天
              </span>
              <span className="font-serif text-base sm:text-lg font-semibold text-[#F3EFE6] truncate">
                Thiên Cơ Các
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="inline-flex items-center gap-1.5 min-h-[40px] pr-2 text-sm font-medium text-[#D7DDE8] hover:text-[#C8A25A] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Trang chủ</span>
              {currentMeta && (
                <span className="text-[#A9B2C2] hidden sm:inline">
                  / <strong className="text-[#F3EFE6] font-medium">{currentMeta.title}</strong>
                </span>
              )}
            </button>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact Profile Button (opens clean Modal anywhere) */}
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl bg-[#151A26] border border-white/12 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer max-w-[128px] sm:max-w-[220px]"
              title="Đổi người tra cứu"
            >
              <User className="w-3.5 h-3.5 text-[#C8A25A] shrink-0" />
              <span className="truncate">{profile.fullName || "Nhập ngày sinh"}</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenAi()}
              aria-label="Hỏi Cố Vấn AI"
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-3 py-2 rounded-xl bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Hỏi AI</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Hồ sơ đã lưu"
              className="inline-flex items-center justify-center gap-1 min-h-[40px] min-w-[40px] px-2.5 py-2 rounded-xl bg-[#151A26] border border-white/12 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] transition-colors cursor-pointer tabular-nums"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#C8A25A]" />
              {savedReadings.length > 0 && <span>{savedReadings.length}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Toast Confirmation */}
      {toastMsg && (
        <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs font-medium text-emerald-300">
            <Check className="w-3.5 h-3.5" />
            {toastMsg}
          </div>
        </div>
      )}

      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-10">
        {/* HOME HUB — Calm, Spacious, Mystical 3D */}
        {activeTab === "home" ? (
          <div className="space-y-10">
            {/* 1. Mystical 3D Celestial Sphere + Personal Greeting Card */}
            <section className="mystic-glass rounded-3xl border border-[#C8A25A]/35 p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#C8A25A]">
                      {todayFortune.dayLabel} · {todayFortune.vibeTitle}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F3EFE6] leading-snug">
                      {profile.fullName
                        ? `Xin chào, ${profile.fullName}`
                        : "Khám Phá Bản Đồ Vận Mệnh Của Riêng Bạn"}
                    </h1>
                    <p className="text-sm text-[#A9B2C2] leading-relaxed">
                      {liveSummary.bazi
                        ? `${liveSummary.bazi.inputSummary.solarDate} · ${liveSummary.bazi.inputSummary.timeLabel} · ${profile.gender}`
                        : "Nhập họ tên và ngày giờ sinh để tự động lập Bát Tự, Thần Số Học, Hoàng Đạo và AI luận giải."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setProfileModalOpen(true)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        liveSummary.bazi
                          ? "bg-[#0B0E14]/85 border border-[#C8A25A]/45 text-[#F3EFE6] hover:border-[#C8A25A]"
                          : "bg-[#C8A25A] text-[#0B0E14] hover:bg-[#d8b46d] shadow-[0_0_24px_rgba(200,162,90,0.35)]"
                      }`}
                    >
                      {liveSummary.bazi ? "Đổi người tra cứu" : "Nhập ngày giờ sinh"}
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateTo("fortune")}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-semibold text-[#F3EFE6] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors cursor-pointer"
                    >
                      <Cookie className="w-3.5 h-3.5 text-[#C8A25A]" />
                      Lắc quẻ hôm nay
                    </button>
                  </div>
                </div>

                {/* Interactive Draggable 3D Celestial Armillary Sphere */}
                <div className="md:col-span-5 flex justify-center">
                  <ArmillarySphere3D
                    accentElement={liveSummary.bazi?.dayMaster.stem.element || "Thổ"}
                    size={220}
                  />
                </div>
              </div>

              {liveSummary.bazi && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                  <div className="p-3.5 rounded-2xl bg-[#0B0E14]/70 border border-white/8">
                    <p className="text-[11px] text-[#A9B2C2]">Mệnh năm sinh</p>
                    <p className="text-sm font-semibold text-[#F3EFE6] mt-0.5">
                      {liveSummary.bazi.napAmYear.name}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0B0E14]/70 border border-white/8">
                    <p className="text-[11px] text-[#A9B2C2]">Nhật Chủ (Bát Tự)</p>
                    <p className="text-sm font-semibold text-[#C8A25A] mt-0.5">
                      {liveSummary.bazi.dayMaster.stem.name} {liveSummary.bazi.dayMaster.stem.element}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0B0E14]/70 border border-white/8">
                    <p className="text-[11px] text-[#A9B2C2]">Hành nên bổ sung</p>
                    <p className="text-sm font-semibold text-emerald-300 mt-0.5">
                      Hành {liveSummary.bazi.usefulGod.dungThan}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0B0E14]/70 border border-white/8">
                    <p className="text-[11px] text-[#A9B2C2]">Số Chủ Đạo · Cung</p>
                    <p className="text-sm font-semibold text-[#F3EFE6] mt-0.5">
                      Số {liveSummary.num?.lifePath ?? "—"} · {liveSummary.zodiac?.viName ?? "—"}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* 2. Two Primary Featured Experiences with 3D Perspective Tilt */}
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-[#A9B2C2] uppercase tracking-[0.14em]">
                Bắt đầu ngay
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Tilt3DCard
                  onClick={() => navigateTo("bazi")}
                  className="group mystic-glass rounded-2xl border border-white/12 hover:border-[#C8A25A] transition-colors cursor-pointer"
                >
                  <div className="p-6 flex flex-col justify-between gap-5 h-full">
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#C8A25A]/15 border border-[#C8A25A]/35 flex items-center justify-center text-[#C8A25A] shadow-[0_0_18px_rgba(200,162,90,0.2)]">
                        <Compass className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-serif font-semibold text-[#F3EFE6] group-hover:text-[#C8A25A] transition-colors">
                        Xem Lá Số Bát Tự
                      </h3>
                      <p className="text-sm text-[#A9B2C2] leading-relaxed">
                        Đi từng bước rõ ràng: Tứ Trụ → Ngũ Hành &amp; Nghề hợp → Tiền, Trung, Hậu vận → Đại vận 10 năm.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A25A]">
                      Mở lá số từng bước <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard
                  onClick={() => navigateTo("fortune")}
                  className="group mystic-glass rounded-2xl border border-white/12 hover:border-[#C8A25A] transition-colors cursor-pointer"
                >
                  <div className="p-6 flex flex-col justify-between gap-5 h-full">
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#C8A25A]/15 border border-[#C8A25A]/35 flex items-center justify-center text-[#C8A25A] shadow-[0_0_18px_rgba(200,162,90,0.2)]">
                        <Cookie className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-serif font-semibold text-[#F3EFE6] group-hover:text-[#C8A25A] transition-colors">
                        Lắc Quẻ Mở Vận Hôm Nay
                      </h3>
                      <p className="text-sm text-[#A9B2C2] leading-relaxed">
                        Lắc ống xăm rớt quẻ vui cho {todayFortune.dayLabel} ({todayFortune.vibeTitle}), bốc 5 nhóm vận hoặc khắc câu chúc lên bánh.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A25A]">
                      Lắc ống lấy vía vui <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Tilt3DCard>
              </div>
            </section>

            {/* 3. Five Additional Studios — Subtle 3D Tilt Cards */}
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-[#A9B2C2] uppercase tracking-[0.14em]">
                Các bộ môn khác
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {(["scan", "tarot", "numerology", "zodiac", "iching"] as const).map((key) => {
                  const item = STUDIO_META[key];
                  const Icon = item.icon;
                  return (
                    <Tilt3DCard
                      key={key}
                      maxTilt={5}
                      onClick={() => navigateTo(key)}
                      className="group mystic-glass rounded-2xl border border-white/10 hover:border-[#C8A25A]/70 transition-colors cursor-pointer"
                    >
                      <div className="p-4 flex items-start gap-3.5 h-full">
                        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C8A25A] shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <h3 className="text-sm font-semibold text-[#F3EFE6] group-hover:text-[#C8A25A] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#A9B2C2] leading-relaxed">{item.shortDesc}</p>
                        </div>
                      </div>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          /* FOCUSED SINGLE-STUDIO VIEW — Lazy-Loaded & Zero Distractions */
          <Suspense fallback={<StudioLoadingFallback />}>
            {activeTab === "bazi" && (
              <BaziStudio
                profile={profile}
                onOpenProfileModal={() => setProfileModalOpen(true)}
                onSaveReading={handleSaveReading}
                onNavigateStudio={navigateTo}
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
          </Suspense>
        )}
      </main>

      <footer className="relative z-10 border-t border-white/8 bg-[#0B0E14]/80 backdrop-blur-md pb-20 sm:pb-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 text-center text-xs text-[#A9B2C2]/75">
          Thiên Cơ Các · Xử lý cục bộ trên trình duyệt · Chiêm nghiệm &amp; truyền năng lượng tích cực
        </div>
      </footer>

      {/* Mobile Native-App Bottom Thumb Dock (hidden on sm+ desktop) */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0D111A]/92 backdrop-blur-xl border-t border-white/10 safe-bottom"
      >
        <div className="grid grid-cols-4 h-16 px-2">
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
              activeTab === "home" ? "text-[#C8A25A]" : "text-[#A9B2C2]"
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Trang chủ</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo("bazi")}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
              activeTab === "bazi" ? "text-[#C8A25A]" : "text-[#A9B2C2]"
            }`}
          >
            <Compass className="w-5 h-5" />
            <span>Bát Tự</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo("fortune")}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
              activeTab === "fortune" ? "text-[#C8A25A]" : "text-[#A9B2C2]"
            }`}
          >
            <Cookie className="w-5 h-5" />
            <span>Lắc Quẻ</span>
          </button>
          <button
            type="button"
            onClick={() => handleOpenAi()}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
              aiOpen ? "text-[#C8A25A]" : "text-[#A9B2C2]"
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>Hỏi AI</span>
          </button>
        </div>
      </nav>

      <ProfileModal
        open={profileModalOpen}
        profile={profile}
        onConfirm={handleConfirmProfile}
        onClose={() => setProfileModalOpen(false)}
      />

      {aiOpen && (
        <Suspense fallback={null}>
          <AiAdvisorDrawer
            open={aiOpen}
            profile={profile}
            initialPrompt={aiPrompt}
            onClose={() => setAiOpen(false)}
          />
        </Suspense>
      )}

      {drawerOpen && (
        <Suspense fallback={null}>
          <ArchiveDrawer
            open={drawerOpen}
            readings={savedReadings}
            onClose={() => setDrawerOpen(false)}
            onDelete={handleDeleteReading}
            onClearAll={handleClearReadings}
          />
        </Suspense>
      )}
    </div>
  );
}
