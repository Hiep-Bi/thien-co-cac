import { UserBirthProfile } from "../types/divination";
import { BaziAnalysisResult, calculateBaziChart } from "../utils/bazi";
import { calculateBirthYearDestiny, FIVE_ELEMENTS_DATA } from "../utils/fiveElements";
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
    fullName: profile.fullName,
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
      `Nhật Chủ: ${bazi.dayMaster.stem.name} ${bazi.dayMaster.stem.element} (${bazi.dayMaster.strengthStatus}) · Khí tượng: ${bazi.seasonalImage.title} · Nhật Trụ: ${bazi.dayPillarSignature.title}`,
      `Sao đặc trưng: ${bazi.specialPatterns.map((p) => p.badge).join(", ")}`,
      bazi.nameResonance ? `Cộng hưởng họ tên: ${bazi.nameResonance.harmonyLabel}` : "",
      `Dụng Thần: ${bazi.usefulGod.dungThan}, Hỷ Thần: ${bazi.usefulGod.hyThan}`,
      `Nghề hợp: ${bazi.usefulGod.careerSuggestions.slice(0, 2).join("; ")}`,
      `Màu hợp: ${bazi.usefulGod.luckyColors}; Hướng hợp: ${bazi.usefulGod.luckyDirections}`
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
              text: `Bạn là Cố Vấn AI thân thiện, thực tế, dễ hiểu tại Thiên Cơ Các. Trả lời bằng tiếng Việt gần gũi, rõ ràng, gạch đầu dòng gọn, không mê tín cực đoan.\n\nHồ sơ người hỏi:\n${ctxPrompt}\n\nCâu hỏi của người dùng:\n${question}`,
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

const LUCKY_DIGITS_BY_ELEMENT: Record<string, string> = {
  Kim: "6, 7 (hành Kim) và 2, 5, 8 (Thổ sinh Kim)",
  Mộc: "3, 4 (hành Mộc) và 1, 0 (Thủy sinh Mộc)",
  Thủy: "1, 0 (hành Thủy) và 6, 7 (Kim sinh Thủy)",
  Hỏa: "9 (hành Hỏa) và 3, 4 (Mộc sinh Hỏa)",
  Thổ: "2, 5, 8 (hành Thổ) và 9 (Hỏa sinh Thổ)",
};

const YEAR_CAN_CHI_MAP: Record<number, { canChi: string; el: "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ" }> = {
  2026: { canChi: "Bính Ngọ", el: "Hỏa" },
  2027: { canChi: "Đinh Mùi", el: "Hỏa" },
  2028: { canChi: "Mậu Thân", el: "Thổ" },
  2029: { canChi: "Kỷ Dậu", el: "Thổ" },
  2030: { canChi: "Canh Tuất", el: "Kim" },
};

