import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Send,
  Sparkles,
  Settings,
  Check,
  KeyRound,
  Cpu,
  AlertCircle,
} from "lucide-react";
import { UserBirthProfile } from "../types/divination";
import {
  askThienCoAdvisor,
  buildAdvisorContext,
  getSavedGeminiKey,
  saveGeminiKey,
} from "../ai/aiAdvisor";
import {
  HF_OPEN_SOURCE_MODEL_ID,
  isLocalLlmReady,
  loadHuggingFaceModel,
  LocalLlmStatus,
} from "../ai/hfLocalLlm";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  engineLabel?: string;
}

interface AiAdvisorDrawerProps {
  open: boolean;
  profile: UserBirthProfile;
  initialPrompt?: string | null;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  "Mệnh của mình thực sự là hành gì, hợp màu & hướng nào?",
  "Tiền vận, trung vận, hậu vận giai đoạn nào sáng nhất?",
  "Công việc & kinh doanh hợp với lá số của mình?",
  "Mình với người sinh năm 1999 có hợp nhau không?",
  "Mua xe / bố trí bàn làm việc hợp màu và hướng nào?",
  "Năm 2026 & 2027 vận trình mình ra sao?",
];

function renderFormattedText(text: string) {
  return text.split("\n").map((line, i) => {
    const segments = line.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={i} className={i > 0 ? "mt-1.5" : ""}>
        {segments.map((seg, j) =>
          seg.startsWith("**") && seg.endsWith("**") ? (
            <strong key={j} className="text-[#F3EFE6] font-semibold">
              {seg.slice(2, -2)}
            </strong>
          ) : (
            <React.Fragment key={j}>{seg}</React.Fragment>
          )
        )}
      </p>
    );
  });
}

