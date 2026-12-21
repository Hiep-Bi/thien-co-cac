import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Download, Check, AlertCircle, Cookie, Sparkles } from "lucide-react";
import { SavedReading, StudioTab, UserBirthProfile } from "./types/divination";
import BaziStudio from "./components/BaziStudio";
import DailyFortuneStudio from "./components/DailyFortuneStudio";
import PalmFaceScanner from "./components/PalmFaceScanner";
import TarotStudio from "./components/TarotStudio";
import NumerologyStudio from "./components/NumerologyStudio";
import ZodiacStudio from "./components/ZodiacStudio";
import IChingStudio from "./components/IChingStudio";
import ArchiveDrawer from "./components/ArchiveDrawer";
import { calculateBaziChart } from "./utils/bazi";
import { findZodiacByDate } from "./data/zodiacSigns";
import {
  HF_OPEN_SOURCE_MODEL_ID,
  loadHuggingFaceModel,
  LocalLlmStatus,
} from "./ai/hfLocalLlm";
import heroAltarImg from "./assets/images/hero_celestial_altar_1797582013669.jpg";

const STORAGE_KEY = "thien_co_cac_readings_v1";
const PROFILE_STORAGE_KEY = "thien_co_cac_profile_v1";

const DEFAULT_PROFILE: UserBirthProfile = {
  fullName: "Nguyễn Minh Anh",
  birthDate: "1996-08-15",
  birthHour: "09",
  birthMinute: "30",
  gender: "Nữ",
};