function synthesizeLocalAdvisorAnswer(question: string, ctx: AdvisorContext): string {
  const q = question.toLowerCase();
  const name = ctx.profile.fullName.trim() || "bạn";
  const bazi = ctx.bazi;
  const today = getTodayWeekdayFortune(new Date());

  if (!bazi) {
    return `Mình chưa thấy ngày sinh của ${name}. Bạn bấm nút **Nhập ngày sinh** ở góc trên phải, nhập ngày tháng năm & giờ sinh xong là hỏi bất cứ chuyện gì (hợp tuổi, mua xe, công việc, tình duyên, 2026–2030…) mình giải mã ngay theo đúng lá số của bạn nhé!`;
  }

  const dm = bazi.dayMaster.stem;
  const dung = bazi.usefulGod.dungThan;
  const hy = bazi.usefulGod.hyThan;
  const currentDaYun =
    ctx.age !== null
      ? bazi.daYunCycles.find((c) => ctx.age! >= c.startAge && ctx.age! <= c.endAge) ||
        bazi.daYunCycles[2]
      : bazi.daYunCycles[2];
  const bestDaYun =
    bazi.daYunCycles.find((c) => c.favorability === "Cát Vận") || bazi.daYunCycles[3];

  // 1. Hợp tuổi / Hợp mệnh với 1 năm sinh cụ thể trong câu hỏi (vd: "sinh năm 1999 có hợp không?")
  const yearMatch = question.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
  if (
    yearMatch &&
    Number(yearMatch[1]) !== Number(ctx.profile.birthDate.split("-")[0]) &&
    (/hợp|tuổi|yêu|cưới|làm ăn|đối tác|bạn|người|sinh năm/.test(q) || Number(yearMatch[1]) < 2025)
  ) {
    const otherYear = Number(yearMatch[1]);
    const other = calculateBirthYearDestiny(otherYear);
    if (other) {
      const myEl = bazi.napAmYear.element;
      const myCycle = FIVE_ELEMENTS_DATA[myEl];
      let relation = "Bình Hòa — hai bên dễ đồng hành nếu tôn trọng nhịp sống của nhau";
      if (other.element === myEl) {
        relation = "Đồng Hành Tương Trợ — suy nghĩ khá giống nhau, dễ bắt sóng nhanh";
      } else if (other.element === myCycle.generatedBy || other.element === myCycle.generates) {
        relation = "Tương Sinh Rất Đẹp — hỗ trợ, nâng đỡ nhau tự nhiên trong cả tình cảm lẫn công việc";
      } else if (other.element === dung || other.element === hy) {
        relation = `Quý Nhân Bổ Khuyết — hành ${other.element} của người này chạm đúng Dụng/Hỷ Thần (${dung}/${hy}) bạn đang cần!`;
      } else {
        relation = `Tương Khắc Nhẹ (${myEl} – ${other.element}) — hai góc nhìn khác nhau, cần giao tiếp mềm mỏng và nhường nhau một nhịp khi bất đồng`;
      }

      return [
        `Đối chiếu nhanh giữa **${name}** (${bazi.pillars.year.canChi} · ${bazi.napAmYear.name}) và người sinh năm **${otherYear}** (${other.canChi} · ${other.napAm}):`,
        `• **Độ hòa hợp Ngũ Hành:** **${relation}**.`,
        `• **Điểm cộng lớn nhất:** Người sinh năm ${otherYear} mang hành **${other.element}**, còn Dụng Thần Bát Tự của bạn là **${dung}**${
          other.element === dung || other.element === hy
            ? " → rất có duyên kéo vận may cho bạn!"
            : " → hai bạn nên phối thêm yếu tố trung gian để cân bằng."
        }`,
        `• **Lời khuyên ứng xử:** Giữ sự thẳng thắn nhẹ nhàng và phân vai rõ ràng (dù là yêu đương hay hùn hạp làm ăn) sẽ bền lâu hơn nhiều so với chỉ nhìn tuổi năm sinh.`,
      ].join("\n");
    }
  }

  // 2. Mua xe / Mua nhà / Màu xe / Hướng nhà / Bàn làm việc / Phong thủy
  if (/mua xe|màu xe|mua nhà|hướng nhà|bàn làm việc|phòng ngủ|phong thủy|trang trí|đeo đá|vòng tay/.test(q)) {
    return [
      `Gợi ý **Phong Thủy & Chọn Màu/Hướng** chuẩn theo Dụng Thần **${dung}** cho **${name}**:`,
      `• **Màu sắc vượng nhất (mua xe, nội thất, đồ dùng):** **${bazi.usefulGod.luckyColors}** (trợ Dụng Thần ${dung}, tránh quá nhiều màu thuộc hành ${bazi.usefulGod.kyThan}).`,
      `• **Hướng tốt (nhà, cửa, bàn làm việc):** **${bazi.usefulGod.luckyDirections}** — bạn thuộc nhóm **${bazi.kuaInfo.group}** (Quái **${bazi.kuaInfo.trigram}**).`,
      `• **Chất liệu / vật phẩm hợp vía:** ${bazi.usefulGod.luckyMaterials}.`,
      `• **Lưu ý thực tế:** Ưu tiên không gian sáng, thoáng khí và gọn gàng — cảm giác thoải mái mỗi khi bước vào chính là phong thủy mạnh nhất.`,
    ].join("\n");
  }

  // 3. Con số may mắn / Sim số / Biển số xe
  if (/số may mắn|biển số|sim|số đẹp|số điện thoại/.test(q)) {
    return [
      `Bộ **Con Số Hợp Vía** dành riêng cho **${name}**:`,
      `• **Số trợ Dụng Thần (${dung}):** **${LUCKY_DIGITS_BY_ELEMENT[dung]}**.`,
      ctx.lifePath
        ? `• **Số cộng hưởng Thần Số Học:** Số Chủ Đạo **${ctx.lifePath}**${
            ctx.personalYear ? ` · Số chu kỳ năm 2026 là **${ctx.personalYear}**` : ""
          }.`
        : "",
      `• **Mẹo chọn biển số / số đẹp:** Ưu tiên tổng nút cân đối, có đuôi thuộc nhóm số **${LUCKY_DIGITS_BY_ELEMENT[dung]}** và dễ đọc, tạo cảm giác vui vẻ tự tin cho bạn.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  // 4. Học hành / Thi cử / Du học / Chọn ngành học
  if (/học|thi cử|đại học|du học|chọn ngành|bằng cấp|chứng chỉ|ôn thi/.test(q)) {
    return [
      `Về **Học Hành & Định Hướng Chuyên Môn** cho **${name}** (${bazi.dayMaster.dominantTenGodGroup}):`,
      `• **Nhóm ngành học hợp năng khiếu tự nhiên:** ${bazi.usefulGod.careerSuggestions[0]} hoặc ${bazi.usefulGod.careerSuggestions[1]}.`,
      `• **Cách học vào đầu nhanh nhất:** Với Nhật Chủ **${dm.name} ${dm.element}**, ${
        dm.element === "Mộc" || dm.element === "Thủy"
          ? "bạn học nhanh nhất qua sơ đồ tư duy, ghi chú sáng tạo và trao đổi nhóm."
          : dm.element === "Kim" || dm.element === "Thổ"
            ? "bạn hợp lịch ôn có cấu trúc rõ ràng, luyện đề thực chiến và tổng kết từng chương."
            : "bạn tiếp thu mạnh qua ví dụ thực tế, giảng lại cho người khác hoặc học theo phiên ngắn tập trung cao."
      }`,
      `• **Góc bàn học trợ tinh thần:** Quay về hướng **${bazi.usefulGod.luckyDirections}**, điểm nhẹ sắc ${bazi.usefulGod.luckyColors.toLowerCase()}.`,
    ].join("\n");
  }

  // 5. Sức khỏe / Mất ngủ / Stress / Mệt mỏi
  if (/sức khỏe|bệnh|mất ngủ|stress|áp lực|mệt|ngủ|đau|ốm|dưỡng sinh/.test(q)) {
    return [
      `Lời khuyên **Chăm Sóc Thân – Tâm** theo Ngũ Hành Bát Tự cho **${name}**:`,
      `• **Điểm cần chú ý của bản mệnh:** ${bazi.lifeStages.tienVan.relationshipsAndHealth}`,
      `• **Cân bằng lại khi căng thẳng:** ${bazi.lifeStages.hauVan.relationshipsAndHealth}`,
      `• **Thói quen nhỏ giúp hồi pin nhanh:** Giảm màn hình 30 phút trước khi ngủ, uống nước ấm và giữ nhịp vận động nhẹ 15–20 phút mỗi ngày.`,
    ].join("\n");
  }

  // 6. Du lịch / Xuất hành / Đi xa / Chuyển chỗ ở
  if (/du lịch|xuất hành|đi xa|chuyển nhà|chuyển chỗ|định cư|nước ngoài/.test(q)) {
    return [
      `Gợi ý **Xuất Hành, Đi Xa & Chuyển Đổi Không Gian** cho **${name}**:`,
      `• **Phương hướng cát lành nhất:** **${bazi.usefulGod.luckyDirections}** (hướng vượng Dụng Thần **${dung}** — càng đi về hướng này tinh thần càng thoáng và dễ gặp quý nhân).`,
      `• **Khung giờ xuất hành hợp vía hôm nay:** **${today.luckyHours}**.`,
      `• **Màu trang phục khi di chuyển:** Điểm sắc **${bazi.usefulGod.luckyColors.toLowerCase()}** để tăng cảm giác suôn sẻ, thuận lợi.`,
    ].join("\n");
  }

  // 7. Tâm trạng buồn / Lo âu / Xui xẻo / Mơ thấy / Chán nản
  if (/buồn|lo âu|chán|xui|đen đủi|mơ thấy|mệt mỏi|bế tắc|nản|khóc/.test(q)) {
    return [
      `Gửi **${name}** một nhịp thở nhẹ trước đã nhé 💛:`,
      `• Không có lá số nào xấu mãi cả — với Nhật Chủ **${dm.name} ${dm.element}**, giai đoạn thấy chững lại thường là lúc nội lực đang nạp pin trước khi bật lên ở chặng kế tiếp.`,
      `• **Góc nhìn Đạo – Nho:** Tạm buông 1 chuyện ngoài tầm kiểm soát (Đạo), chỉ tập trung làm trọn 1 việc nhỏ vừa sức hôm nay (Nho) là lòng sẽ nhẹ đi thấy rõ.`,
      `• **Quẻ vui hôm nay nhắc bạn:** “${today.featuredQuote}” — thử thưởng mình *${today.sweetPairing.toLowerCase()}* và ra ngoài hít gió trời 10 phút nhé!`,
    ].join("\n");
  }

  // 8. Hỏi cụ thể 1 năm từ 2026-2030
  const futureYearMatch = question.match(/\b(202[6-9]|2030)\b/);
  if (futureYearMatch) {
    const targetYr = Number(futureYearMatch[1]);
    const yrInfo = YEAR_CAN_CHI_MAP[targetYr];
    const isGoodYr = yrInfo.el === dung || yrInfo.el === hy;
    const isHardYr = yrInfo.el === bazi.usefulGod.kyThan;
    return [
      `Soi vận trình năm **${targetYr} (${yrInfo.canChi} · Hành ${yrInfo.el})** cho **${name}**:`,
      `• **Đánh giá chung:** ${
        isGoodYr
          ? `**Năm Cát Vận sáng rõ!** Hành ${yrInfo.el} của năm ${yrInfo.canChi} trợ thẳng cho Dụng/Hỷ Thần (${dung}/${hy}) — rất thuận mở rộng sự nghiệp, tăng thu nhập hoặc chốt cột mốc lớn.`
          : isHardYr
            ? `**Năm Rèn Lực & Thủ Thế:** Hành ${yrInfo.el} hơi tạo áp lực lên lá số, ưu tiên tích lũy, quản trị rủi ro và tránh quyết định nóng vội hay đầu tư đòn bẩy cao.`
            : `**Năm Bình Hòa Ổn Định:** Nhịp tiến đều, thích hợp củng cố chuyên môn, giữ mối quan hệ chất lượng và chuẩn bị bước bật cho chu kỳ tiếp theo.`
      }`,
      `• **Chu kỳ Đại Vận đang đi qua:** ${
        currentDaYun
          ? `${currentDaYun.startAge}–${currentDaYun.endAge} tuổi (${currentDaYun.canChi} · ${currentDaYun.favorability}) — ${currentDaYun.theme}`
          : "Đang tích lũy đà tăng trưởng."
      }`,
      `• **Gợi ý hành động năm ${targetYr}:** Tập trung vào mảng *${bazi.usefulGod.careerSuggestions[0].toLowerCase()}* và dùng sắc ${bazi.usefulGod.luckyColors.toLowerCase()} để giữ năng lượng tốt.`,
    ].join("\n");
  }

  // 9. Mệnh / Ngũ hành / Giờ sinh / Dụng thần
  if (/mệnh|mạng|ngũ hành|nhật chủ|dụng thần|giờ sinh|màu|hướng|thiếu hành|kim|mộc|thủy|hỏa|thổ/.test(q)) {
    return [
      `Giải thích thật dễ hiểu về mệnh của **${name}**:`,
      `• **Mệnh năm sinh (Nạp Âm):** **${bazi.napAmYear.name}** (hành ${bazi.napAmYear.element} · năm ${bazi.pillars.year.canChi}).`,
      `• **Nhật Chủ (Mệnh thật Bát Tự):** **${dm.name} ${dm.element}** (${dm.yinYang} · ${bazi.dayMaster.strengthStatus}) — khí tượng **"${bazi.seasonalImage.title}"**, Nhật Trụ **${bazi.dayPillarSignature.title}**.`,
      `• **Sao đặc trưng trong lá số:** ${bazi.specialPatterns.map((p) => `**${p.badge}**`).join(" · ")}.`,
      bazi.nameResonance
        ? `• **Cộng hưởng tên "${bazi.nameResonance.fullName}":** ${bazi.nameResonance.harmonyLabel} — ${bazi.nameResonance.summary}`
        : "",
      `• **Hành cần bổ sung nhất (Dụng Thần):** **${dung}** (Hỷ Thần: **${hy}**). Màu hợp: **${bazi.usefulGod.luckyColors}** · Hướng tốt: **${bazi.usefulGod.luckyDirections}**.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  // 10. Tiền / Trung / Hậu vận / Đại vận
  if (/tiền vận|trung vận|hậu vận|đại vận|tương lai|tuổi nào|khi nào|năm nay/.test(q)) {
    return [
      `Nhìn tổng thể 3 chặng cuộc đời của **${name}** (Nhật Chủ **${dm.name} ${dm.element}**):`,
      `• **Tiền vận (1–30 tuổi) — ${bazi.lifeStages.tienVan.ratingLabel}:** ${bazi.lifeStages.tienVan.keyAdvice}`,
      `• **Trung vận (31–55 tuổi) — ${bazi.lifeStages.trungVan.ratingLabel}:** ${bazi.lifeStages.trungVan.keyAdvice}`,
      `• **Hậu vận (56+ tuổi) — ${bazi.lifeStages.hauVan.ratingLabel}:** ${bazi.lifeStages.hauVan.keyAdvice}`,
      `• **Đại Vận sáng nhất:** **${bestDaYun.startAge}–${bestDaYun.endAge} tuổi (${bestDaYun.startYear}–${bestDaYun.endYear} · ${bestDaYun.canChi})** — ${bestDaYun.theme}`,
    ].join("\n");
  }

  // 11. Công việc / Sự nghiệp / Kinh doanh / Mở tiệm / Tiền bạc
  if (/việc|nghề|sự nghiệp|tiền|tài lộc|kinh doanh|đầu tư|giàu|lương|chuyển|khởi nghiệp|mở tiệm|bán hàng|hùn hạp/.test(q)) {
    return [
      `Về **Công Việc, Kinh Doanh & Tài Lộc** cho **${name}** (${bazi.dayMaster.dominantTenGodGroup}):`,
      `• **Nhóm nghề hợp vía nhất:**\n  - ${bazi.usefulGod.careerSuggestions[0]}\n  - ${bazi.usefulGod.careerSuggestions[1]}\n  - ${bazi.usefulGod.careerSuggestions[2]}`,
      `• **Cách kiếm & giữ tiền:** Với thế **${bazi.dayMaster.strengthStatus}**, ${
        bazi.dayMaster.strengthStatus === "Thân Nhược"
          ? "bạn bật mạnh nhất khi có cộng sự/hệ thống tin cậy hỗ trợ và đào sâu 1 ngách lõi chắc tay."
          : "bạn có nội lực tốt để tự chủ, mở thương hiệu riêng hoặc dẫn dắt đội nhóm — chỉ cần quản trị dòng tiền rõ ràng."
      }`,
      ctx.lifePath ? `• **Cộng hưởng Số Chủ Đạo ${ctx.lifePath}:** Càng làm việc có dấu ấn riêng và chữ tín bền, tài lộc càng vững.` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // 12. Tình duyên / Hôn nhân / Gia đạo / Con cái
  if (/tình|yêu|duyên|vợ|chồng|hôn nhân|crush|người yêu|gia đạo|con cái|gia đình/.test(q)) {
    return [
      `Về **Tình Duyên & Gia Đạo** của **${name}**:`,
      `• **Cung Phu Thê (Trụ Ngày ${bazi.pillars.day.canChi}):** ${bazi.lifeStages.trungVan.relationshipsAndHealth}`,
      bazi.pillars.hour
        ? `• **Cung Con Cái & Hậu Phúc (Trụ Giờ ${bazi.pillars.hour.canChi}):** Mang khí ${bazi.pillars.hour.stemTenGod} — ${bazi.lifeStages.hauVan.keyAdvice}`
        : "",
      ctx.zodiacName
        ? `• **Điểm cộng Hoàng Đạo (${ctx.zodiacName}):** Chủ động mở lời chân thành và chia sẻ niềm vui nhỏ hằng ngày sẽ giữ lửa cực tốt.`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // 13. Hôm nay / May mắn / Bóc bánh / Lắc quẻ
  if (/hôm nay|may mắn|bóc bánh|lắc quẻ|quẻ|vui|mở vận|mặc gì/.test(q)) {
    return [
      `Gợi ý mở vận **${today.dayLabel} – ${today.vibeTitle}** dành riêng cho **${name}**:`,
      `• **Câu chúc hôm nay:** “${today.featuredQuote}”`,
      `• **Màu hợp mệnh hôm nay:** ${bazi.usefulGod.luckyColors} (kích Dụng Thần **${dung}**).`,
      `• **Giờ đẹp & món hợp vía:** ${today.luckyHours} · ${today.sweetPairing}.`,
      `• **Mẹo nhỏ:** ${today.luckyAction}`,
    ].join("\n");
  }

  // 14. Smart Reflective Fallback for any free-form question (echoes their question + guides with Bát Tự & suggests free local Qwen2.5!)
  return [
    `Về câu hỏi **“${question.trim()}”** dưới góc nhìn lá số của **${name}** (Nhật Chủ **${dm.name} ${dm.element}** · Dụng Thần **${dung}**):`,
    `• **Nguyên tắc cốt lõi cho bạn:** ${bazi.dayMaster.corePersonality}`,
    `• **Định hướng hành động:** Nếu việc bạn đang cân nhắc có thể gắn với yếu tố **${dung}** (màu ${bazi.usefulGod.luckyColors.toLowerCase()}, hướng ${bazi.usefulGod.luckyDirections.toLowerCase()}) hoặc nhóm thế mạnh *${bazi.usefulGod.careerSuggestions[0].toLowerCase()}* thì tỷ lệ thuận lợi sẽ rất cao.`,
    `• **Nhịp thời vận hiện tại:** ${
      currentDaYun
        ? `Bạn đang ở Đại Vận ${currentDaYun.startAge}–${currentDaYun.endAge} tuổi (${currentDaYun.favorability}) — ${currentDaYun.theme}`
        : `Tiền vận ${bazi.lifeStages.tienVan.ratingLabel} · Trung vận ${bazi.lifeStages.trungVan.ratingLabel}.`
    }`,
    `*(Mẹo: Bạn có thể bấm biểu tượng ⚙️ phía trên để bật **LLM mã nguồn mở Qwen2.5 miễn phí** chạy ngay trên máy hoặc gắn Gemini key nếu muốn trò chuyện hoàn toàn tự do nhé!)*`,
  ].join("\n");
}

export async function askThienCoAdvisor(
  question: string,
  profile: UserBirthProfile
): Promise<{ answer: string; engineLabel: string }> {
  const ctx = buildAdvisorContext(profile);
  const ctxPrompt = buildContextPrompt(ctx);
  const geminiKey = getSavedGeminiKey();

  // 1. Gemini 2.0 Flash (if user optionally saved key)
  if (geminiKey) {
    try {
      const text = await callGeminiDirect(geminiKey, question, ctxPrompt);
      return { answer: text, engineLabel: "Gemini 2.0 Flash" };
    } catch (err) {
      const fallback = synthesizeLocalAdvisorAnswer(question, ctx);
      const reason = err instanceof Error ? err.message : "Không gọi được Gemini";
      return {
        answer: `${fallback}\n\n*(Lưu ý: ${reason} — đã tự động trả lời bằng Cố Vấn Thiên Cơ)*`,
        engineLabel: "Cố Vấn Thiên Cơ AI",
      };
    }
  }

  // 2. Free In-Browser Open-Source LLM (Qwen2.5-0.5B-Instruct via Transformers.js, zero API key!)
  if (isLocalLlmReady()) {
    const hfText = await generateHuggingFaceCommentary({
      topic: "Tư Vấn Vận Mệnh Cá Nhân",
      contextSummary: ctxPrompt,
      userQuestion: question,
    });
    if (hfText) {
      return { answer: hfText, engineLabel: "Qwen2.5 Open-Source (Trình duyệt)" };
    }
  }

  // 3. Default Instant Smart Multi-Intent Advisor (16+ intents, 0ms latency)
  return {
    answer: synthesizeLocalAdvisorAnswer(question, ctx),
    engineLabel: "Cố Vấn Thiên Cơ AI",
  };
}