export default function AiAdvisorDrawer({
  open,
  profile,
  initialPrompt,
  onClose,
}: AiAdvisorDrawerProps) {
  const ctx = buildAdvisorContext(profile);
  const buildWelcomeText = (name: string) =>
    `Chào **${name.trim() || "bạn"}**! Bạn có thể hỏi về **mệnh, nghề hợp, hợp tuổi (vd: sinh năm 1999), mua xe/chọn màu, số may mắn, từng năm 2026–2030, tình duyên, sức khỏe**… hoặc bấm biểu tượng ⚙️ để bật **LLM mã nguồn mở Qwen2.5 miễn phí** chạy ngay trên trình duyệt!`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      engineLabel: "Cố Vấn Thiên Cơ AI",
      text: buildWelcomeText(profile.fullName),
    },
  ]);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === "welcome" ? { ...m, text: buildWelcomeText(profile.fullName) } : m
      )
    );
  }, [profile.fullName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [geminiKey, setGeminiKey] = useState(() => getSavedGeminiKey());
  const [keySavedNotice, setKeySavedNotice] = useState(false);

  const [llmStatus, setLlmStatus] = useState<LocalLlmStatus>(() =>
    isLocalLlmReady() ? "ready" : "idle"
  );
  const [llmProgress, setLlmProgress] = useState<number>(0);
  const [llmError, setLlmError] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement | null>(null);
  const lastInitialRef = useRef<string | null>(null);

  const sendQuestion = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const { answer, engineLabel } = await askThienCoAdvisor(trimmed, profile);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: answer,
          engineLabel,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && initialPrompt && initialPrompt !== lastInitialRef.current) {
      lastInitialRef.current = initialPrompt;
      void sendQuestion(initialPrompt);
    }
  }, [open, initialPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!open) return null;

  const handleSaveKey = () => {
    saveGeminiKey(geminiKey);
    setKeySavedNotice(true);
    window.setTimeout(() => setKeySavedNotice(false), 2000);
  };

  const handleLoadOpenSourceLlm = async () => {
    if (llmStatus === "loading" || llmStatus === "ready") return;
    setLlmStatus("loading");
    setLlmError(null);
    setLlmProgress(5);
    try {
      await loadHuggingFaceModel((pct) => setLlmProgress(pct));
      setLlmStatus("ready");
      setLlmProgress(100);
    } catch (err) {
      setLlmStatus("error");
      setLlmError(
        err instanceof Error
          ? err.message
          : "Thiết bị chưa hỗ trợ tải model lớn. Bạn vẫn dùng đầy đủ Cố Vấn Thiên Cơ cục bộ!"
      );
    }
  };

  const activeEngineBadge = geminiKey
    ? "Gemini 2.0 Flash"
    : llmStatus === "ready"
      ? "Qwen2.5 Open-Source"
      : "Cố Vấn Cục Bộ (Tức Thì)";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Hỏi Cố Vấn AI Thiên Cơ Các"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-lg bg-[#0E121B] border-l border-white/10 h-[100dvh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-serif font-semibold text-[#F3EFE6] inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C8A25A]" />
                Hỏi Cố Vấn AI
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#C8A25A]/15 border border-[#C8A25A]/35 text-[10px] font-semibold text-[#C8A25A] whitespace-nowrap">
                {activeEngineBadge}
              </span>
            </div>
            <p className="text-xs text-[#A9B2C2] truncate mt-0.5">
              {ctx.bazi
                ? `${profile.fullName || "Bạn"} · Nhật Chủ ${ctx.bazi.dayMaster.stem.name} ${ctx.bazi.dayMaster.stem.element} · Dụng Thần ${ctx.bazi.usefulGod.dungThan}`
                : "Chưa nhập ngày sinh — bấm Nhập ngày sinh để cá nhân hóa"}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              title="Chọn AI Engine (Open-Source Qwen2.5 hoặc Gemini API)"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                showSettings
                  ? "bg-[#C8A25A]/20 text-[#C8A25A]"
                  : "text-[#A9B2C2] hover:text-[#F3EFE6] hover:bg-white/5"
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hộp thoại AI"
              className="p-2 rounded-lg text-[#A9B2C2] hover:text-[#F3EFE6] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Engine Settings Panel (Open-Source Qwen2.5 OR Gemini Key) */}
        {showSettings && (
          <div className="px-5 py-4 bg-[#131722] border-b border-white/10 space-y-4">
            {/* Option A: Free In-Browser Open-Source LLM (No Key) */}
            <div className="space-y-2 pb-3 border-b border-white/10">
              <p className="text-xs font-semibold text-[#C8A25A] inline-flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Open-Source LLM chạy trên trình duyệt (Miễn phí · Không cần key)
              </p>
              <p className="text-[11px] text-[#A9B2C2] leading-relaxed">
                Tải mô hình mã nguồn mở <span className="font-mono text-[#F3EFE6]">{HF_OPEN_SOURCE_MODEL_ID}</span> chạy trực tiếp bằng WebGPU/WASM để trả lời câu hỏi tự do hoàn toàn offline sau khi tải.
              </p>
              {llmStatus === "ready" ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                  <Check className="w-3.5 h-3.5" />
                  Qwen2.5 Open-Source đã sẵn sàng!
                </span>
              ) : (
                <button
                  type="button"
                  disabled={llmStatus === "loading"}
                  onClick={() => void handleLoadOpenSourceLlm()}
                  className="px-3.5 py-2 rounded-lg bg-[#1A2030] border border-[#C8A25A]/45 text-xs font-semibold text-[#F3EFE6] hover:border-[#C8A25A] disabled:opacity-70 transition-colors cursor-pointer tabular-nums"
                >
                  {llmStatus === "loading"
                    ? `Đang tải Qwen2.5 (${llmProgress}%)...`
                    : "Bật Open-Source LLM Qwen2.5 (~350 MB)"}
                </button>
              )}
              {llmError && (
                <p className="text-[11px] text-amber-300 inline-flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  {llmError}
                </p>
              )}
            </div>

            {/* Option B: Optional Gemini API Key */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#C8A25A] inline-flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                Hoặc gắn Gemini API Key miễn phí (mạnh nhất, không cần tải)
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="Dán AIza... (chỉ lưu trên trình duyệt của bạn)"
                  className="flex-1 px-3 py-2 rounded-lg bg-[#0B0E14] border border-white/15 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#C8A25A]"
                />
                <button
                  type="button"
                  onClick={handleSaveKey}
                  className="px-3.5 py-2 rounded-lg bg-[#C8A25A] text-[#0B0E14] text-xs font-semibold hover:bg-[#d8b46d] transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  {keySavedNotice ? <Check className="w-3.5 h-3.5" /> : "Lưu"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#C8A25A] text-[#0B0E14] font-medium"
                    : "bg-[#151A26] border border-white/10 text-[#D7DDE8]"
                }`}
              >
                {msg.role === "assistant" && msg.engineLabel && (
                  <p className="text-[10px] uppercase tracking-wider text-[#C8A25A] mb-1.5 font-semibold">
                    {msg.engineLabel}
                  </p>
                )}
                {msg.role === "user" ? msg.text : renderFormattedText(msg.text)}
              </div>
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#151A26] border border-white/10 text-xs text-[#C8A25A]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Đang luận giải theo lá số của bạn...
            </div>
          )}

          {/* Quick 1-tap question chips */}
          <div className="pt-2 space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-[#A9B2C2]">
              Chọn nhanh câu hỏi:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendQuestion(prompt)}
                  className="text-left px-3 py-1.5 rounded-full bg-[#131722] border border-white/15 text-xs text-[#E5E9F0] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div ref={endRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/10 bg-[#0B0E14] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi hợp tuổi 1999, mua xe màu gì, năm 2027..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#131722] border border-white/15 text-sm text-[#F3EFE6] placeholder:text-[#A9B2C2]/60 focus:outline-none focus:border-[#C8A25A]"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Gửi câu hỏi"
            className="p-2.5 rounded-xl bg-[#C8A25A] text-[#0B0E14] hover:bg-[#d8b46d] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