const NAV_ITEMS: Array<{
  id: StudioTab;
  label: string;
  shortDesc: string;
  num: string;
  badge?: string;
}> = [
  {
    id: "bazi",
    label: "Bát Tự",
    shortDesc:
      "Nhập ngày tháng năm & giờ sinh để lập Tứ Trụ, Can Chi, Nhật Chủ, Ngũ Hành, Dụng Thần và Tiền – Trung – Hậu vận.",
    num: "01",
    badge: "Mới",
  },
  {
    id: "fortune",
    label: "Bóc Bánh Mở Vận",
    shortDesc:
      "Mở quẻ vui theo thứ trong tuần, bốc thăm 5 nhóm mở vận và khắc chữ lên bánh quy / thẻ kẹp tải ảnh PNG.",
    num: "02",
    badge: "Vui",
  },
  {
    id: "scan",
    label: "Chỉ Tay & Tướng Mặt",
    shortDesc:
      "Quét 21 điểm bàn tay và 478 điểm khuôn mặt bằng MediaPipe ngay trên trình duyệt, luận Ngũ Hành & Phong Thủy.",
    num: "03",
  },
  {
    id: "tarot",
    label: "Tarot",
    shortDesc:
      "Trải 22 lá Ẩn Chính kết hợp minh triết Đạo Giáo (Vô Vi) và Nho Giáo (Trung Dung – Tu Thân).",
    num: "04",
  },
  {
    id: "numerology",
    label: "Thần Số Học",
    shortDesc:
      "Lập Con Số Chủ Đạo, Biểu Đồ Ngày Sinh 3×3, hướng sự nghiệp và lộ trình 5 năm 2026–2030.",
    num: "05",
  },
  {
    id: "zodiac",
    label: "Hoàng Đạo",
    shortDesc:
      "Dự báo 12 cung hoàng đạo theo ngày, tuần, tháng và luận độ hòa hợp hai chòm sao.",
    num: "06",
  },
  {
    id: "iching",
    label: "Gieo Quẻ",
    shortDesc:
      "Gieo 3 đồng xu cổ lập 64 quẻ Kinh Dịch, phân tích thế Âm Dương và điều hòa Phong Thủy.",
    num: "07",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("bazi");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hfStatus, setHfStatus] = useState<LocalLlmStatus>("idle");
  const [hfProgress, setHfProgress] = useState<number>(0);
  const [hfError, setHfError] = useState<string | null>(null);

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

  const studioRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedReadings));
    } catch {
      // Ignore quota errors
    }
  }, [savedReadings]);

  const liveBaziBadge = useMemo(() => {
    const chart = calculateBaziChart({
      birthDate: profile.birthDate,
      birthHour: profile.birthHour,
      birthMinute: profile.birthMinute,
      gender: profile.gender,
    });
    const zodiac = profile.birthDate ? findZodiacByDate(profile.birthDate) : null;
    if (!chart) return null;
    return {
      canChiYear: chart.pillars.year.canChi,
      napAm: chart.napAmYear.name,
      dayMaster: `${chart.dayMaster.stem.name} ${chart.dayMaster.stem.element}`,
      strength: chart.dayMaster.strengthStatus,
      dungThan: chart.usefulGod.dungThan,
      zodiacName: zodiac?.viName,
    };
  }, [profile]);

  const handleUpdateProfile = (patch: Partial<UserBirthProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const navigateToStudio = (tab: StudioTab) => {
    setActiveTab(tab);
    requestAnimationFrame(() => {
      studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleLoadHfModel = async () => {
    if (hfStatus === "loading" || hfStatus === "ready") return;
    setHfStatus("loading");
    setHfError(null);
    setHfProgress(5);
    try {
      await loadHuggingFaceModel((pct) => {
        setHfProgress(pct);
      });
      setHfStatus("ready");
      setHfProgress(100);
    } catch (err) {
      setHfStatus("error");
      setHfError(
        err instanceof Error
          ? err.message
          : "Không thể tải mô hình Hugging Face trên thiết bị này. Bạn vẫn có thể sử dụng đầy đủ tính năng luận giải cục bộ."
      );
    }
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

  return (
    <div id="top" className="min-h-screen bg-[#0B0E14] text-[#F3EFE6] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0B0E14]/92 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#F3EFE6] whitespace-nowrap shrink-0"
          >
            Thiên Cơ Các
          </a>

          <nav
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#A9B2C2]"
            aria-label="Điều hướng bộ môn huyền học"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToStudio(item.id)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#F3EFE6] border-[#C8A25A]"
                      : "border-transparent hover:text-[#F3EFE6] hover:border-white/30"
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded bg-[#C8A25A]/20 text-[#C8A25A] text-[10px] font-semibold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateToStudio("fortune")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#181D2B] border border-[#C8A25A]/40 text-[#C8A25A] text-xs font-semibold hover:bg-[#C8A25A]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5" />
              Bóc Bánh Hôm Nay
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              {savedReadings.length > 0 ? `Hồ Sơ Lưu (${savedReadings.length})` : "Hồ Sơ Lưu"}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Editorial Hero Section */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Lead */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C8A25A]">
                  Bát Tự Tứ Trụ · Bóc Bánh Mở Vận · Ngũ Hành Âm Dương · AI Cục Bộ
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-serif font-semibold text-[#F3EFE6] leading-[1.12]">
                  Khám Phá Bản Đồ Vận Mệnh &amp; Mở Quẻ Vui Mỗi Ngày
                </h1>

                <p className="text-base text-[#A9B2C2] leading-[1.75] max-w-xl">
                  Nhập ngày giờ sinh một lần để tự động lập <strong className="text-[#F3EFE6]">Bát Tự (Can Chi, Nhật Chủ, Mệnh Nạp Âm, Dụng Thần &amp; Tiền – Trung – Hậu vận)</strong>, đồng bộ sang Thần Số Học, Hoàng Đạo, Chỉ Tay – Tướng Mặt, Tarot Đạo–Nho, Kinh Dịch — và nhớ ghé <strong className="text-[#F3EFE6]">Bóc Bánh Mở Vận</strong> mỗi sáng cho tâm khai sáng, vận lành tự kéo tới!
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => navigateToStudio("bazi")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-sm font-semibold hover:bg-[#d8b46d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Lập Lá Số Bát Tự
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToStudio("fortune")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#181D2B] border border-[#C8A25A]/50 text-[#F3EFE6] text-sm font-semibold hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Cookie className="w-4 h-4 text-[#C8A25A]" />
                    Bóc Bánh Mở Vận
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToStudio("scan")}
                    className="text-sm font-medium text-[#A9B2C2] hover:text-[#C8A25A] underline decoration-white/25 underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Quét Chỉ Tay &amp; Tướng Mặt
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#A9B2C2]">
                <span>Tứ Trụ &amp; Nhật Chủ theo Giờ Sinh</span>
                <span aria-hidden="true">·</span>
                <span>Bóc Bánh &amp; In Tem Quẻ PNG</span>
                <span aria-hidden="true">·</span>
                <span>MediaPipe 21 &amp; 478 Landmarks</span>
                <span aria-hidden="true">·</span>
                <span>100% Miễn Phí Trên Trình Duyệt</span>
              </div>
            </div>

            {/* Right Museum Exhibition Photograph */}
            <figure className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border border-white/10 bg-[#131722]">
                <img
                  src={heroAltarImg}
                  alt="Thiên cầu nghi bằng đồng cổ, bản đồ sao và các lá bài Tarot mạ vàng trên bàn đá đen"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#A9B2C2] mt-3">
                Hình 01 — Thiên cầu nghi cổ, tập bản đồ chiêm tinh và các lá bài Ẩn Chính tại bàn
                luận giải Thiên Cơ Các.
              </figcaption>
            </figure>
          </div>

          {/* Full-Width 7-Discipline Curatorial Index Strip Below Hero */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToStudio(item.id)}
                  className={`text-left group space-y-2 pb-4 border-b transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#C8A25A]"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-[#C8A25A] tabular-nums inline-flex items-center gap-1.5">
                      {item.num}
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-[#C8A25A]/20 text-[9px] font-sans font-semibold uppercase">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-xs transition-colors ${
                        isActive ? "text-[#C8A25A]" : "text-[#A9B2C2] group-hover:text-[#F3EFE6]"
                      }`}
                    >
                      {isActive ? "Đang mở" : "Mở phòng"}
                    </span>
                  </div>
                  <h2 className="text-base font-serif font-semibold text-[#F3EFE6] group-hover:text-[#C8A25A] transition-colors">
                    {item.label}
                  </h2>
                  <p className="text-xs text-[#A9B2C2] leading-relaxed">{item.shortDesc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Divination Studio Workspace */}
        <div
          ref={studioRef}
          id="studio"
          className="scroll-mt-20 border-t border-white/10 bg-[#0D1119]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
            {/* Live Synced Profile Summary Ribbon */}
            {liveBaziBadge && (
              <div className="px-4 py-3 rounded-xl bg-[#131722] border border-[#C8A25A]/25 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#A9B2C2]">
                  <span className="inline-flex items-center gap-1.5 text-[#C8A25A] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Hồ Sơ Đang Đồng Bộ:
                  </span>
                  <span className="text-[#F3EFE6] font-medium">
                    {profile.fullName || "Chưa nhập tên"}
                  </span>
                  <span>·</span>
                  <span>
                    Bản Mệnh: <strong className="text-[#F3EFE6]">{liveBaziBadge.napAm}</strong> ({liveBaziBadge.canChiYear})
                  </span>
                  <span>·</span>
                  <span>
                    Nhật Chủ: <strong className="text-[#C8A25A]">{liveBaziBadge.dayMaster}</strong> ({liveBaziBadge.strength})
                  </span>
                  <span>·</span>
                  <span>
                    Dụng Thần: <strong className="text-emerald-300">{liveBaziBadge.dungThan}</strong>
                  </span>
                  {liveBaziBadge.zodiacName && (
                    <>
                      <span>·</span>
                      <span>Cung: {liveBaziBadge.zodiacName}</span>
                    </>
                  )}
                </div>

                {activeTab !== "bazi" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("bazi")}
                    className="text-[#C8A25A] hover:underline font-medium whitespace-nowrap cursor-pointer"
                  >
                    Đổi ngày giờ sinh / Xem Bát Tự →
                  </button>
                )}
              </div>
            )}

            {/* Open-Source Hugging Face In-Browser LLM Activation Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="space-y-1">
                <p className="text-xs text-[#C8A25A]">
                  Công Nghệ Mã Nguồn Mở Cục Bộ · Không Dùng API Key Cá Nhân
                </p>
                <p className="text-sm text-[#A9B2C2]">
                  Hệ lập lá số Bát Tự, MediaPipe Vision &amp; tri thức Ngũ Hành đang hoạt động sẵn.
                  Bạn có thể bật thêm mô hình ngôn ngữ Hugging Face{" "}
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {HF_OPEN_SOURCE_MODEL_ID}
                  </span>{" "}
                  chạy trực tiếp trên trình duyệt (miễn phí 100%).
                </p>
                {hfError && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-amber-300 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {hfError}
                  </p>
                )}
              </div>

              <div className="shrink-0">
                {hfStatus === "ready" ? (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C8A25A]/50 text-xs font-medium text-[#C8A25A] whitespace-nowrap">
                    <Check className="w-4 h-4" />
                    AI Qwen 2.5 (Hugging Face) Đã Sẵn Sàng
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={hfStatus === "loading"}
                    onClick={handleLoadHfModel}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181D2B] border border-white/15 text-xs font-medium text-[#F3EFE6] hover:border-[#C8A25A] disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C8A25A]" />
                    {hfStatus === "loading"
                      ? `Đang tải Qwen 2.5 từ Hugging Face (${hfProgress}%)...`
                      : "Kích Hoạt AI Qwen 2.5 (Hugging Face)"}
                  </button>
                )}
              </div>
            </div>

            {/* Quick Studio Switcher Tabs (always visible for effortless switching) */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-2"
              role="tablist"
              aria-label="Chuyển đổi bộ môn"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#C8A25A] text-[#0B0E14] font-semibold"
                        : "bg-[#131722] text-[#A9B2C2] border border-white/10 hover:text-[#F3EFE6] hover:border-white/25"
                    }`}
                  >
                    {item.num}. {item.label}
                  </button>
                );
              })}
            </div>

            {activeTab === "bazi" && (
              <BaziStudio
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                onSaveReading={handleSaveReading}
                onNavigateStudio={navigateToStudio}
              />
            )}
            {activeTab === "fortune" && (
              <DailyFortuneStudio profile={profile} onSaveReading={handleSaveReading} />
            )}
            {activeTab === "scan" && (
              <PalmFaceScanner
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                onSaveReading={handleSaveReading}
              />
            )}
            {activeTab === "tarot" && <TarotStudio onSaveReading={handleSaveReading} />}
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
            {activeTab === "iching" && <IChingStudio onSaveReading={handleSaveReading} />}
          </div>
        </div>
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-white/10 bg-[#0B0E14]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#A9B2C2]">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-serif text-sm text-[#F3EFE6]">Thiên Cơ Các</p>
            <p className="leading-relaxed">
              Vận hành 100% cục bộ trên trình duyệt bằng hệ tính Bát Tự Tứ Trụ, MediaPipe Vision và
              Hugging Face Transformers.js — ảnh và ngày giờ sinh của bạn không bao giờ bị gửi lên
              máy chủ bên thứ ba. Nội dung mang tính chiêm nghiệm văn hóa và truyền năng lượng tích
              cực mỗi ngày.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToStudio(item.id)}
                className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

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
