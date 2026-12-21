import { UserBirthProfile } from "../types/divination";
import { BaziAnalysisResult, calculateBaziChart } from "../utils/bazi";
import { calculateNumerology } from "../utils/numerology";
import { findZodiacByDate } from "../data/zodiacSigns";
import { getTodayWeekdayFortune } from "../data/dailyFortunes";
import { generateHuggingFaceCommentary, isLocalLlmReady } from "./hfLocalLlm";

const GEMINI_KEY_STORAGE = "thien_co_cac_gemini_key_v1";

export function getSavedGeminiKey(): string {
  try {
    return localStorage.getItem(GEMINI_KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

export function saveGeminiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(GEMINI_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
  } catch {
    // ignore
  }
}

export interface AdvisorContext {
  profile: UserBirthProfile;
  bazi: BaziAnalysisResult | null;
  lifePath: number | null;
  personalYear: number | null;
  zodiacName: string | null;
  age: number | null;
}

export function buildAdvisorContext(profile: UserBirthProfile): AdvisorContext {
  const bazi = calculateBaziChart({
    birthDate: profile.birthDate,
    birthHour: profile.birthHour,
    birthMinute: profile.birthMinute,
    gender: profile.gender,
  });
  const num =
    profile.fullName.trim() && profile.birthDate
      ? calculateNumerology(profile.fullName, profile.birthDate, 2026)
      : null;
  const zodiac = profile.birthDate ? findZodiacByDate(profile.birthDate) : null;
  const birthYear = Number(profile.birthDate.split("-")[0]);
  const age = Number.isInteger(birthYear) && birthYear > 1900 ? 2026 - birthYear : null;

  return {
    profile,
    bazi,
    lifePath: num?.lifePath ?? null,
    personalYear: num?.personalYear ?? null,
    zodiacName: zodiac?.viName ?? null,
    age,
  };
}

function buildContextPrompt(ctx: AdvisorContext): string {
  const { profile, bazi, lifePath, personalYear, zodiacName, age } = ctx;
  const today = getTodayWeekdayFortune(new Date());
  const parts: string[] = [
    `Tên: ${profile.fullName || "Người dùng"} (${profile.gender}${age ? `, ${age} tuổi` : ""})`,
    `Ngày sinh: ${profile.birthDate || "chưa rõ"}, Giờ sinh: ${
      profile.birthHour === "unknown" ? "chưa rõ" : `${profile.birthHour}:${profile.birthMinute}`
    }`,
  ];
  if (bazi) {
    parts.push(
      `Tứ Trụ: Năm ${bazi.pillars.year.canChi} · Tháng ${bazi.pillars.month.canChi} · Ngày ${bazi.pillars.day.canChi}${
        bazi.pillars.hour ? ` · Giờ ${bazi.pillars.hour.canChi}` : ""
      }`,
      `Mệnh Nạp Âm: ${bazi.napAmYear.name} (${bazi.napAmYear.element})`,
      `Nhật Chủ: ${bazi.dayMaster.stem.name} ${bazi.dayMaster.stem.element} (${bazi.dayMaster.strengthStatus}, ${bazi.dayMaster.seasonSupport})`,
      `Dụng Thần: ${bazi.usefulGod.dungThan}, Hỷ Thần: ${bazi.usefulGod.hyThan}, Kỵ Thần: ${bazi.usefulGod.kyThan}`,
      `Màu hợp: ${bazi.usefulGod.luckyColors}; Hướng hợp: ${bazi.usefulGod.luckyDirections}`,
      `Tiền vận: ${bazi.lifeStages.tienVan.ratingLabel}; Trung vận: ${bazi.lifeStages.trungVan.ratingLabel}; Hậu vận: ${bazi.lifeStages.hauVan.ratingLabel}`
    );
  }
  if (lifePath) parts.push(`Thần Số Học: Số Chủ Đạo ${lifePath}, Năm Cá Nhân 2026 là ${personalYear}`);
  if (zodiacName) parts.push(`Cung Hoàng Đạo: ${zodiacName}`);
  parts.push(`Quẻ vui hôm nay (${today.dayLabel} – ${today.vibeTitle}): "${today.featuredQuote}"`);
  return parts.join("\n");
}

async function callGeminiDirect(apiKey: string, question: string, ctxPrompt: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Bạn là Cố Vấn AI thân thiện, thực tế, dễ hiểu tại Thiên Cơ Các. Trả lời bằng tiếng Việt gần gũi, rõ ràng, gạch đầu dòng gọn, không dùng từ ngữ khó hiểu quá mức và không mê tín cực đoan.\n\nHồ sơ người hỏi:\n${ctxPrompt}\n\nCâu hỏi của người dùng:\n${question}`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.75,
        maxOutputTokens: 520,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API lỗi (${res.status}). Hãy kiểm tra lại API key.`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Không nhận được phản hồi từ Gemini.");
  return text.trim();
}

function synthesizeLocalAdvisorAnswer(question: string, ctx: AdvisorContext): string {
  const q = question.toLowerCase();
  const name = ctx.profile.fullName.trim() || "bạn";
  const bazi = ctx.bazi;
  const today = getTodayWeekdayFortune(new Date());

  if (!bazi) {
    return `Mình chưa thấy ngày sinh của ${name}. Bạn chỉ cần bấm nút **"Sửa ngày giờ sinh"** ở thanh trên cùng, nhập ngày tháng năm & giờ sinh là mình giải mã ngay Bát Tự, Nhật Chủ, Tiền–Trung–Hậu vận cho bạn nhé!`;
  }

  const dm = bazi.dayMaster.stem;
  const currentDaYun =
    ctx.age !== null
      ? bazi.daYunCycles.find((c) => ctx.age! >= c.startAge && ctx.age! <= c.endAge) ||
        bazi.daYunCycles[2]
      : bazi.daYunCycles[2];
  const bestDaYun =
    bazi.daYunCycles.find((c) => c.favorability === "Cát Vận") || bazi.daYunCycles[3];

  // Intent 1: Mệnh / Ngũ hành / Giờ sinh / Màu sắc / Hướng
  if (
    /mệnh|mạng|ngũ hành|nhật chủ|dụng thần|giờ sinh|màu|hướng|thiếu hành|kim|mộc|thủy|hỏa|thổ/.test(
      q
    )
  ) {
    return [
      `Chào **${name}**, mình giải thích cực dễ hiểu về mệnh của bạn nè:`,
      `• **Mệnh năm sinh (Nạp Âm):** **${bazi.napAmYear.name}** (hành ${bazi.napAmYear.element}) — đây là "tính cách nền" khi sinh năm ${bazi.pillars.year.canChi}.`,
      `• **Nhật Chủ (Mệnh thật trong Bát Tự):** **${dm.name} ${dm.element}** (${dm.yinYang} · ${bazi.dayMaster.strengthStatus}). ${
        bazi.inputSummary.hasExactHour
          ? `Vì bạn đã nhập đủ giờ sinh (${bazi.inputSummary.timeLabel}), hệ thống tính đủ cả 8 chữ Tứ Trụ.`
          : `Hiện bạn chưa nhập giờ sinh nên mới tính 6/8 chữ — thêm giờ sinh sẽ chốt chuẩn hơn nữa!`
      }`,
      `• **Hành bạn cần bổ sung nhất (Dụng Thần):** **${bazi.usefulGod.dungThan}** (phụ trợ: **${bazi.usefulGod.hyThan}**). ${
        bazi.missingElements.length > 0
          ? `Lá số đang thiếu hành: ${bazi.missingElements.join(", ")}.`
          : "Ngũ hành tương đối đủ 5 hành."
      }`,
      `• **Ứng dụng ngay:** Ưu tiên màu **${bazi.usefulGod.luckyColors}**, hướng **${bazi.usefulGod.luckyDirections}** (${bazi.kuaInfo.group}).`,
    ].join("\n");
  }

  // Intent 2: Tiền / Trung / Hậu vận / Đại vận / Tương lai
  if (/tiền vận|trung vận|hậu vận|đại vận|tương lai|tuổi nào|khi nào|2026|2027|năm nay/.test(q)) {
    return [
      `Nhìn tổng thể 3 chặng cuộc đời của **${name}** (Nhật Chủ **${dm.name} ${dm.element}**):`,
      `• **Tiền vận (1–30 tuổi) — ${bazi.lifeStages.tienVan.ratingLabel}:** ${bazi.lifeStages.tienVan.keyAdvice}`,
      `• **Trung vận (31–55 tuổi) — ${bazi.lifeStages.trungVan.ratingLabel}:** ${bazi.lifeStages.trungVan.keyAdvice}`,
      `• **Hậu vận (56+ tuổi) — ${bazi.lifeStages.hauVan.ratingLabel}:** ${bazi.lifeStages.hauVan.keyAdvice}`,
      `• **Chu kỳ Đại Vận đáng chú ý:** ${
        currentDaYun
          ? `Giai đoạn hiện tại (${currentDaYun.startAge}–${currentDaYun.endAge} tuổi · ${currentDaYun.canChi}) đang ở nhịp **${currentDaYun.favorability}** — ${currentDaYun.theme}`
          : ""
      } Chu kỳ **Cát Vận** sáng nhất rơi vào **${bestDaYun.startAge}–${bestDaYun.endAge} tuổi (${bestDaYun.startYear}–${bestDaYun.endYear})**.`,
      ctx.personalYear
        ? `• **Góc Thần Số Học 2026:** Bạn đang ở **Năm Cá Nhân số ${ctx.personalYear}** — hợp tập trung vào thế mạnh cốt lõi thay vì dàn trải.`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // Intent 3: Công việc / Sự nghiệp / Tiền bạc / Đổi việc / Kinh doanh
  if (/việc|nghề|sự nghiệp|tiền|tài lộc|kinh doanh|đầu tư|giàu|lương|chuyển/.test(q)) {
    return [
      `Về **Công việc & Tài lộc** cho **${name}** (Nhật Chủ **${dm.name} ${dm.element}** · Dụng Thần **${bazi.usefulGod.dungThan}**):`,
      `• **Nhóm ngành hợp vía nhất:** ${bazi.usefulGod.careerSuggestions.join(" · ")}.`,
      `• **Cách kiếm & giữ tiền:** Với thế **${bazi.dayMaster.strengthStatus}**, ${
        bazi.dayMaster.strengthStatus === "Thân Nhược"
          ? "bạn mạnh nhất khi đi cùng cộng sự/hệ thống tin cậy và tập trung đào sâu chuyên môn lõi trước khi ôm đồm rủi ro lớn."
          : "bạn có nội lực tốt để chủ động mở rộng, dẫn dắt dự án hoặc tự kinh doanh — chỉ cần kỷ luật dòng tiền và tránh quyết định nóng vội."
      }`,
      `• **Mốc 2026–2027:** Nếu dự định đổi việc hoặc mở dự án mới, hãy ưu tiên hướng thuộc hành **${bazi.usefulGod.dungThan}** hoặc **${bazi.usefulGod.hyThan}** sẽ dễ gặp quý nhân nâng đỡ.`,
      ctx.lifePath
        ? `• **Cộng hưởng Số Chủ Đạo ${ctx.lifePath}:** Càng làm việc có giá trị thật và đúng nhịp sở trường, tiền tài càng bền.`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // Intent 4: Tình duyên / Hôn nhân / Người yêu / Gia đạo
  if (/tình|yêu|duyên|vợ|chồng|hôn nhân|crush|người yêu|gia đạo/.test(q)) {
    const spouseGod = bazi.pillars.day.hiddenStemsDetail[0]?.tenGod || "Tỷ Kiên";
    return [
      `Về **Tình duyên & Kết nối** của **${name}**:`,
      `• **Cung Phu Thê (Trụ Ngày ${bazi.pillars.day.canChi}):** Mang khí **${spouseGod}** — bạn hợp người biết lắng nghe, chia sẻ thực tế và bổ trợ sự cân bằng cho hành **${dm.element}** của bạn.`,
      `• **Điểm cần giữ lửa:** ${bazi.lifeStages.trungVan.relationshipsAndHealth}`,
      ctx.zodiacName
        ? `• **Góc Hoàng Đạo (${ctx.zodiacName}):** Hãy mở lòng chia sẻ cảm xúc rõ ràng thay vì giữ trong lòng — hôm nay thử nhắn một câu hỏi thăm nhẹ nhàng biết đâu có tín hiệu cực vui!`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // Intent 5: Hôm nay / May mắn / Bóc bánh
  if (/hôm nay|may mắn|bóc bánh|quẻ|vui|mở vận|mặc gì/.test(q)) {
    return [
      `Quẻ vui hôm nay (**${today.dayLabel} – ${today.vibeTitle}**) dành riêng cho **${name}**:`,
      `• **Lời chúc mở vận:** “${today.featuredQuote}”`,
      `• **Màu hợp mệnh hôm nay:** ${bazi.usefulGod.luckyColors} (kích hoạt Dụng Thần **${bazi.usefulGod.dungThan}**).`,
      `• **Món ngọt & giờ đẹp:** ${today.sweetPairing} · Khung giờ đẹp: **${today.luckyHours}**.`,
      `• **Mẹo nhỏ khai tâm:** ${today.luckyAction} Cười nhiều một chút là vận lành tự kéo tới!`,
    ].join("\n");
  }

  // Default: Holistic Personalized Summary
  return [
    `Tổng hợp nhanh lá số của **${name}** (${bazi.inputSummary.solarDate} · ${bazi.inputSummary.timeLabel}):`,
    `• **Bản sắc lõi:** Bản Mệnh **${bazi.napAmYear.name}**, Nhật Chủ **${dm.name} ${dm.element}** (${bazi.dayMaster.strengthStatus})${
      ctx.lifePath ? `, Số Chủ Đạo **${ctx.lifePath}**` : ""
    }${ctx.zodiacName ? `, Cung **${ctx.zodiacName}**` : ""}.`,
    `• **Điểm mạnh tự nhiên:** ${bazi.dayMaster.corePersonality}`,
    `• **Chìa khóa kích vận (Dụng Thần ${bazi.usefulGod.dungThan}):** Ưu tiên màu **${bazi.usefulGod.luckyColors}**, hướng **${bazi.usefulGod.luckyDirections}**, và tập trung vào nhóm việc: *${bazi.usefulGod.careerSuggestions[0]}*.`,
    `• **3 chặng đời:** Tiền vận *${bazi.lifeStages.tienVan.ratingLabel}* → Trung vận *${bazi.lifeStages.trungVan.ratingLabel}* → Hậu vận *${bazi.lifeStages.hauVan.ratingLabel}*.`,
    `Bạn có thể hỏi sâu thêm về **công việc, tình duyên, tiền–trung–hậu vận, hoặc vận may hôm nay** nhé!`,
  ].join("\n");
}

export async function askThienCoAdvisor(
  question: string,
  profile: UserBirthProfile
): Promise<{ answer: string; engineLabel: string }> {
  const ctx = buildAdvisorContext(profile);
  const ctxPrompt = buildContextPrompt(ctx);
  const geminiKey = getSavedGeminiKey();

  // 1. If user added a Gemini API key, use Gemini 2.0 Flash
  if (geminiKey) {
    try {
      const text = await callGeminiDirect(geminiKey, question, ctxPrompt);
      return { answer: text, engineLabel: "Gemini AI" };
    } catch (err) {
      const fallback = synthesizeLocalAdvisorAnswer(question, ctx);
      const reason = err instanceof Error ? err.message : "Không gọi được Gemini";
      return {
        answer: `${fallback}\n\n*(Lưu ý: ${reason} — đã tự động trả lời bằng Cố Vấn Thiên Cơ cục bộ)*`,
        engineLabel: "Cố Vấn Thiên Cơ (Cục Bộ)",
      };
    }
  }

  // 2. If user optionally loaded local Hugging Face LLM, blend its insight
  if (isLocalLlmReady()) {
    const hfText = await generateHuggingFaceCommentary({
      topic: "Tư Vấn Vận Mệnh Cá Nhân",
      contextSummary: ctxPrompt,
      userQuestion: question,
    });
    if (hfText) {
      return { answer: hfText, engineLabel: "Qwen 2.5 Cục Bộ" };
    }
  }

  // 3. Default: Instant Smart Esoteric Reasoning Engine (0ms wait, always works!)
  return {
    answer: synthesizeLocalAdvisorAnswer(question, ctx),
    engineLabel: "Cố Vấn Thiên Cơ AI",
  };
}
