import React, { useEffect, useMemo, useState } from "react";
import { X, Search, User } from "lucide-react";
import { UserBirthProfile } from "../types/divination";
import { HOUR_BRANCH_OPTIONS } from "../utils/bazi";

interface ProfileModalProps {
  open: boolean;
  profile: UserBirthProfile;
  onConfirm: (next: UserBirthProfile) => void;
  onClose: () => void;
}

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
  const safeDay = Math.min(Math.max(1, day), daysInMonth(year, month));
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(
    safeDay
  ).padStart(2, "0")}`;
}

export default function ProfileModal({
  open,
  profile,
  onConfirm,
  onClose,
}: ProfileModalProps) {
  const [draft, setDraft] = useState<UserBirthProfile>(profile);

  useEffect(() => {
    if (open) {
      setDraft({
        ...profile,
        birthDate: profile.birthDate || "1998-01-01",
      });
    }
  }, [open, profile]);

  const dateParts = useMemo(() => parseDateParts(draft.birthDate), [draft.birthDate]);
  const maxDay = useMemo(
    () => daysInMonth(dateParts.year, dateParts.month),
    [dateParts.year, dateParts.month]
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      ...draft,
      fullName: draft.fullName.trim() || "Bạn",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nhập thông tin tra cứu"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#121622] border border-white/15 p-5 sm:p-6 space-y-5 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl font-serif font-semibold text-[#F3EFE6] inline-flex items-center gap-2">
              <User className="w-5 h-5 text-[#C8A25A]" />
              Thông Tin Người Tra Cứu
            </h2>
            <p className="text-xs text-[#A9B2C2]">
              Nhập 1 lần — tự đồng bộ cho Bát Tự, Thần Số Học, Hoàng Đạo và AI.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-lg text-[#A9B2C2] hover:text-[#F3EFE6] hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#D7DDE8]">Họ và tên</span>
            <input
              type="text"
              value={draft.fullName}
              onChange={(e) => setDraft((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="Nhập họ tên của bạn..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
            />
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#D7DDE8] block">
              Ngày / Tháng / Năm sinh (Dương lịch)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <select
                aria-label="Ngày sinh"
                value={dateParts.day}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    birthDate: toIsoDate(dateParts.year, dateParts.month, Number(e.target.value)),
                  }))
                }
                className="px-3 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
              >
                {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    Ngày {String(d).padStart(2, "0")}
                  </option>
                ))}
              </select>

              <select
                aria-label="Tháng sinh"
                value={dateParts.month}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    birthDate: toIsoDate(dateParts.year, Number(e.target.value), dateParts.day),
                  }))
                }
                className="px-3 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    Tháng {String(m).padStart(2, "0")}
                  </option>
                ))}
              </select>

              <select
                aria-label="Năm sinh"
                value={dateParts.year}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    birthDate: toIsoDate(Number(e.target.value), dateParts.month, dateParts.day),
                  }))
                }
                className="px-3 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A] tabular-nums"
              >
                {Array.from({ length: 87 }, (_, i) => 2026 - i).map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#D7DDE8]">Giờ sinh (12 Canh Giờ)</span>
            <select
              value={draft.birthHour}
              onChange={(e) => setDraft((p) => ({ ...p, birthHour: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-sm text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
            >
              <option value="unknown">Chưa rõ giờ sinh</option>
              {HOUR_BRANCH_OPTIONS.map((opt) => (
                <option key={opt.branchIndex} value={opt.hourValue}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#D7DDE8] block">Giới tính</span>
            <div className="grid grid-cols-2 gap-2">
              {(["Nữ", "Nam"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setDraft((p) => ({ ...p, gender: g }))}
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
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
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#C8A25A] text-[#0B0E14] text-sm font-semibold hover:bg-[#d8b46d] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Search className="w-4 h-4" />
          Xác Nhận &amp; Tra Cứu
        </button>
      </form>
    </div>
  );
}
