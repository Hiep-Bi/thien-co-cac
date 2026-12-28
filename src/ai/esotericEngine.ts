import {
  DrawnTarotCard,
  IChingHexagram,
  IChingReading,
  NumerologyCalculation,
  NumerologyReading,
  PalmFaceReading,
  TarotReading,
  YearlyForecast,
  ZodiacReading,
  ZodiacSign,
} from "../types/divination";
import {
  BirthYearDestiny,
  ElementName,
  FIVE_ELEMENTS_DATA,
} from "../utils/fiveElements";
import { FaceOcrResult, PalmOcrResult } from "./visionOcr";
import { generateHuggingFaceCommentary, isLocalLlmReady } from "./hfLocalLlm";

const UPCOMING_YEARS: Array<{ year: number; canChi: string; element: ElementName }> = [
  { year: 2026, canChi: "Bính Ngọ", element: "Hỏa" },
  { year: 2027, canChi: "Đinh Mùi", element: "Hỏa" },
  { year: 2028, canChi: "Mậu Thân", element: "Thổ" },
  { year: 2029, canChi: "Kỷ Dậu", element: "Thổ" },
  { year: 2030, canChi: "Canh Tuất", element: "Kim" },
];

const ELEMENT_CAREER_PATHS: Record<ElementName, string[]> = {
  Kim: [
    "Tài chính, ngân hàng, kiểm toán và quản trị dòng tiền doanh nghiệp",
    "Luật, pháp chế, thẩm định dự án và điều hành vận hành chuẩn hóa",
    "Kinh doanh trang sức, đồng hồ, kim hoàn hoặc thương hiệu tinh xảo",
    "Cơ khí chính xác, nha khoa – thẩm mỹ kỹ thuật cao hoặc kỹ thuật hệ thống",
  ],
  Mộc: [
    "Giáo dục, giảng dạy, viết lách, xuất bản và đào tạo kỹ năng",
    "Kiến trúc xanh, thiết kế nội thất, thời trang vải tự nhiên và thủ công mỹ nghệ",
    "Y dược thảo mộc, dinh dưỡng, spa trị liệu và chăm sóc sức khỏe bền vững",
    "Quản trị nhân sự (HR), cố vấn phát triển con người và thực phẩm hữu cơ",
  ],
  Thủy: [
    "Thương mại xuất nhập khẩu, logistics, vận tải và phát triển thị trường",
    "Du lịch, khách sạn – resort, pha chế đồ uống và dịch vụ trải nghiệm",
    "Truyền thông, quan hệ công chúng (PR), ngoại giao và tham vấn tâm lý",
    "Sáng tạo nghệ thuật, quay dựng phim, thương mại đa kênh và phân tích xu hướng",
  ],
  Hỏa: [
    "Ẩm thực, tiệm bánh – cà phê, nhà hàng và kinh doanh dịch vụ giàu cảm xúc",
    "Marketing, xây dựng thương hiệu, tổ chức sự kiện và diễn thuyết truyền cảm hứng",
    "Làm đẹp, mỹ phẩm, thời trang cá tính, nhiếp ảnh và nghệ thuật biểu diễn",
    "Lãnh đạo đội ngũ bán hàng, khởi nghiệp bán lẻ và phát triển sản phẩm sáng tạo",
  ],
  Thổ: [
    "Bất động sản, xây dựng, quy hoạch không gian và quản lý tài sản dài hạn",
    "Quản trị vận hành, kho vận, nhân sự và điều hành doanh nghiệp gia đình bền vững",
    "Kế toán, bảo hiểm, quản lý quỹ tích lũy và đầu tư giá trị an toàn",
    "Gốm sứ, nông sản đặc sản, lưu trú – homestay và dịch vụ cộng đồng",
  ],
};

function buildFiveElementYearForecast(
  baseElement: ElementName
): YearlyForecast[] {
  const cycle = FIVE_ELEMENTS_DATA[baseElement];
  return UPCOMING_YEARS.map((yr) => {
    let theme = "";
    let opportunity = "";
    let advice = "";

    if (yr.element === cycle.generatedBy) {
      theme = "Tương Sinh Trợ Mệnh · Quý Nhân Nâng Đỡ";
      opportunity = `Năm ${yr.canChi} mang hành ${yr.element} tương sinh trực tiếp cho hành ${baseElement}, mở ra vận hội thăng tiến rõ rệt, dễ gặp đối tác tin cậy và nguồn lực mới.`;
      advice = "Chủ động nắm bắt cơ hội mở rộng quy mô, ký kết hợp tác dài hạn và đầu tư nâng tầm chuyên môn.";
    } else if (yr.element === baseElement) {
      theme = "Tỷ Hòa Vượng Khí · Củng Cố Vị Thế";
      opportunity = `Hành ${yr.element} đồng khí với bản mệnh ${baseElement}, giúp nội lực ổn định, đồng nghiệp đồng thuận và dễ hoàn thành các mục tiêu đã đặt nền từ trước.`;
      advice = "Giữ vững nhịp độ kỷ luật, tránh phân tán sang quá nhiều nhánh nhỏ ngoài thế mạnh lõi.";
    } else if (yr.element === cycle.overcomes) {
      theme = "Chế Khắc Sinh Tài · Chủ Động Bứt Phá";
      opportunity = `Bản mệnh ${baseElement} chế ngự được hành ${yr.element} của lưu niên ${yr.canChi} — tượng Tài tinh mở cửa, càng dấn thân giải quyết bài toán khó càng thu hoạch lớn.`;
      advice = "Tập trung vào hiệu quả thực chất và dòng tiền; chú ý cân bằng sức khỏe tránh làm việc quá sức.";
    } else if (yr.element === cycle.generates) {
      theme = "Tiết Khí Sáng Tạo · Gieo Hạt Cho Tương Lai";
      opportunity = `Hành ${baseElement} sinh xuất ra ${yr.element}, rất thuận lợi cho sáng tạo, xây dựng thương hiệu cá nhân, đào tạo hoặc ra mắt sản phẩm mới.`;
      advice = "Quản trị dòng vốn cẩn trọng, ưu tiên đầu tư vào tri thức và uy tín thay vì chạy theo lợi nhuận tức thời.";
    } else {
      theme = "Tương Khắc Rèn Bản Lĩnh · Thủ Thế Chờ Thời";
      opportunity = `Lưu niên ${yr.canChi} hành ${yr.element} khắc hành ${baseElement}, mang lại phép thử về kỷ luật và khả năng quản trị rủi ro — vượt qua sẽ bước lên nấc thang trưởng thành mới.`;
      advice = `Bổ sung yếu tố hành ${cycle.generatedBy} (màu sắc, phương vị) để hóa giải xung khắc; tránh quyết định nóng vội hoặc đầu tư đòn bẩy cao.`;
    }

    return {
      year: yr.year,
      cycleLabel: `${yr.canChi} · Hành ${yr.element}`,
      theme,
      opportunity,
      advice,
    };
  });
}

const PALM_DOMAINS_BY_ELEMENT: Record<
  ElementName,
  {
    career: string;
    love: string;
    vitality: string;
    heartNote: string;
    fateNote: string;
    quote: string;
  }
> = {
  Kim: {
    career: "Bàn tay hành Kim nổi bật ở sự sắc sảo, chuẩn mực và khả năng giữ kỷ luật cao — càng làm nghề đòi hỏi độ chính xác, tài chính, pháp lý hay quản trị thì uy tín càng tăng nhanh.",
    love: "Yêu lý trí, chung thủy và thể hiện tình cảm qua hành động cụ thể hơn lời nói hoa mỹ; học cách bày tỏ sự mềm mại sẽ khiến nửa kia thấy ấm áp hơn rất nhiều.",
    vitality: "Cần chú ý giấc ngủ sâu và dưỡng hệ hô hấp, cổ vai gáy; đi bộ hít khí trời buổi sáng giúp giải tỏa căng thẳng cực tốt.",
    heartNote: "Đường Tâm Đạo hành Kim rõ nét thể hiện tiêu chuẩn tình cảm cao, trọng sự tôn trọng và chân thành bền lâu.",
    fateNote: "Đường Sự Nghiệp hành Kim thẳng gọn báo hiệu bước tiến dựa trên thực lực, danh tiếng và năng lực quản trị sắc bén.",
    quote: "Vàng thật không sợ lửa — bản lĩnh chuẩn mực của bàn tay hành Kim càng rèn càng sáng.",
  },
  Mộc: {
    career: "Bàn tay hành Mộc có sức sáng tạo, tư duy mở rộng và năng lực nuôi dưỡng dự án dài hạn; hợp phát triển giáo dục, thiết kế, chăm sóc sức khỏe, thời trang hoặc kinh doanh thương hiệu có hồn.",
    love: "Giàu sự ân cần, thích chăm lo và mong muốn đồng hành cùng nhau lớn lên; tránh để tâm quá nhiều vào lỗi nhỏ khiến bản thân mệt mỏi.",
    vitality: "Dễ hao sức khi suy nghĩ quá nhiều về đêm; ngủ trước 23h và gần cây xanh, không gian thoáng sẽ hồi năng lượng rất nhanh.",
    heartNote: "Tâm Đạo hành Mộc giàu lòng trắc ẩn, dễ đồng cảm và luôn muốn vun vén ấm áp cho gia đình, bạn bè.",
    fateNote: "Đường Sự Nghiệp hành Mộc phát triển kiểu 'cây mọc từ gốc': càng đào sâu tay nghề và uy tín, hậu vận càng xum xuê.",
    quote: "Cây lớn từ rễ sâu — sự kiên nhẫn và lòng tử tế của hành Mộc sẽ nở hoa đúng mùa.",
  },
  Thủy: {
    career: "Bàn tay hành Thủy linh hoạt, nhạy bén xu thế và giỏi kết nối con người; hợp thương mại, du lịch, truyền thông, pha chế – F&B, tư vấn hoặc các ngành sáng tạo tự do.",
    love: "Cảm xúc tinh tế, sâu sắc và trực giác mạnh — dễ hiểu lòng người khác nhưng cũng cần chia sẻ rõ mong muốn của mình thay vì để đối phương tự đoán.",
    vitality: "Nhạy cảm với thời tiết và nhịp cảm xúc; uống đủ nước ấm, giữ ấm chân và nghe nhạc thư giãn giúp tinh thần sáng suốt.",
    heartNote: "Tâm Đạo hành Thủy mềm mại và nhiều cảm xúc, mang nét duyên thu hút tự nhiên trong giao tiếp.",
    fateNote: "Đường Sự Nghiệp hành Thủy hay mở ra bước ngoặt nhờ thay đổi môi trường, đi xa hoặc kết giao quý nhân mới.",
    quote: "Nước mềm mà xuyên đá — sự linh hoạt và thấu cảm chính là sức mạnh riêng của bàn tay hành Thủy.",
  },
  Hỏa: {
    career: "Bàn tay hành Hỏa giàu nhiệt huyết, dám nghĩ dám làm và có sức hút tự nhiên; tỏa sáng trong ẩm thực – tiệm bánh, marketing, bán hàng, sự kiện, thẩm mỹ hoặc dẫn dắt đội nhóm.",
    love: "Yêu nồng nhiệt, chân thành và mang lại nguồn năng lượng tích cực cho người bên cạnh; giữ nhịp bình tĩnh lúc nóng giận sẽ giúp tình cảm bền chặt.",
    vitality: "Năng lượng bùng nổ nhưng dễ kiệt sức nếu làm việc dồn dập; xen kẽ nghỉ ngắn và uống trà thảo mộc mát giúp điều hòa nhịp tim.",
    heartNote: "Tâm Đạo hành Hỏa ấm áp, sống hết mình và thích thể hiện tình cảm rõ ràng, phóng khoáng.",
    fateNote: "Đường Sự Nghiệp hành Hỏa thường có những cú bật nhanh khi gặp đúng đam mê và sân chơi cho phép chủ động.",
    quote: "Lửa sáng nhờ giữ ngọn đều — kết hợp nhiệt huyết với nhịp nghỉ hợp lý, đường đi sẽ rực rỡ lâu dài.",
  },
  Thổ: {
    career: "Bàn tay hành Thổ chắc chắn, kiên trì và có duyên tích lũy tài sản bền vững; hợp bất động sản, xây dựng, vận hành, nông sản – đặc sản, lưu trú hoặc quản trị gia nghiệp.",
    love: "Chỗ dựa vững vàng, trọng nghĩa tình và sẵn sàng hy sinh vì tổ ấm; đừng ngại mở lòng đón nhận sự quan tâm ngược lại từ người thân.",
    vitality: "Sức bền tốt nhưng cần ăn uống đúng giờ để dưỡng dạ dày và tránh ngồi quá lâu một chỗ.",
    heartNote: "Tâm Đạo hành Thổ đằm thắm, đã thương ai là thương lâu dài và giữ trọn chữ tín.",
    fateNote: "Đường Sự Nghiệp hành Thổ đi lên vững chắc từng nấc, càng ngoài 30 tuổi càng gặt hái thành quả rõ ràng.",
    quote: "Đất dày chở muôn vật — sự bền bỉ và chữ tín của hành Thổ là nền móng vững nhất của phú quý.",
  },
};

const FACE_DOMAINS_BY_ELEMENT: Record<
  ElementName,
  { career: string; love: string; vitality: string; quote: string }
> = {
  Kim: {
    career: "Khuôn mặt hành Kim toát lên vẻ thanh gọn, dứt khoát và đáng tin cậy — dễ tạo ấn tượng chuyên nghiệp trong tài chính, luật, quản lý và các ngành thẩm mỹ cao cấp.",
    love: "Trọng sự bình đẳng, rõ ràng và tôn trọng lẫn nhau; khi mở lòng chia sẻ niềm vui đời thường, gia đạo rất ấm êm.",
    vitality: "Giữ da và hệ hô hấp khỏe nhờ uống đủ nước, ngủ đủ giấc và giữ phòng làm việc thông thoáng.",
    quote: "Thần thái sáng trong như ngọc — giữ tâm điềm tĩnh và chính trực chính là quý tướng lâu bền.",
  },
  Mộc: {
    career: "Khuôn mặt hành Mộc thanh tú, toát khí chất tri thức và sáng tạo — hợp giảng dạy, thiết kế, y dược, viết lách hoặc dẫn dắt các dự án giàu giá trị nhân văn.",
    love: "Nhẹ nhàng, biết lắng nghe và trân trọng sự đồng điệu tâm hồn hơn vật chất phô trương.",
    vitality: "Hợp vận động nhẹ buổi sáng (đi bộ, kéo giãn) và hạn chế làm việc khuya để giữ ánh mắt luôn tươi sáng.",
    quote: "Khí thanh thì thần vượng — nuôi dưỡng tri thức và lòng bao dung sẽ tự khắc tỏa sáng.",
  },
  Thủy: {
    career: "Khuôn mặt hành Thủy phúc hậu, mềm mại và giàu sức thuyết phục — có duyên mạnh với ngoại giao, dịch vụ khách sạn, du lịch, thương mại và kinh doanh đồ uống – ẩm thực.",
    love: "Ấm áp, dễ gần và khéo giữ hòa khí; người bên cạnh thường cảm thấy dễ chịu và được thấu hiểu.",
    vitality: "Ưu tiên ngủ đúng giờ và vận động đều để giữ khí huyết lưu thông, tránh tích nước hay uể oải.",
    quote: "Phúc tướng sinh từ nụ cười hiền hòa — lòng rộng như biển ắt đón nhiều quý nhân.",
  },
  Hỏa: {
    career: "Khuôn mặt hành Hỏa sắc nét, ánh mắt có thần và giàu khí chất tiên phong — dễ thu hút sự chú ý trong thương hiệu, bán hàng, sự kiện, ẩm thực và nghệ thuật.",
    love: "Chân thành, nhiệt tình và luôn mang đến cảm giác mới mẻ; giữ chút lắng nghe nhẹ nhàng sẽ làm mối quan hệ sâu sắc hơn.",
    vitality: "Chú ý giảm căng thẳng buổi tối, hạn chế caffeine muộn để thần sắc luôn rạng rỡ và ngủ ngon.",
    quote: "Ánh mắt sáng là cửa của tâm khí — giữ niềm vui trong lòng thì sắc diện tự nhiên rạng ngời.",
  },
  Thổ: {
    career: "Khuôn mặt hành Thổ đôn hậu, vững chãi và tạo cảm giác an tâm ngay từ cái nhìn đầu tiên — rất hợp quản lý tài sản, bất động sản, xây dựng, nhân sự và kinh doanh gia đình.",
    love: "Chung thủy, thực tế và hết lòng vun đắp gia đạo; hậu vận thường được hưởng sự gắn bó ấm áp của người thân.",
    vitality: "Ăn uống điều độ, tránh bỏ bữa và giữ tinh thần thư thái để sắc diện luôn hồng hào khỏe khoắn.",
    quote: "Tướng hậu từ tâm an — sống vững vàng và tử tế mỗi ngày chính là cội nguồn của hậu phúc.",
  },
};

export async function synthesizePalmReading(params: {
  ocr: PalmOcrResult;
  destiny: BirthYearDestiny | null;
  birthDate?: string;
  gender?: string;
  focusQuestion?: string;
}): Promise<PalmFaceReading> {
  const { ocr, destiny, focusQuestion } = params;

  if (!ocr.valid) {
    return {
      isValidSubject: false,
      invalidReason: ocr.reason || "Không nhận diện được bàn tay rõ ràng.",
      title: "",
      archetypeLabel: "",
      elementalProfile: "",
      summary: "",
      detectedFeatures: [],
      fiveElements: {
        dominantElement: "Mộc",
        supportingElement: "Thủy",
        restrainingElement: "Kim",
        yinYangNature: "",
        generatingCycleNote: "",
        overcomingCycleNote: "",
      },
      fengShuiHarmony: {
        auspiciousDirection: "",
        balancingColors: "",
        livingSpaceTip: "",
        dailyRitual: "",
      },
      lifeDomains: { careerAndWealth: "", loveAndFamily: "", vitalityAndMind: "" },
      recommendedPaths: [],
      multiYearForecast: [],
      guidance: [],
      closingQuote: "",
    };
  }

  const dom = ocr.handElement;
  const handCycle = FIVE_ELEMENTS_DATA[dom];
  const natalEl = destiny?.element || dom;
  const natalCycle = FIVE_ELEMENTS_DATA[natalEl];

  const isYangHand = dom === "Hỏa" || dom === "Mộc" || ocr.palmRatio >= 1.1;
  const yinYangNature = destiny
    ? `${destiny.yinYang} mệnh ${destiny.napAm} · Tay thiên ${isYangHand ? "Dương (chủ động)" : "Âm (trầm ổn)"}`
    : isYangHand
    ? "Dương trung hữu Âm — Khí chất chủ động, giàu sinh lực"
    : "Âm trung hữu Dương — Nội lực trầm tĩnh, bền bỉ sâu sắc";

  const interactionNote =
    destiny && destiny.element !== dom
      ? destiny.element === handCycle.generatedBy || dom === natalCycle.generatedBy
        ? `Hình tướng bàn tay hành ${dom} tương sinh hòa hợp với Nạp Âm ${destiny.napAm} (${destiny.element}), tạo thế "Tướng Mệnh tương trợ" rất tốt cho hậu vận.`
        : destiny.element === handCycle.overcomeBy || dom === natalCycle.overcomeBy
        ? `Hình tướng tay hành ${dom} có điểm xung khắc nhẹ với Nạp Âm ${destiny.napAm} (${destiny.element}) — báo hiệu người phải tự thân rèn giũa, nhưng khi biết dùng hành trung gian hóa giải sẽ bật lên rất mạnh.`
        : `Hình tướng tay hành ${dom} bổ trợ đa chiều cho bản mệnh ${destiny.napAm} (${destiny.element}), giúp bạn vừa có thực lực vừa có khả năng xoay chuyển tình thế.`
      : `Bàn tay thuộc hành ${dom} thuần khí (tỷ lệ lòng tay ${ocr.palmRatio}, tỷ lệ ngón/lòng ${ocr.fingerToPalmRatio}), nhận trực tiếp sinh khí từ hành ${handCycle.generatedBy}.`;

  let summary = `Qua thị giác máy tính mã nguồn mở (${ocr.engineLabel}), cấu trúc lòng bàn tay cho thấy dáng tay hành ${dom} với tỷ lệ khung lòng bàn tay ${ocr.palmRatio} và độ vươn ngón ${ocr.fingerToPalmRatio}. ${interactionNote} Các đường chỉ chính thể hiện tư chất rõ nét, thích hợp xây dựng nền tảng sự nghiệp bền vững thay vì đi đường tắt.`;

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: "Xem Chỉ Tay Ngũ Hành & Phong Thủy",
      contextSummary: `Bàn tay hành ${dom}, tỷ lệ lòng tay ${ocr.palmRatio}, bản mệnh ${destiny?.napAm || dom}. Tương sinh ${handCycle.generatedBy}, tương khắc ${handCycle.overcomeBy}.`,
      userQuestion: focusQuestion,
    });
    if (hfNote) {
      summary += ` [Góc nhìn AI Qwen 2.5 cục bộ]: ${hfNote}`;
    }
  }

  const palmProfile = PALM_DOMAINS_BY_ELEMENT[dom];

  return {
    isValidSubject: true,
    invalidReason: "",
    title: `Thủ Tướng Hành ${dom} — ${
      destiny
        ? destiny.element === handCycle.overcomeBy || dom === natalCycle.overcomeBy
          ? `Cân Bằng Với Mệnh ${destiny.napAm}`
          : `Hợp Mệnh ${destiny.napAm}`
        : "Bản Đồ Vận Trình & Ngũ Hành"
    }`,
    archetypeLabel: `Bàn Tay Hành ${dom}`,
    elementalProfile: `${dom} · ${handCycle.generatedBy} sinh ${dom}`,
    summary,
    detectedFeatures: [
      {
        id: "life",
        name: "Đường Sinh Đạo",
        observation: `Quét được tại gò Kim Tinh với độ nét ${ocr.lineClarity.life}, độ mở ngón cái ${ocr.thumbSpanRatio}.`,
        meaning:
          ocr.lineClarity.life === "sâu rõ"
            ? "Sinh khí dồi dào, sức bền thể chất và khả năng phục hồi sau áp lực tốt; dễ thích nghi khi thay đổi môi trường sống hoặc công tác."
            : ocr.lineClarity.life === "thanh mảnh"
              ? "Tư chất tinh tế, nhạy với nhịp sinh học; khi giữ nếp ngủ nghỉ điều độ sẽ duy trì năng lượng rất bền bỉ."
              : "Nhiều nhánh nhỏ thể hiện đời sống giàu trải nghiệm, hay di chuyển hoặc đổi mới môi trường sống theo hướng tích cực.",
        x: ocr.pins.life.x,
        y: ocr.pins.life.y,
      },
      {
        id: "head",
        name: "Đường Trí Đạo",
        observation: `Chạy ngang trung tâm lòng tay với đường nét ${ocr.lineClarity.head}, tỷ lệ ngón trỏ/áp út ${ocr.indexToRingRatio}.`,
        meaning:
          ocr.indexToRingRatio >= 0.98
            ? "Tư duy mạch lạc, có tố chất hoạch định, thích làm chủ quy trình và ra quyết định dựa trên dữ kiện thực tế."
            : "Tư duy trực giác kết hợp sáng tạo linh hoạt, dễ nhìn ra cơ hội mới trong các lĩnh vực đòi hỏi gu thẩm mỹ và sự nhạy bén.",
        x: ocr.pins.head.x,
        y: ocr.pins.head.y,
      },
      {
        id: "heart",
        name: "Đường Tâm Đạo",
        observation: `Vùng dưới các ngón tay ghi nhận đường chỉ ${ocr.lineClarity.heart}, hài hòa cùng dáng tay hành ${dom}.`,
        meaning: palmProfile.heartNote,
        x: ocr.pins.heart.x,
        y: ocr.pins.heart.y,
      },
      {
        id: "fate",
        name: "Đường Sự Nghiệp",
        observation: `Trục dọc trung tâm hướng lên gò Thổ Tinh hiện nét ${ocr.lineClarity.fate}.`,
        meaning: palmProfile.fateNote,
        x: ocr.pins.fate.x,
        y: ocr.pins.fate.y,
      },
    ],
    fiveElements: {
      dominantElement: dom,
      supportingElement: handCycle.generatedBy,
      restrainingElement: handCycle.overcomeBy,
      yinYangNature,
      generatingCycleNote: `${handCycle.generatedBy} sinh ${dom}: ${interactionNote} Nên ưu tiên kết giao với người có tố chất hành ${handCycle.generatedBy} và bồi đắp năng lượng qua chất liệu ${FIVE_ELEMENTS_DATA[handCycle.generatedBy].material.toLowerCase()}.`,
      overcomingCycleNote: `${handCycle.overcomeBy} khắc ${dom}: Khi gặp áp lực mang tính xung khắc (${handCycle.overcomeBy}), tránh đối đầu trực diện; hãy dùng hành ${handCycle.generatedBy} làm cầu nối thông quan chuyển khắc thành sinh.`,
    },
    fengShuiHarmony: {
      auspiciousDirection: destiny?.kuaGroup
        ? `${handCycle.directions} (ưu tiên nhóm ${destiny.kuaGroup} · Quái ${destiny.kuaTrigram})`
        : `${handCycle.directions} (hướng vượng khí của hành ${dom})`,
      balancingColors: `${handCycle.colors} — vật liệu ${handCycle.material}`,
      livingSpaceTip: `Bàn làm việc xoay về hướng ${handCycle.directions.split(",")[0]}, giữ mặt bàn thoáng sáng, thêm điểm nhấn ${FIVE_ELEMENTS_DATA[handCycle.generatedBy].material.toLowerCase()} để kích hoạt khí Tương Sinh.`,
      dailyRitual: `Giữ nhịp sinh hoạt hài hòa vào ${FIVE_ELEMENTS_DATA[handCycle.overcomeBy].season.toLowerCase()}, dành 10 phút thư giãn mỗi sáng để giữ tâm trí thông suốt.`,
    },
    lifeDomains: {
      careerAndWealth: palmProfile.career,
      loveAndFamily: palmProfile.love,
      vitalityAndMind: palmProfile.vitality,
    },
    recommendedPaths: ELEMENT_CAREER_PATHS[dom],
    multiYearForecast: buildFiveElementYearForecast(natalEl),
    guidance: [
      `Phát huy thế mạnh của dáng tay hành ${dom} vào nhóm ngành ${ELEMENT_CAREER_PATHS[dom][0].toLowerCase()}.`,
      `Vận dụng vòng Tương Sinh (${handCycle.generatedBy} → ${dom}) qua màu sắc ${handCycle.colors.toLowerCase()} và cộng sự hợp hành.`,
      `Khi đứng trước quyết định lớn, giữ nhịp bình tĩnh đối chiếu thực tế thay vì bị cuốn theo áp lực tức thời.`,
    ],
    closingQuote: palmProfile.quote,
  };
}

export async function synthesizeFaceReading(params: {
  ocr: FaceOcrResult;
  destiny: BirthYearDestiny | null;
  birthDate?: string;
  gender?: string;
  focusQuestion?: string;
}): Promise<PalmFaceReading> {
  const { ocr, destiny, focusQuestion } = params;

  if (!ocr.valid) {
    return {
      isValidSubject: false,
      invalidReason: ocr.reason || "Không nhận diện được khuôn mặt chính diện đủ rõ.",
      title: "",
      archetypeLabel: "",
      elementalProfile: "",
      summary: "",
      detectedFeatures: [],
      fiveElements: {
        dominantElement: "Kim",
        supportingElement: "Thổ",
        restrainingElement: "Hỏa",
        yinYangNature: "",
        generatingCycleNote: "",
        overcomingCycleNote: "",
      },
      fengShuiHarmony: {
        auspiciousDirection: "",
        balancingColors: "",
        livingSpaceTip: "",
        dailyRitual: "",
      },
      lifeDomains: { careerAndWealth: "", loveAndFamily: "", vitalityAndMind: "" },
      recommendedPaths: [],
      multiYearForecast: [],
      guidance: [],
      closingQuote: "",
    };
  }

  const dom = ocr.faceElement;
  const faceCycle = FIVE_ELEMENTS_DATA[dom];
  const natalEl = destiny?.element || dom;
  const strongestThird =
    ocr.upperThirdPct >= ocr.middleThirdPct && ocr.upperThirdPct >= ocr.lowerThirdPct
      ? "Thượng Đình (Trán — Trí tuệ & Tiền vận)"
      : ocr.middleThirdPct >= ocr.lowerThirdPct
      ? "Trung Đình (Mắt Mũi — Nghị lực & Trung vận)"
      : "Hạ Đình (Miệng Cằm — Phúc đức & Hậu vận)";

  let summary = `Hệ thống nhận diện nhân tướng mã nguồn mở (${ocr.engineLabel}) đo được tỷ lệ Tam Đình ${ocr.upperThirdPct}% – ${ocr.middleThirdPct}% – ${ocr.lowerThirdPct}% với độ cân xứng ngũ quan ${ocr.symmetryScore}%, định hình khuôn mặt thuộc hành ${dom}. Điểm sáng nổi trội nằm ở ${strongestThird}, báo hiệu khí chất điềm đạm, có chiều sâu tư duy và khả năng kiến tạo vị thế riêng.`;

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: "Nhân Tướng Học Ngũ Hành & Phong Thủy",
      contextSummary: `Tướng diện hành ${dom}, Tam Đình ${ocr.upperThirdPct}-${ocr.middleThirdPct}-${ocr.lowerThirdPct}%, cân xứng ${ocr.symmetryScore}%, bản mệnh ${destiny?.napAm || dom}.`,
      userQuestion: focusQuestion,
    });
    if (hfNote) {
      summary += ` [Góc nhìn AI Qwen 2.5 cục bộ]: ${hfNote}`;
    }
  }

  const faceProfile = FACE_DOMAINS_BY_ELEMENT[dom];

  return {
    isValidSubject: true,
    invalidReason: "",
    title: `Nhân Tướng Hành ${dom} — Tam Đình ${ocr.upperThirdPct}/${ocr.middleThirdPct}/${ocr.lowerThirdPct}`,
    archetypeLabel: `Tướng Diện Hành ${dom}`,
    elementalProfile: `${dom} · Cân xứng ${ocr.symmetryScore}%`,
    summary,
    detectedFeatures: [
      {
        id: "forehead",
        name: "Thượng Đình (Vùng Trán)",
        observation: `Chiếm ${ocr.upperThirdPct}% tổng chiều cao khuôn mặt — đại diện cho tư duy, học vấn và tiền vận (trước tuổi 30).`,
        meaning:
          ocr.upperThirdPct >= 32
            ? "Thượng Đình đầy đặn, sáng sủa cho thấy tư duy sớm chín chắn, tiếp thu nhanh và dễ tạo nền tảng tri thức tốt từ tuổi trẻ."
            : "Tư duy thiên về thực chiến và học hỏi qua trải nghiệm thực tế; càng va chạm công việc cụ thể càng bén nhạy.",
        x: ocr.pins.forehead.x,
        y: ocr.pins.forehead.y,
      },
      {
        id: "eyes",
        name: "Ấn Đường & Ánh Mắt",
        observation: `Tọa độ trung tâm ngũ quan đạt độ cân xứng ${ocr.symmetryScore}%, khí sắc tập trung rõ.`,
        meaning:
          ocr.symmetryScore >= 88
            ? "Ngũ quan cân đối hài hòa cho thấy nội tâm vững vàng, dễ tạo thiện cảm và sự tin tưởng ngay lần gặp đầu."
            : "Đường nét giàu cá tính và biểu cảm linh hoạt — giữ ánh nhìn điềm tĩnh, cởi mở sẽ tăng mạnh duyên quý nhân.",
        x: ocr.pins.eyes.x,
        y: ocr.pins.eyes.y,
      },
      {
        id: "nose",
        name: "Trung Đình & Tài Bạch Cung (Mũi)",
        observation: `Trung Đình chiếm ${ocr.middleThirdPct}% khuôn mặt — chủ về ý chí, sự nghiệp và tài vận tuổi 30–50.`,
        meaning:
          ocr.middleThirdPct >= 35
            ? "Trung Đình nở rộng và nổi bật báo hiệu giai đoạn 30–50 tuổi có sức bật sự nghiệp mạnh, dễ nắm vai trò chủ chốt."
            : "Trung vận đi lên theo hướng tích lũy bền bỉ, thắng nhờ uy tín, tay nghề chắc và mối quan hệ lâu năm.",
        x: ocr.pins.nose.x,
        y: ocr.pins.nose.y,
      },
      {
        id: "chin",
        name: "Hạ Đình & Địa Các (Miệng – Cằm)",
        observation: `Hạ Đình chiếm ${ocr.lowerThirdPct}%, tỷ lệ hàm/gò má ${ocr.jawToCheekRatio} — chủ về hậu vận và phúc khí gia đạo.`,
        meaning:
          ocr.jawToCheekRatio >= 0.78
            ? "Khung hàm vững vàng thể hiện ý chí bền bỉ, càng lớn tuổi càng tích lũy được nền tảng tài sản và sự kính trọng từ người xung quanh."
            : "Đường nét hạ đình thanh thoát, nhanh nhạy với thẩm mỹ và giao tiếp; nuôi dưỡng sự kiên trì sẽ giúp hậu vận thêm phần an nhàn.",
        x: ocr.pins.chin.x,
        y: ocr.pins.chin.y,
      },
    ],
    fiveElements: {
      dominantElement: dom,
      supportingElement: faceCycle.generatedBy,
      restrainingElement: faceCycle.overcomeBy,
      yinYangNature: destiny
        ? `${destiny.yinYang} mệnh ${destiny.napAm} · Khí sắc hài hòa ${ocr.symmetryScore}%`
        : `Ngũ quan cân xứng ${ocr.symmetryScore}% — Âm Dương điều hòa`,
      generatingCycleNote: `${faceCycle.generatedBy} sinh ${dom}: Năng lượng hành ${faceCycle.generatedBy} giúp khí sắc khuôn mặt thêm tươi sáng, tinh thần minh mẫn và tăng duyên quý nhân trong hợp tác.`,
      overcomingCycleNote: `${faceCycle.overcomeBy} khắc ${dom}: Khi căng thẳng kéo dài khiến sắc diện mệt mỏi (tượng hành ${faceCycle.overcomeBy} lấn át), nên ưu tiên nghỉ ngơi đúng giờ và tiết chế nóng vội.`,
    },
    fengShuiHarmony: {
      auspiciousDirection: destiny?.kuaGroup
        ? `${faceCycle.directions} (ưu tiên ${destiny.kuaGroup} · Quái ${destiny.kuaTrigram})`
        : faceCycle.directions,
      balancingColors: `${faceCycle.colors} — chất liệu ${faceCycle.material}`,
      livingSpaceTip: `Giữ không gian trước mặt nơi làm việc quang đãng (Minh Đường rộng mở), ánh sáng ấm dịu chiếu đều để nuôi dưỡng thần khí và Ấn Đường.`,
      dailyRitual: `Giữ nụ cười thư thái và hít thở sâu trước các cuộc gặp quan trọng — trong Nhân Tướng học, "tâm an thì thần sáng, thần sáng thì vận hanh thông".`,
    },
    lifeDomains: {
      careerAndWealth: faceProfile.career,
      loveAndFamily: faceProfile.love,
      vitalityAndMind: faceProfile.vitality,
    },
    recommendedPaths: ELEMENT_CAREER_PATHS[dom],
    multiYearForecast: buildFiveElementYearForecast(natalEl),
    guidance: [
      `Phát huy thế mạnh tại ${strongestThird.toLowerCase()} để định vị giá trị cá nhân rõ nét.`,
      `Cân bằng Ngũ Hành bằng môi trường và màu sắc thuộc hành ${faceCycle.generatedBy} nhằm hóa giải áp lực hành ${faceCycle.overcomeBy}.`,
      `Tu dưỡng thần thái bình tĩnh và nụ cười cởi mở — đó là phép cải tướng bền vững nhất của cổ nhân.`,
    ],
    closingQuote: faceProfile.quote,
  };
}

export async function synthesizeTarotReading(params: {
  spreadLabel: string;
  philosophyLens: "balanced" | "daoism" | "confucianism";
  question: string;
  drawn: DrawnTarotCard[];
  destiny: BirthYearDestiny | null;
}): Promise<TarotReading> {
  const { spreadLabel, philosophyLens, question, drawn, destiny } = params;
  const primary = drawn[0];
  const last = drawn[drawn.length - 1];
  const reversedCount = drawn.filter((d) => d.reversed).length;
  const yangCount = drawn.filter((d) => !d.reversed).length;

  const lensSummary =
    philosophyLens === "daoism"
      ? "lăng kính Đạo Giáo (Vô Vi, thuận tự nhiên)"
      : philosophyLens === "confucianism"
      ? "lăng kính Nho Giáo (Trung Dung, tu thân nhập thế)"
      : "sự giao hòa Đạo Giáo (tâm tĩnh) và Nho Giáo (chí bền)";

  const tarotOpenings = [
    `Trải bài ${spreadLabel} mở mạch thông điệp đi từ lá ${primary.card.viName} (${primary.reversed ? "Ngược" : "Xuôi"}) đến ${last.card.viName} (${last.reversed ? "Ngược" : "Xuôi"}) qua ${lensSummary}. ${
      destiny ? `Soi cùng bản mệnh ${destiny.canChi} (${destiny.napAm}), ` : ""
    }trải bài cho thấy điều bạn quan tâm đang chạm điểm chuyển pha: nhìn thẳng gốc rễ trước rồi mới bước dứt khoát.`,
    `Lá mở đầu ${primary.card.viName} (${primary.reversed ? "Ngược" : "Xuôi"}) ghép với lá kết ${last.card.viName} (${last.reversed ? "Ngược" : "Xuôi"}) vẽ nên bức tranh rất rõ cho "${question.slice(0, 50)}". Dưới ${lensSummary}${
      destiny ? ` và khí chất ${destiny.napAm}` : ""
    }, lời nhắn trọng tâm là đi đúng nhịp thay vì cố ép kết quả quá sớm.`,
    `Giữa ${spreadLabel}, năng lượng chủ đạo dịch chuyển từ sắc thái "${primary.card.viName}" sang "${last.card.viName}". ${
      reversedCount > yangCount
        ? "Nhiều lá ngược nhắc bạn chậm lại một nhịp để tinh chỉnh từ bên trong;"
        : "Các lá xuôi mở thế thuận dòng để bạn mạnh dạn triển khai bước tiếp theo;"
    } tất cả đều xoay quanh ${lensSummary}.`,
  ];
  let coreMessage = tarotOpenings[(primary.card.id + last.card.id + drawn.length) % tarotOpenings.length];

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: "Tarot kết hợp Đạo Giáo & Nho Giáo",
      contextSummary: `Các lá bài: ${drawn
        .map((d) => `${d.position}: ${d.card.viName} (${d.reversed ? "Ngược" : "Xuôi"})`)
        .join("; ")}.`,
      userQuestion: question,
    });
    if (hfNote) {
      coreMessage += ` [Góc nhìn AI Qwen 2.5 cục bộ]: ${hfNote}`;
    }
  }

  const primaryEl = primary.card.element;
  const tarotActionByElement: Record<string, { step: string; affirmation: string }> = {
    Lửa: {
      step: `Bắt tay vào 1 hành động cụ thể ngay trong 48 giờ tới liên quan đến "${question.slice(0, 60)}" thay vì chỉ suy tính trên giấy.`,
      affirmation: "Ngọn lửa hành động đi cùng tâm thế điềm tĩnh sẽ mở ra cánh cửa mới.",
    },
    Nước: {
      step: `Dành một buổi tối lắng nghe cảm xúc thật của mình trước câu hỏi "${question.slice(0, 60)}", nói rõ điều bạn cần bằng sự chân thành.`,
      affirmation: "Lòng trong như nước phẳng, tự nhiên thấy rõ người đúng và đường sáng.",
    },
    Khí: {
      step: `Lập danh sách 2 lựa chọn sáng nhất cho "${question.slice(0, 60)}", trao đổi thẳng thắn với 1 người đáng tin cậy để chốt quyết định.`,
      affirmation: "Tư duy minh bạch và lời nói chuẩn mực là chiếc la bàn tốt nhất.",
    },
    Đất: {
      step: `Chia mục tiêu "${question.slice(0, 60)}" thành 3 việc nhỏ thực tế về thời gian và ngân sách, làm chắc từng bước một.`,
      affirmation: "Từng bước nhỏ bền bỉ hôm nay sẽ tạo nên thành quả vững vàng ngày mai.",
    },
  };
  const tarotFlavor = tarotActionByElement[primaryEl] || tarotActionByElement["Đất"];

  return {
    headline: `${primary.card.viName} & ${last.card.viName} — Thông Điệp Đông Tây Hợp Nhất`,
    coreMessage,
    daoistPerspective: {
      principle: primary.card.daoistArchetype.split("—")[0].trim(),
      insight: `Theo Đạo Đức Kinh, tinh thần của trải bài nhắc bạn ứng dụng "${primary.card.daoistArchetype}". ${
        reversedCount > 0
          ? "Sự xuất hiện của lá bài ngược báo hiệu có chỗ bạn đang cưỡng cầu hoặc nắm giữ quá chặt; hãy lùi lại nửa bước theo phép Vô Vi, để dòng chảy tự nhiên tự bộc lộ lối ra."
          : "Năng lượng các lá bài thuận dòng (xuôi chiều) cho thấy thời thế đang mở — chỉ cần giữ tâm thanh tĩnh như nước, thuận thế mà làm ắt thành tựu nhẹ nhàng."
      }`,
    },
    confucianPerspective: {
      virtue: last.card.confucianVirtue.split("—")[0].trim(),
      insight: `Dưới ánh sáng Nho Gia, hướng kết thúc của trải bài nhấn mạnh đức hạnh "${last.card.confucianVirtue}". Dù hoàn cảnh biến động ra sao, người quân tử lấy Tu Thân và chữ Tín làm gốc: làm trọn bổn phận hiện tại, hành xử hợp lễ nghĩa và giữ đạo Trung Dung thì không lo lệch hướng.`,
    },
    yinYangBalance: `Trải bài có ${yangCount} lá Xuôi (Dương — chủ động hiển lộ) và ${reversedCount} lá Ngược (Âm — nội quán chuyển hóa). ${
      yangCount >= reversedCount
        ? "Thế Dương đang chiếm ưu thế: hãy dùng sự quyết đoán nhập thế của Nho Gia để triển khai việc chính, nhưng nhớ giữ một khoảng lặng tĩnh tâm của Đạo Gia để khỏi nóng vội."
        : "Thế Âm đang dẫn dắt: đây là lúc cần lắng nghe nội tâm, củng cố nền tảng theo tinh thần Đạo Gia trước khi phát động bước tiến mới."
    }`,
    cardInterpretations: drawn.map((d) => ({
      position: d.position,
      cardTitle: `${d.card.numeral}. ${d.card.viName} (${d.card.name})`,
      orientation: d.reversed ? "Chiều Ngược" : "Chiều Xuôi",
      analysis: `${
        d.reversed ? d.card.reversedKeywords : d.card.uprightKeywords
      }. Xét theo Đạo Gia là "${d.card.daoistArchetype}"; xét theo Nho Gia là "${
        d.card.confucianVirtue
      }" — nhắc bạn ứng xử vừa linh hoạt vừa có nguyên tắc ở khía cạnh "${d.position}".`,
    })),
    actionSteps: [
      tarotFlavor.step,
      `Ứng dụng tinh thần "${last.card.viName}" (${last.reversed ? "nhìn lại và điều chỉnh nhẹ nhàng" : "phát huy trọn vẹn thế mạnh"}) trong giao tiếp và cam kết tuần này.`,
      philosophyLens === "daoism"
        ? "Buông bớt 1 nỗi lo ngoài tầm kiểm soát để giữ năng lượng cho điều thực sự quan trọng."
        : philosophyLens === "confucianism"
          ? "Chốt lịch hành động rõ ràng và giữ đúng chữ Tín với người đồng hành."
          : "Kết hợp nhịp tĩnh tâm quan sát (Đạo) với hành động đều đặn từng ngày (Nho) trong 14–21 ngày tới.",
    ],
    affirmation: tarotFlavor.affirmation,
  };
}

const LIFE_PATH_PROFILES: Record<
  number,
  { title: string; dive: string; strategy: string; careers: string[]; lessons: string[] }
> = {
  1: {
    title: "Người Tiên Phong & Kiến Tạo Độc Lập",
    dive: "Số Chủ Đạo 1 mang năng lượng khởi xướng mạnh mẽ, tư duy độc lập và khát khao tự mình mở lối. Bạn tỏa sáng nhất khi được trao quyền tự chủ thay vì bị gò bó trong khuôn mẫu cũ.",
    strategy: "Nên đi theo con đường tự chủ sự nghiệp, lãnh đạo dự án mới, khởi nghiệp hoặc chuyên gia dẫn đầu mảng ngách có dấu ấn cá nhân rõ nét.",
    careers: ["Nhà sáng lập / Tự mở kinh doanh riêng", "Giám đốc sản phẩm & Chiến lược thương hiệu", "Điều hành dự án & Mở rộng thị trường", "Chuyên gia cố vấn độc lập"],
    lessons: ["Rèn nghệ thuật lắng nghe và ủy quyền để đi xa cùng đội nhóm", "Kiểm soát cái tôi khi gặp ý kiến trái chiều", "Kiên trì hoàn tất chặng cuối thay vì chỉ hào hứng lúc khởi đầu"],
  },
  2: {
    title: "Người Kết Nối & Điều Hòa Sâu Sắc",
    dive: "Số Chủ Đạo 2 sở hữu trực giác tinh tế, năng lực thấu cảm và tài ngoại giao bẩm sinh. Bạn là chất keo gắn kết con người và hóa giải xung đột bằng sự mềm mỏng đầy trí tuệ.",
    strategy: "Nên đi theo hướng cố vấn chiến lược, đối tác đồng hành (co-founder vận hành/đối ngoại), quản trị nhân sự hoặc các ngành chăm sóc – giáo dục chuyên sâu.",
    careers: ["Quản trị nhân sự & Văn hóa tổ chức", "Chuyên gia ngoại giao, đối tác & đàm phán", "Tâm lý học, khai vấn (Coaching) & giáo dục", "Thiết kế trải nghiệm người dùng (UX)"],
  lessons: ["Học cách đặt ranh giới rõ ràng và nói không khi cần", "Tin vào trực giác cá nhân thay vì phụ thuộc sự công nhận của người khác", "Tăng tính quyết đoán trong các quyết định tài chính"],
  },
  3: {
    title: "Người Sáng Tạo & Truyền Cảm Hứng",
    dive: "Số Chủ Đạo 3 mang năng lượng biểu đạt rực rỡ, tư duy ngôn ngữ sắc bén và óc thẩm mỹ giàu sức sống. Bạn có khả năng biến ý tưởng phức tạp thành câu chuyện cuốn hút.",
    strategy: "Nên đi theo con đường sáng tạo nội dung, xây dựng thương hiệu, truyền thông, thiết kế, đào tạo hoặc kinh doanh các sản phẩm giàu tính thẩm mỹ.",
    careers: ["Giám đốc sáng tạo & Chiến lược thương hiệu", "Truyền thông, sản xuất nội dung & Diễn giả", "Thiết kế sản phẩm, kiến trúc & nghệ thuật số", "Marketing tăng trưởng & Phát triển cộng đồng"],
    lessons: ["Rèn kỷ luật hoàn thành mục tiêu dài hạn, tránh phân tán năng lượng", "Quản lý tài chính có hệ thống", "Chuyển hóa cảm xúc thất thường thành chiều sâu sáng tạo"],
  },
  4: {
    title: "Kiến Trúc Sư Nền Tảng & Kỷ Luật",
    dive: "Số Chủ Đạo 4 đại diện cho sự vững chắc, tư duy hệ thống và tinh thần trách nhiệm cao. Bạn xây dựng thành công bằng quy trình chuẩn xác, bền bỉ và đáng tin cậy.",
    strategy: "Nên đi theo con đường xây dựng hệ thống lõi, kỹ thuật chuyên sâu, tài chính – vận hành, bất động sản hoặc quản trị doanh nghiệp dài hạn.",
    careers: ["Quản trị vận hành & Chuỗi cung ứng", "Tài chính, kiểm toán & Quản lý dự án", "Xây dựng, kiến trúc, bất động sản & Pháp chế", "Kỹ sư hệ thống & Quản lý chất lượng"],
    lessons: ["Mở lòng đón nhận phương pháp đổi mới thay vì quá cứng nhắc", "Cân bằng giữa công việc và nghỉ ngơi tái tạo sức khỏe", "Tin tưởng và chia sẻ gánh nặng cùng cộng sự"],
  },
  5: {
    title: "Nhà Khai Phá Linh Hoạt & Đổi Mới",
    dive: "Số Chủ Đạo 5 yêu tự do, thích nghi cực nhanh và giàu năng lượng trải nghiệm. Bạn bứt phá mạnh mẽ trong những môi trường năng động, đa văn hóa và nhiều cơ hội sáng tạo.",
    strategy: "Nên đi theo hướng phát triển kinh doanh mở rộng, du lịch – trải nghiệm, truyền thông đa nền tảng, thương mại quốc tế hoặc mô hình làm việc linh hoạt tự chủ.",
    careers: ["Phát triển kinh doanh (BD) & Mở rộng thị trường", "Du lịch lữ hành, sự kiện & F&B sáng tạo", "Truyền thông, PR & Marketing thương hiệu", "Kinh doanh thương mại đa kênh & Xuất nhập khẩu"],
    lessons: ["Duy trì sự nhất quán đủ lâu để gặt hái quả ngọt thay vì bỏ dở sớm", "Thiết lập nguyên tắc tự do trong khuôn khổ tài chính", "Đào sâu chuyên môn cốt lõi song song với trải nghiệm rộng"],
  },
  6: {
    title: "Người Nuôi Dưỡng & Kiến Tạo Giá Trị Bền",
    dive: "Số Chủ Đạo 6 mang trái tim trách nhiệm, gu thẩm mỹ tinh tế và khát vọng tạo dựng không gian ấm áp, tử tế cho gia đình lẫn cộng đồng.",
    strategy: "Nên đi theo các ngành tạo giá trị chăm sóc bền vững: giáo dục, sức khỏe, thiết kế không gian, quản trị dịch vụ cao cấp hoặc doanh nghiệp định hướng cộng đồng.",
    careers: ["Giáo dục, đào tạo & Phát triển tài năng", "Y tế, dinh dưỡng & Chăm sóc sức khỏe toàn diện", "Thiết kế nội thất, kiến trúc & Nghệ thuật sống", "Quản trị dịch vụ khách hàng & Doanh nghiệp xã hội"],
    lessons: ["Yêu thương bản thân ngang bằng với sự chăm lo cho người khác", "Tránh cầu toàn quá mức dẫn đến tự tạo áp lực", "Cho người thân không gian tự lập thay vì bao bọc hết"],
  },
  7: {
    title: "Nhà Chiêm Nghiệm & Chuyên Gia Tri Thức",
    dive: "Số Chủ Đạo 7 có chiều sâu phân tích sắc sảo, khả năng tự học vượt trội và khát khao tìm đến bản chất chân thật của mọi vấn đề.",
    strategy: "Nên đi theo con đường chuyên gia đầu ngành, nghiên cứu học thuật, phân tích tài chính, cố vấn chiến lược hoặc giảng dạy chuyên sâu.",
    careers: ["Phân tích đầu tư, chiến lược & Kiểm định chất lượng", "Giảng viên, tác giả sách & Nhà nghiên cứu", "Cố vấn chuyên môn & Tâm lý học chiều sâu", "Khoa học dữ liệu, kỹ thuật phân tích & R&D"],
    lessons: ["Cởi mở kết nối và chia sẻ tri thức thay vì tự cô lập", "Biến lý thuyết sâu sắc thành hành động thực tế có giá trị kinh tế", "Cân bằng lý trí sắc bén với sự ấm áp trong giao tiếp"],
  },
  8: {
    title: "Nhà Điều Hành & Làm Chủ Nguồn Lực",
    dive: "Số Chủ Đạo 8 mang năng lượng thực thi mạnh mẽ, tầm nhìn tài chính nhạy bén và bản lĩnh dẫn dắt các mục tiêu quy mô lớn.",
    strategy: "Nên đi theo con đường quản trị điều hành, kinh doanh thương mại, đầu tư tài chính, bất động sản hoặc xây dựng tổ chức tạo giá trị kinh tế lớn.",
    careers: ["Điều hành doanh nghiệp & Quản lý cấp cao", "Tài chính doanh nghiệp, ngân hàng & Đầu tư", "Kinh doanh bất động sản & Thương mại quy mô lớn", "Luật kinh tế & Tư vấn tái cấu trúc"],
    lessons: ["Cân bằng tham vọng thành tựu với đời sống tinh thần và gia đình", "Dùng quyền lực đi kèm đạo đức và sự công tâm (Nho Gia)", "Quản trị rủi ro kỹ lưỡng trong các giai đoạn tăng trưởng nóng"],
  },
  9: {
    title: "Người Phụng Sự & Tầm Nhìn Nhân Văn",
    dive: "Số Chủ Đạo 9 sở hữu tầm nhìn rộng mở, lòng trắc ẩn sâu sắc và năng lực tổng hợp kinh nghiệm để tạo ảnh hưởng tích cực đến số đông.",
    strategy: "Nên đi theo các lĩnh vực tạo tác động xã hội rộng: giáo dục khai phóng, nghệ thuật nhân văn, quản trị cộng đồng, công nghệ vì con người hoặc tư vấn phát triển bền vững.",
    careers: ["Lãnh đạo tổ chức cộng đồng & Phát triển bền vững (ESG)", "Giáo dục, truyền thông nhân văn & Nghệ thuật", "Y tế cộng đồng, tâm lý & Hỗ trợ phát triển con người", "Kinh doanh thương hiệu mang sứ mệnh xã hội"],
    lessons: ["Học cách buông bỏ quá khứ và những mối quan hệ đã hết duyên", "Giữ thực tế tài chính vững để nuôi dưỡng lý tưởng lớn", "Đặt mục tiêu cụ thể từng bước thay vì ôm đồm quá nhiều việc"],
  },
  11: {
    title: "Bậc Thầy Trực Giác & Soi Sáng (Số 11)",
    dive: "Số Chủ Đạo Bậc Thầy 11 kết hợp sức mạnh khởi tạo của số 1 với trực giác sâu thẳm của số 2, mang sứ mệnh truyền cảm hứng và khai mở nhận thức mới.",
    strategy: "Nên đi theo con đường cố vấn tầm nhìn, sáng tạo đột phá, công nghệ giáo dục, tâm lý – khai vấn hoặc lãnh đạo bằng cảm hứng và giá trị tinh thần.",
    careers: ["Nhà khai vấn (Executive Coach) & Diễn giả", "Thiết kế sáng tạo, nghệ thuật & Truyền thông chiều sâu", "Nghiên cứu đổi mới, tâm lý & Giáo dục khai phóng", "Cố vấn chiến lược & Xây dựng cộng đồng tri thức"],
    lessons: ["Giữ đôi chân trên mặt đất bằng kỷ luật hằng ngày", "Chuyển hóa sự nhạy cảm thần kinh thành sức mạnh sáng tạo", "Tin vào trực giác nhưng luôn kiểm chứng bằng hành động cụ thể"],
  },
  22: {
    title: "Kiến Trúc Sư Vĩ Đại & Hiện Thực Hóa (Số 22)",
    dive: "Số Chủ Đạo Bậc Thầy 22 mang năng lực biến những tầm nhìn lớn lao thành hệ thống thực tiễn có sức ảnh hưởng bền vững lâu dài.",
    strategy: "Nên đi theo con đường xây dựng hạ tầng công nghệ, kiến trúc quy mô, tập đoàn đa ngành hoặc dự án giáo dục – cộng đồng mang tính biểu tượng.",
    careers: ["Kiến trúc sư trưởng hệ thống & Công nghệ lớn", "Sáng lập doanh nghiệp nền tảng & Quy hoạch đô thị", "Lãnh đạo dự án quốc tế & Quỹ đầu tư tác động", "Quản trị chiến lược dài hạn"],
    lessons: ["Chia tầm nhìn lớn thành từng cột mốc nhỏ để tránh quá tải", "Xây đội ngũ kế cận vững mạnh thay vì tự gánh mọi thứ", "Giữ tâm khiêm hạ giữa những thành tựu lớn"],
  },
  33: {
    title: "Bậc Thầy Dẫn Dắt & Chữa Lành (Số 33)",
    dive: "Số Chủ Đạo Bậc Thầy 33 hội tụ năng lượng sáng tạo và lòng bác ái sâu rộng, có sức lan tỏa tích cực qua giáo dục, nghệ thuật và nâng đỡ cộng đồng.",
    strategy: "Nên đi theo con đường đào tạo chuyên gia, xây dựng học viện, chăm sóc sức khỏe tinh thần hoặc lãnh đạo các sáng kiến nhân văn quy mô lớn.",
    careers: ["Nhà giáo dục, sáng lập học viện & Đào tạo", "Chuyên gia chữa lành, tâm lý & Sức khỏe toàn diện", "Nghệ thuật truyền cảm hứng & Xuất bản", "Lãnh đạo dự án cộng đồng & Thiện nguyện bền vững"],
    lessons: ["Chăm sóc năng lượng cá nhân trước khi gánh vác nỗi lo của người khác", "Cân bằng giữa lý tưởng phụng sự và quản trị tài chính minh bạch", "Kiên nhẫn để giá trị lan tỏa tự nhiên"],
  },
};

const PERSONAL_YEAR_THEMES: Record<number, { label: string; theme: string; opp: string; adv: string }> = {
  1: { label: "Năm Cá Nhân 1 · Khởi Đầu Chu Kỳ 9 Năm", theme: "Gieo Hạt Mới & Mở Lối Tự Chủ", opp: "Cơ hội đổi hướng công việc, khởi động dự án cá nhân hoặc bước vào vai trò chủ động hơn.", adv: "Mạnh dạn chọn 1 hướng đi cốt lõi và bắt tay triển khai sớm." },
  2: { label: "Năm Cá Nhân 2 · Kết Nối & Nuôi Dưỡng", theme: "Hợp Tác Chiến Lược & Tinh Chỉnh", opp: "Thuận lợi tìm cộng sự đồng điệu, xây dựng quan hệ đối tác và cải thiện chuyện tình cảm.", adv: "Kiên nhẫn lắng nghe, tránh nóng vội ép tiến độ khi hạt giống đang nảy mầm." },
  3: { label: "Năm Cá Nhân 3 · Sáng Tạo & Lan Tỏa", theme: "Tỏa Sáng Thương Hiệu Cá Nhân", opp: "Giao tiếp, truyền thông, học kỹ năng mới và mở rộng mạng lưới đều mang lại tin vui.", adv: "Giữ tập trung vào dự án chính, tránh dàn trải nguồn lực." },
  4: { label: "Năm Cá Nhân 4 · Xây Dựng Nền Móng", theme: "Kỷ Luật, Hệ Thống & Tích Lũy Bền", opp: "Rất tốt để chuẩn hóa quy trình, nâng cấp chuyên môn sâu và củng cố tài sản nền tảng.", adv: "Chú trọng sức khỏe, làm chắc từng bước thay vì tìm đường tắt." },
  5: { label: "Năm Cá Nhân 5 · Chuyển Mình & Bứt Phá", theme: "Đổi Mới Mạnh Mẽ & Mở Rộng Biên Độ", opp: "Xuất hiện bước ngoặt bất ngờ về môi trường làm việc, thị trường mới hoặc cơ hội di chuyển.", adv: "Linh hoạt đón nhận cái mới nhưng vẫn giữ nguyên tắc quản trị rủi ro." },
  6: { label: "Năm Cá Nhân 6 · Gia Đạo & Trách Nhiệm", theme: "Gắn Kết Gia Đình & Uy Tín Bền Vững", opp: "Thuận lợi ổn định tổ ấm, nâng cao chất lượng sống và gặt hái thành quả từ sự tận tâm.", adv: "Cân bằng trách nhiệm gia đình và sự nghiệp, đừng ôm hết áp lực vào mình." },
  7: { label: "Năm Cá Nhân 7 · Chiêm Nghiệm & Nâng Tầm", theme: "Đào Sâu Trí Tuệ & Chiến Lược Dài Hạn", opp: "Thời điểm vàng để học nâng cao, nghiên cứu chuyên sâu và tái định vị con đường sự nghiệp.", adv: "Ưu tiên chất lượng hơn số lượng, tránh đầu tư mạo hiểm thiếu phân tích." },
  8: { label: "Năm Cá Nhân 8 · Thu Hoạch & Thành Tựu", theme: "Tăng Trưởng Tài Chính & Vị Thế", opp: "Nỗ lực từ 7 năm trước kết trái: cơ hội thăng chức, tăng thu nhập và mở rộng quy mô rõ nét.", adv: "Hành xử minh bạch, quản trị dòng tiền chặt chẽ và tái đầu tư khôn ngoan." },
  9: { label: "Năm Cá Nhân 9 · Khép Lại & Chuyển Giao", theme: "Hoàn Tất Chu Kỳ Cũ, Chuẩn Bị Trang Mới", opp: "Thanh lọc dự án kém hiệu quả, hoàn thiện mục tiêu dang dở và tạo giá trị cho cộng đồng.", adv: "Mạnh dạn buông bỏ lối mòn cũ để sẵn sàng đón chu kỳ 9 năm mới rực rỡ hơn." },
};

const SOUL_URGE_MEANINGS: Record<number, string> = {
  1: "khát khao được tự chủ, đứng trên đôi chân mình và tạo dấu ấn riêng",
  2: "mong muốn sự hòa hợp, yêu thương chân thành và được thấu hiểu nhẹ nhàng",
  3: "khao khát thể hiện cảm xúc, sáng tạo nghệ thuật và lan tỏa niềm vui sống",
  4: "đề cao sự an toàn, trật tự, rõ ràng và cảm giác vững chắc trong cuộc sống",
  5: "yêu tự do, thích khám phá những trải nghiệm mới mẻ và không chịu được sự gò bó",
  6: "hướng về gia đình, chăm sóc người thân và kiến tạo không gian sống ấm áp, đẹp đẽ",
  7: "khao khát sự tĩnh lặng để hiểu sâu bản chất cuộc sống và nuôi dưỡng trí tuệ",
  8: "mong muốn đạt thành tựu thực tế, độc lập tài chính và khẳng định năng lực bản thân",
  9: "mang lý tưởng sẻ chia, muốn công việc của mình tạo giá trị tử tế cho nhiều người",
  11: "khao khát sống theo trực giác tinh tế và truyền cảm hứng tích cực cho người xung quanh",
  22: "ấp ủ ước mơ xây dựng những công trình hoặc dự án thực tế có sức ảnh hưởng lớn",
  33: "mong muốn nuôi dưỡng, giảng dạy và mang lại sự bình an cho cộng đồng",
};

const EXPRESSION_MEANINGS: Record<number, string> = {
  1: "khả năng khởi xướng nhanh, dám đi đầu và ra quyết định dứt khoát",
  2: "năng lực lắng nghe, hòa giải, chăm sóc đối tác và kết nối lòng người",
  3: "tài ăn nói duyên dáng, óc thẩm mỹ tươi sáng và sức sáng tạo cuốn hút",
  4: "năng lực tổ chức chặt chẽ, làm việc bền bỉ và xây dựng nền móng chắc tay",
  5: "khả năng xoay xở linh hoạt, giao tiếp đa dạng và nắm bắt xu hướng cực nhạy",
  6: "sự tận tâm, khéo vun vén, gu thẩm mỹ ấm áp và uy tín trong dịch vụ – chăm sóc",
  7: "tư duy phân tích sâu, khả năng tự nghiên cứu và cố vấn sắc bén",
  8: "bản lĩnh quản trị tiền bạc, điều hành nguồn lực và chốt mục tiêu lớn",
  9: "tầm nhìn bao quát, lòng nhân ái và tài truyền tải giá trị cộng đồng",
  11: "khả năng khai mở ý tưởng mới và dẫn dắt bằng cảm hứng",
  22: "năng lực biến kế hoạch lớn thành hệ thống vận hành trơn tru",
  33: "sức lan tỏa ấm áp qua giáo dục, nghệ thuật và chữa lành",
};

export async function synthesizeNumerologyReading(params: {
  fullName: string;
  birthDate: string;
  calc: NumerologyCalculation;
}): Promise<NumerologyReading> {
  const { fullName, calc } = params;
  const profile = LIFE_PATH_PROFILES[calc.lifePath] || LIFE_PATH_PROFILES[1];
  const py2026 = PERSONAL_YEAR_THEMES[calc.personalYear] || PERSONAL_YEAR_THEMES[1];

  const multiYearForecast: YearlyForecast[] = [0, 1, 2, 3, 4].map((offset) => {
    const year = 2026 + offset;
    const pyNum = ((calc.personalYear - 1 + offset) % 9) + 1;
    const info = PERSONAL_YEAR_THEMES[pyNum] || PERSONAL_YEAR_THEMES[1];
    return {
      year,
      cycleLabel: info.label,
      theme: info.theme,
      opportunity: info.opp,
      advice: info.adv,
    };
  });

  const numSeed = calc.lifePath * 7 + calc.expression * 11 + calc.soulUrge * 5 + calc.personalYear;
  const numOverviews = [
    `Bản đồ Pythagoras của ${fullName} nổi bật ở bộ ba Số Chủ Đạo ${calc.lifePath} (${profile.title}) · Sứ Mệnh ${calc.expression} · Linh Hồn ${calc.soulUrge}. Sự giao thoa này tạo nên phong cách sống có màu sắc riêng, càng đi đúng thế mạnh tự nhiên càng bật nhanh.`,
    `${fullName} mang trục năng lượng Đường Đời ${calc.lifePath} kết hợp Sứ Mệnh ${calc.expression}. Nếu Đường Đời là con đường bạn đi, thì Linh Hồn ${calc.soulUrge} chính là động cơ thầm lặng bên trong giúp bạn giữ lửa bền lâu.`,
    `Cấu trúc ${calc.lifePath} – ${calc.expression} – ${calc.soulUrge} cho thấy ${fullName} thuộc nhóm "${profile.title}" nhưng lại sở hữu chiều sâu riêng từ tên gọi. Năm 2026 (${py2026.label}) là dấu mốc đáng chú ý để bạn điều chỉnh nhịp tiến.`,
    `Nhìn vào ngày sinh và họ tên ${fullName}, nổi rõ dấu ấn Số Chủ Đạo ${calc.lifePath} đi cùng Nhân Cách ${calc.personality} và Linh Hồn ${calc.soulUrge} — sự kết hợp giữa cách người khác nhìn thấy bạn và khát khao sâu nhất bên trong tạo nên sức hút rất riêng.`,
  ];
  let overview = numOverviews[numSeed % numOverviews.length];

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: "Thần Số Học Pythagoras",
      contextSummary: `${fullName}, Đường Đời ${calc.lifePath}, Sứ Mệnh ${calc.expression}, Linh Hồn ${calc.soulUrge}, Năm Cá Nhân 2026 là ${calc.personalYear}.`,
    });
    if (hfNote) {
      overview += ` [Góc nhìn AI Qwen 2.5 cục bộ]: ${hfNote}`;
    }
  }

  const soulDesc = SOUL_URGE_MEANINGS[calc.soulUrge] || SOUL_URGE_MEANINGS[1];
  const expDesc = EXPRESSION_MEANINGS[calc.expression] || EXPRESSION_MEANINGS[1];

  return {
    archetypeTitle: profile.title,
    overview,
    lifePathDeepDive: profile.dive,
    soulAndExpressionSynergy: `Linh Hồn ${calc.soulUrge} cho thấy bên trong bạn ${soulDesc}. Khi kết hợp với Sứ Mệnh ${calc.expression} (${expDesc}) và Nhân Cách ${calc.personality}, bạn dễ hạnh phúc nhất khi chọn công việc vừa nuôi dưỡng cảm hứng thật vừa phát huy đúng tài năng tự nhiên này.`,
    birthChartAndArrows:
      calc.arrows.length > 0
        ? `Biểu đồ ngày sinh nổi bật với: ${calc.arrows
            .map((a) => `${a.name} (${a.summary})`)
            .join(" ")}`
        : "Các con số ngày sinh phân bổ hài hòa trên cả 3 trục Trí não – Cảm xúc – Thể chất, giúp bạn linh hoạt thích nghi với nhiều vai trò khác nhau.",
    personalYearForecast: `Năm 2026 là ${py2026.label} (${py2026.theme}). ${py2026.opp} ${py2026.adv}`,
    strategicDirection: profile.strategy,
    careerSuggestions: profile.careers,
    multiYearForecast,
    lifeLessons: profile.lessons,
  };
}

const ZODIAC_DEEP_PROFILES: Record<
  string,
  {
    color: string;
    time: string;
    ally: string;
    love: string;
    work: string;
    balance: string;
    advice: string;
  }
> = {
  aries: {
    color: "Đỏ san hô, cam ấm, trắng tinh khôi",
    time: "08:30 – 10:30",
    ally: "Sư Tử · Nhân Mã · Bảo Bình",
    love: "Bạch Dương thu hút bằng sự thẳng thắn và nhiệt thành; chủ động hẹn một buổi gặp vui vẻ hoặc nhắn lời khen trực tiếp sẽ làm không khí ấm hẳn lên.",
    work: "Cực hợp khởi động việc mới, chốt đề xuất nhanh và gỡ nút thắt tồn đọng; nhớ kiểm tra lại chi tiết nhỏ trước khi ký chốt.",
    balance: "Xả năng lượng dư bằng một buổi chạy bộ, tập thể thao hoặc đi dạo nhanh để đầu óc sáng và ngủ sâu.",
    advice: "Dũng khí đi đầu là lợi thế lớn nhất của Bạch Dương — chỉ cần thêm 5 giây bình tĩnh lắng nghe trước khi quyết là thắng trọn.",
  },
  taurus: {
    color: "Xanh olive, kem sữa, nâu caramel",
    time: "14:00 – 16:30",
    ally: "Xử Nữ · Ma Kết · Cự Giải",
    love: "Kim Ngưu thể hiện tình cảm qua sự chăm chút thực tế: một món ăn ngon, món quà nhỏ hay cái ôm ấm áp có sức nặng hơn vạn lời hoa mỹ.",
    work: "Tiến độ chắc tay, dễ ghi điểm về độ tin cậy và khả năng giữ tiền; thuận lợi rà soát ngân sách, định giá sản phẩm hoặc tích lũy dài hạn.",
    balance: "Tự thưởng cho mình một bữa ăn chỉn chu, mùi hương dễ chịu và không gian gọn gàng để nạp lại pin.",
    advice: "Đừng ngại thử một cách làm mới nhỏ xíu — sự bền bỉ của Kim Ngưu khi kết hợp thêm chút linh hoạt sẽ mở ra lộc bất ngờ.",
  },
  gemini: {
    color: "Vàng chanh nhạt, xanh trời, bạc sáng",
    time: "09:30 – 11:30",
    ally: "Thiên Bình · Bảo Bình · Bạch Dương",
    love: "Những cuộc trò chuyện dí dỏm và cởi mở là chất xúc tác tuyệt nhất của Song Tử; một tin nhắn hỏi thăm hài hước dễ kéo gần khoảng cách ngay lập tức.",
    work: "Ý tưởng nảy ra liên tục, rất hợp trao đổi đối tác, viết nội dung, bán hàng hoặc xử lý nhiều đầu việc linh hoạt — nhớ chốt ưu tiên 1 việc quan trọng nhất để hoàn thành dứt điểm.",
    balance: "Tạm rời màn hình 20 phút buổi tối, đọc vài trang sách hoặc viết nhanh suy nghĩ ra giấy để đầu óc nhẹ tênh.",
    advice: "Tài ăn nói và sự nhanh nhạy đang lên điểm — chọn đúng 1 mục tiêu sáng nhất để dồn lực sẽ ra kết quả rất ấn tượng.",
  },
  cancer: {
    color: "Trắng ngọc trai, xanh biển dịu, bạc",
    time: "18:30 – 20:30",
    ally: "Bọ Cạp · Song Ngư · Kim Ngưu",
    love: "Cự Giải tỏa ra cảm giác ấm áp và an toàn tự nhiên; hãy nói rõ điều bạn mong muốn với người thương thay vì giữ trong lòng rồi tự buồn.",
    work: "Trực giác nhạy với tâm lý khách hàng và đồng nghiệp giúp bạn xử lý tình huống cực khéo; hợp chăm sóc khách hàng, dịch vụ, ẩm thực hoặc tổ chức đội nhóm.",
    balance: "Ở gần người thân yêu, nấu một món ấm bụng hoặc dọn nhẹ góc phòng giúp tinh thần Cự Giải bình yên ngay.",
    advice: "Trái tim ấm áp là món quà lớn của bạn — hãy đặt ranh giới dịu dàng để vừa thương người vừa bảo vệ năng lượng của chính mình.",
  },
  leo: {
    color: "Vàng hổ phách, đỏ đô, đen ánh kim",
    time: "10:00 – 12:00",
    ally: "Bạch Dương · Nhân Mã · Thiên Bình",
    love: "Sư Tử rực rỡ và hào phóng trong tình yêu; dành lời khen chân thành và lắng nghe câu chuyện của đối phương sẽ khiến tình cảm ngọt ngào hơn gấp đôi.",
    work: "Thời điểm rất sáng để trình bày ý tưởng, đứng mũi chịu sào, làm thương hiệu cá nhân hoặc dẫn dắt nhóm chốt mục tiêu.",
    balance: "Cười thật nhiều, mặc bộ đồ khiến bạn tự tin nhất và ngủ đủ giấc để giữ phong độ rạng rỡ.",
    advice: "Sức hút của Sư Tử mạnh nhất khi bạn tỏa sáng bằng sự rộng lượng — nâng người khác lên một chút, vị thế của bạn càng vững vàng.",
  },
  virgo: {
    color: "Xanh rêu, trắng kem, ghi xám thanh lịch",
    time: "08:00 – 10:00",
    ally: "Kim Ngưu · Ma Kết · Cự Giải",
    love: "Xử Nữ quan tâm sâu sắc qua từng chi tiết nhỏ; thử thả lỏng bớt tiêu chuẩn hoàn hảo và tận hưởng sự dễ thương tự nhiên của đối phương nhé.",
    work: "Óc quan sát tinh tường giúp bạn bắt lỗi sớm và tối ưu quy trình cực mượt; hợp kiểm soát chất lượng, tài chính, lập kế hoạch và chăm sóc sức khỏe.",
    balance: "Sắp xếp lại danh sách việc cần làm gọn còn 3 mục chính và thưởng cho mình 15 phút trà ấm không suy nghĩ.",
    advice: "Làm tốt 85% và hoàn thành đúng lúc thường mang lại hạnh phúc lớn hơn chờ đợi 100% hoàn hảo.",
  },
  libra: {
    color: "Hồng phấn trầm, xanh pastel, vàng champagne",
    time: "15:00 – 17:30",
    ally: "Song Tử · Bảo Bình · Sư Tử",
    love: "Thiên Bình có sức hút thanh lịch và biết tạo không khí dễ chịu; rất hợp hẹn hò nhẹ nhàng, làm hòa hiểu lầm hoặc mở lòng với kết nối mới.",
    work: "Thế mạnh ngoại giao, thẩm mỹ và đàm phán phát huy rõ rệt — dễ chốt hợp tác đôi bên cùng có lợi hoặc ghi điểm ở các mảng thiết kế, thương hiệu, nhân sự.",
    balance: "Nghe nhạc dịu, chăm chút không gian đẹp mắt quanh mình và đừng quá bận tâm làm hài lòng tất cả mọi người.",
    advice: "Cân bằng là nghệ thuật, nhưng đôi khi quyết nhanh theo trực giác đầu tiên lại đưa Thiên Bình đến kết quả đẹp nhất.",
  },
  scorpio: {
    color: "Đỏ rượu vang, đen huyền, xanh lam đậm",
    time: "19:30 – 21:30",
    ally: "Cự Giải · Song Ngư · Ma Kết",
    love: "Bọ Cạp yêu sâu sắc và hết lòng; chia sẻ thêm một chút cảm xúc thật thay vì giữ vẻ bí ẩn sẽ giúp người thương thêm tin tưởng và gắn bó.",
    work: "Khả năng tập trung cao độ giúp bạn giải quyết những bài toán khó nhất; thuận lợi nghiên cứu sâu, đàm phán tài chính, đầu tư hoặc tái cấu trúc việc cũ.",
    balance: "Dành thời gian riêng yên tĩnh, tắm nước ấm hoặc tập thở sâu để gột bỏ áp lực tích tụ.",
    advice: "Sự sắc bén của Bọ Cạp nhìn thấu bản chất vấn đề — hãy dùng trực giác đó để chọn đúng người đồng hành và buông bớt chuyện cũ.",
  },
  sagittarius: {
    color: "Tím đậm, xanh coban, cam đất",
    time: "10:30 – 12:30",
    ally: "Bạch Dương · Sư Tử · Bảo Bình",
    love: "Nhân Mã mang lại tiếng cười và cảm giác tự do; một chuyến đi nhỏ, quán mới hay trải nghiệm thú vị cùng nhau sẽ thổi làn gió tươi mát cho tình cảm.",
    work: "Tầm nhìn rộng giúp bạn nhìn thấy cơ hội mới trong kinh doanh, du lịch, giáo dục hoặc mở rộng thị trường — nhớ gắn ước mơ với lịch hành động cụ thể.",
    balance: "Ra ngoài hít gió trời, đổi không gian làm việc hoặc học một mẹo mới thú vị để tinh thần luôn phấn chấn.",
    advice: "Lạc quan là nam châm hút may của Nhân Mã — giữ trọn lời hứa nhỏ mỗi ngày sẽ biến cảm hứng thành thành tựu thật.",
  },
  capricorn: {
    color: "Nâu espresso, xám than, xanh thông",
    time: "13:30 – 16:00",
    ally: "Kim Ngưu · Xử Nữ · Bọ Cạp",
    love: "Ma Kết trầm ổn và đáng tin cậy bậc nhất; dành trọn một buổi tối không bàn chuyện công việc bên người thương sẽ mang lại sự ấm áp khó ngờ.",
    work: "Kỷ luật thép và tầm nhìn dài hạn giúp bạn vững bước tiến lên; rất thuận cho quản lý, bất động sản, tài chính, lập kế hoạch quý hoặc thương lượng đãi ngộ.",
    balance: "Cho phép bản thân nghỉ ngơi mà không thấy áy náy — thư giãn tốt giúp hiệu suất ngày mai tăng gấp đôi.",
    advice: "Đỉnh núi nào Ma Kết cũng leo được, nhưng nhớ dừng lại ngắm cảnh và mỉm cười trên đường đi nhé.",
  },
  aquarius: {
    color: "Xanh điện dịu, bạc ánh trăng, tím khói",
    time: "11:00 – 13:00",
    ally: "Song Tử · Thiên Bình · Nhân Mã",
    love: "Bảo Bình yêu thích sự đồng điệu trí tuệ và tôn trọng tự do; một cuộc trò chuyện cởi mở về ước mơ tương lai sẽ kéo hai bạn lại gần hơn rất nhiều.",
    work: "Tư duy khác biệt giúp bạn bật ra giải pháp độc đáo; hợp xây dựng cộng đồng, sáng tạo sản phẩm mới, truyền thông hoặc hợp tác nhóm cởi mở.",
    balance: "Gặp gỡ một người bạn thú vị hoặc dành 30 phút cho sở thích riêng để làm mới nguồn cảm hứng.",
    advice: "Ý tưởng của Bảo Bình thường đi trước một nhịp — trình bày thật đơn giản, dễ hiểu là mọi người sẽ ủng hộ ngay.",
  },
  pisces: {
    color: "Xanh ngọc bích, tím oải hương, trắng sữa",
    time: "19:00 – 21:00",
    ally: "Cự Giải · Bọ Cạp · Kim Ngưu",
    love: "Song Ngư dịu dàng, lãng mạn và cực kỳ tinh tế; trực giác tình cảm đang rất nhạy, dễ đón nhận tín hiệu ấm áp hoặc sự quan tâm bất ngờ.",
    work: "Óc tưởng tượng và sự thấu cảm tỏa sáng trong nghệ thuật, thiết kế, ẩm thực – làm bánh, chăm sóc sức khỏe, tư vấn và sáng tạo nội dung.",
    balance: "Nghe một bản nhạc nhẹ, uống trà ấm và ngủ sớm giúp trực giác của Song Ngư luôn trong trẻo.",
    advice: "Mơ mộng là nguồn năng lượng đẹp của bạn — ghép thêm một kế hoạch 3 bước gọn gàng sẽ biến điều đẹp đẽ thành hiện thực.",
  },
};

export async function synthesizeZodiacReading(params: {
  sign: ZodiacSign;
  period: "daily" | "weekly" | "monthly" | "compatibility";
  partnerSign?: ZodiacSign;
}): Promise<ZodiacReading> {
  const { sign, period, partnerSign } = params;
  const isCompat = period === "compatibility" && partnerSign;
  const profile = ZODIAC_DEEP_PROFILES[sign.id] || ZODIAC_DEEP_PROFILES.leo;

  if (isCompat && partnerSign) {
    const partnerProfile = ZODIAC_DEEP_PROFILES[partnerSign.id] || ZODIAC_DEEP_PROFILES.aries;
    const sameEl = sign.element === partnerSign.element;
    const harmonicPairs =
      (sign.element === "Lửa" && partnerSign.element === "Khí") ||
      (sign.element === "Khí" && partnerSign.element === "Lửa") ||
      (sign.element === "Đất" && partnerSign.element === "Nước") ||
      (sign.element === "Nước" && partnerSign.element === "Đất");

    const theme = sameEl
      ? "Đồng Nguyên Tố · Bắt Sóng Cực Nhanh"
      : harmonicPairs
      ? "Bổ Trợ Tự Nhiên · Dễ Đồng Hành Lâu Dài"
      : "Tương Phản Hút Nhau · Bồi Đắp Qua Thấu Hiểu";

    let overview = `Sự kết hợp giữa ${sign.viName} (${sign.element}, chủ tinh ${sign.ruler}) và ${partnerSign.viName} (${partnerSign.element}, chủ tinh ${partnerSign.ruler}) tạo nên bức tranh "${theme}". ${
      sameEl
        ? "Cùng chung nguyên tố nên hai bạn hiểu nhau rất nhanh, chỉ cần nhường nhau một nhịp khi cùng nóng hoặc cùng bướng."
        : harmonicPairs
          ? "Năng lượng hai cung nuôi dưỡng nhau tự nhiên — một người khơi nguồn hứng khởi, người kia giữ nhịp bền bỉ."
          : "Hai bạn mang hai góc nhìn khác biệt — khi tôn trọng nhịp sống riêng sẽ trở thành mảnh ghép bổ khuyết cực kỳ đắt giá cho nhau."
    }`;

    if (isLocalLlmReady()) {
      const hfNote = await generateHuggingFaceCommentary({
        topic: "Độ hòa hợp 2 Cung Hoàng Đạo",
        contextSummary: `${sign.viName} (${sign.element}) và ${partnerSign.viName} (${partnerSign.element}) — ${theme}.`,
      });
      if (hfNote) overview += ` [AI Qwen 2.5]: ${hfNote}`;
    }

    return {
      title: `Hòa Hợp Chiêm Tinh: ${sign.viName} & ${partnerSign.viName}`,
      celestialTheme: theme,
      overview,
      loveAndConnection: `${sign.viName} nổi bật ở nét ${sign.traits.toLowerCase()} còn ${partnerSign.viName} mang sắc thái ${partnerSign.traits.toLowerCase()} ${
        sameEl || harmonicPairs
          ? "Dễ tạo nhiều khoảnh khắc vui vẻ, ăn ý từ những câu chuyện đời thường."
          : "Nên thống nhất cách nói chuyện nhẹ nhàng mỗi khi khác quan điểm để giữ ấm lửa tình."
      }`,
      workAndFinance: `Khi kết hợp làm việc, ${sign.viName} mang lại thế mạnh của nguyên tố ${sign.element}, còn ${partnerSign.viName} bổ sung góc nhìn của nguyên tố ${partnerSign.element} — phân vai rõ ngay từ đầu sẽ rất hiệu quả.`,
      innerBalance: `Gợi ý chung: chọn khung giờ đẹp ${profile.time} hoặc ${partnerProfile.time} cho những buổi trò chuyện quan trọng và trải nghiệm mới cùng nhau.`,
      harmonicAttributes: {
        color: profile.color,
        number: `${((sign.startMonth + partnerSign.startMonth) % 9) + 1} · ${((sign.startDay + partnerSign.startDay) % 9) + 1}`,
        bestTime: profile.time,
        companionSign: partnerSign.viName,
      },
      advice: `Điều khiến ${sign.viName} và ${partnerSign.viName} đi đường dài cùng nhau chính là sự tò mò, tôn trọng và cùng cười trước những khác biệt dễ thương.`,
    };
  }

  const periodText =
    period === "daily" ? "hôm nay" : period === "weekly" ? "tuần này" : "tháng này";
  const periodFocus =
    period === "daily"
      ? "Chú trọng tinh thần vui vẻ, xử lý gọn việc trước mắt và tận hưởng niềm vui nhỏ trong ngày."
      : period === "weekly"
        ? "Tuần này thích hợp sắp xếp lịch rõ ràng từ đầu tuần, chốt cuộc hẹn quan trọng vào giữa tuần và nạp lại năng lượng cuối tuần."
        : "Tháng này mở ra nhịp chuyển biến rõ rệt cho kế hoạch dài hơi — ưu tiên chất lượng mối quan hệ và tài chính bền vững.";

  let overview = `Trong chu kỳ ${periodText}, chòm sao ${sign.viName} (nguyên tố ${sign.element}, nhóm ${sign.modality}, chủ tinh ${sign.ruler}) phát huy rõ nét khí chất "${sign.traits}". ${periodFocus}`;

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: `Chiêm tinh ${sign.viName} ${periodText}`,
      contextSummary: `${sign.viName}, nguyên tố ${sign.element}, chủ tinh ${sign.ruler}.`,
    });
    if (hfNote) overview += ` [AI Qwen 2.5]: ${hfNote}`;
  }

  return {
    title: `Bản Đồ Sao ${sign.viName} — Vận Trình ${period === "daily" ? "Hôm Nay" : period === "weekly" ? "Tuần Này" : "Tháng Này"}`,
    celestialTheme: `Vượng Khí ${sign.element} · Chủ Tinh ${sign.ruler}`,
    overview,
    loveAndConnection: profile.love,
    workAndFinance: profile.work,
    innerBalance: profile.balance,
    harmonicAttributes: {
      color: profile.color,
      number: String(((sign.startMonth * 2 + sign.startDay) % 9) + 1),
      bestTime: profile.time,
      companionSign: profile.ally,
    },
    advice: profile.advice,
  };
}

const TRIGRAM_GUIDANCE: Record<
  string,
  { doItem: string; avoidItem: string; proverb: string }
> = {
  Càn: {
    doItem: "Chủ động đứng ra dẫn dắt, đặt mục tiêu rõ ràng và hành động dứt khoát theo chính đạo",
    avoidItem: "Tự mãn, nóng vội tiến quá mức khi chưa chuẩn bị kỹ hậu phương",
    proverb: "Thiên hành kiện, quân tử dĩ tự cường bất tức — bền bỉ vươn lên ắt hanh thông.",
  },
  Khôn: {
    doItem: "Lắng nghe, bao dung, chăm lo nền tảng và đồng hành hỗ trợ đội nhóm/đối tác",
    avoidItem: "Cứng đầu tranh thắng hơn thua hoặc tự ôm hết áp lực mà không chia sẻ",
    proverb: "Địa thế Khôn, quân tử dĩ hậu đức tải vật — lấy đức dày và sự mềm mại để thu phục lòng người.",
  },
  Chấn: {
    doItem: "Bắt đầu bước khởi động mới thật nhanh nhạy, biến thay đổi bất ngờ thành cơ hội bật lên",
    avoidItem: "Hoảng loạn trước biến động nhỏ hoặc hành động hấp tấp thiếu kiểm tra",
    proverb: "Sấm vang mở trời mới — giữ tâm vững giữa biến động thì thời cơ tự hiện ra.",
  },
  Tốn: {
    doItem: "Mềm dẻo thương lượng, thấm dần từng bước như gió nhẹ và tận dụng quan hệ ngoại giao",
    avoidItem: "Do dự quá lâu khiến cơ hội trôi qua hoặc đổi ý liên tục giữa chừng",
    proverb: "Gió lành thấm sâu — kiên trì mềm mỏng lại đi xa hơn sức ép cưỡng cầu.",
  },
  Khảm: {
    doItem: "Giữ bình tĩnh quan sát kỹ rủi ro, chuẩn bị phương án dự phòng và đi chậm chắc qua đoạn khó",
    avoidItem: "Đánh cược liều lĩnh, tin lời hứa suông hoặc bỏ cuộc khi gặp trở ngại đầu tiên",
    proverb: "Nước chảy qua khe hiểm vẫn ra biển lớn — giữ lòng thành tín ắt vượt mọi thử thách.",
  },
  Ly: {
    doItem: "Trình bày minh bạch, làm nổi bật giá trị thật và dựa vào người đồng hành đáng tin cậy",
    avoidItem: "Nóng nảy bộc phát cảm xúc hoặc chỉ chú trọng hình thức bề ngoài mà thiếu chiều sâu",
    proverb: "Ánh sáng rực rỡ nhờ có điểm tựa — tâm sáng và việc minh bạch sẽ tự hút quý nhân.",
  },
  Cấn: {
    doItem: "Tạm dừng lại kiểm điểm, củng cố nội lực, học thêm kiến thức và đợi thời điểm chín muồi",
    avoidItem: "Cố đấm ăn xôi hoặc ép tiến độ khi các điều kiện khách quan chưa sẵn sàng",
    proverb: "Vững như núi non — biết dừng đúng lúc chính là trí tuệ cao nhất để bước tiếp xa hơn.",
  },
  Đoài: {
    doItem: "Giao tiếp cởi mở, mang lại niềm vui cho đối tác và chốt thỏa thuận trên tinh thần đôi bên cùng vui",
    avoidItem: "Nói lời thiếu suy nghĩ, cả nể hứa quá khả năng hoặc chủ quan sau thắng lợi nhỏ",
    proverb: "Hòa khí sinh tài — lời nói ấm áp và sự chân thành mở ra muôn cửa thuận lợi.",
  },
};

const CHANGING_LINE_NOTES: Record<number, string> = {
  1: "Hào 1 (Khởi đầu): sự việc mới chớm manh nha, cần chuẩn bị nền kỹ và chưa nên vội phô trương.",
  2: "Hào 2 (Nền tảng): vị trí đắc trung, dễ gặp người hỗ trợ tốt nếu giữ thái độ khiêm tốn và thực tế.",
  3: "Hào 3 (Chuyển tiếp): giai đoạn nhiều thử thách và ngã rẽ, nên cẩn trọng lời nói và hợp đồng.",
  4: "Hào 4 (Cận kề cơ hội): cơ hội đang tới rất gần, cần linh hoạt phối hợp và tránh vượt quyền.",
  5: "Hào 5 (Đỉnh cao – Quân vị): thời vận sáng rõ nhất, thuận lợi ra quyết định chính và gặt hái thành quả.",
  6: "Hào 6 (Cực điểm – Chuyển chu kỳ): mọi việc đã tới độ chín muồi hoặc sắp đổi chiều, nên biết thu gọn đúng lúc.",
};

function extractTrigramKey(trigramLabel: string): string {
  for (const key of Object.keys(TRIGRAM_GUIDANCE)) {
    if (trigramLabel.includes(key)) return key;
  }
  return "Càn";
}

export async function synthesizeIChingReading(params: {
  question: string;
  category: string;
  hexagram: IChingHexagram;
  changingLines: number[];
  yangCount: number;
  destiny: BirthYearDestiny | null;
}): Promise<IChingReading> {
  const { question, category, hexagram, changingLines, yangCount, destiny } = params;
  const yinCount = 6 - yangCount;
  const hasChanging = changingLines.length > 0;
  const upperKey = extractTrigramKey(hexagram.upperTrigram);
  const lowerKey = extractTrigramKey(hexagram.lowerTrigram);
  const upperGuide = TRIGRAM_GUIDANCE[upperKey];
  const lowerGuide = TRIGRAM_GUIDANCE[lowerKey];

  let answerToQuestion = `Với câu hỏi về ${category.toLowerCase()} ("${question}"), bạn gieo được Quẻ số ${hexagram.number} — ${hexagram.name} (${hexagram.hanViet}). Ý tượng cốt lõi của quẻ: ${hexagram.essence} ${
    destiny
      ? `Đối chiếu với bản mệnh ${destiny.canChi} (${destiny.napAm}, hành ${destiny.element}), thời vận khuyên bạn kết hợp khí chất ${lowerKey} ở bên trong với cách ứng xử ${upperKey} ở bên ngoài.`
      : `Nội quái ${lowerKey} gặp Ngoại quái ${upperKey} nhắc bạn tiến thoái đúng nhịp thời thế.`
  }`;

  if (isLocalLlmReady()) {
    const hfNote = await generateHuggingFaceCommentary({
      topic: "Kinh Dịch & Âm Dương Phong Thủy",
      contextSummary: `Quẻ ${hexagram.number} ${hexagram.name} (${hexagram.upperTrigram} trên ${hexagram.lowerTrigram}), ý tượng: ${hexagram.essence}.`,
      userQuestion: question,
    });
    if (hfNote) answerToQuestion += ` [AI Qwen 2.5]: ${hfNote}`;
  }

  const changingDetail = hasChanging
    ? `Quẻ có hào động tại Hào ${changingLines.join(", ")}: ${changingLines
        .slice(0, 2)
        .map((n) => CHANGING_LINE_NOTES[n] || "")
        .join(" ")}`
    : "Quẻ tĩnh (không có hào động) biểu thị cục diện tương đối ổn định — kết quả phụ thuộc chủ yếu vào sự kiên định và nhất quán từ phía bạn.";

  const categoryDo =
    category.includes("Tài lộc")
      ? "Rà soát dòng tiền thực tế, ưu tiên kênh chắc chắn và tránh dồn vốn theo tâm lý đám đông"
      : category.includes("Tình duyên")
        ? "Mở lòng lắng nghe và chia sẻ chân thành thay vì suy đoán trong im lặng"
        : category.includes("Phong Thủy")
          ? "Dọn gọn lối đi, mở sáng góc bàn làm việc và bổ sung vật liệu hợp hành bản mệnh"
          : "Chốt 1 đầu việc quan trọng nhất trong tuần này để tạo đà hanh thông rõ ràng";

  return {
    verdictLabel:
      yangCount >= 4
        ? "Dương Khí Thịnh · Chủ Động Khai Mở"
        : yinCount >= 4
        ? "Âm Khí Nhu Hòa · Tĩnh Tâm Tích Lũy"
        : "Âm Dương Quân Bình · Thuận Thế Hành Đạo",
    hexagramMeaning: `Thượng Quái ${hexagram.upperTrigram} kết hợp Hạ Quái ${hexagram.lowerTrigram} tạo nên tượng ${hexagram.name}. ${hexagram.essence}`,
    answerToQuestion,
    changingLinesInsight: changingDetail,
    yinYangFengShui: {
      yinYangState: `Tỷ lệ ${yangCount} hào Dương / ${yinCount} hào Âm: ${
        yangCount > yinCount
          ? "Thế Dương mạnh, thích hợp hành động minh bạch nhưng cần tiết chế nóng nảy."
          : yinCount > yangCount
          ? "Thế Âm dày, nên lấy nhu thắng cương, kiên nhẫn quan sát và bồi đắp nội lực."
          : "Âm Dương cân bằng 3–3, thuận lợi dung hòa lợi ích đôi bên và đàm phán."
      }`,
      fiveElementsNote: destiny
        ? `Thượng Quái ${hexagram.upperTrigram} và Hạ Quái ${hexagram.lowerTrigram} tác động vào bản mệnh hành ${destiny.element} (${destiny.napAm}). Hãy ưu tiên năng lượng hành ${destiny.cycle.generatedBy} để kích sinh và giảm áp lực từ hành ${destiny.cycle.overcomeBy}.`
        : `Tương tác giữa Thượng Quái ${hexagram.upperTrigram} và Hạ Quái ${hexagram.lowerTrigram} nhắc bạn giữ dòng khí lưu thông hài hòa giữa mục tiêu bên ngoài và nội lực bên trong.`,
      fengShuiAdjustment: destiny?.kuaGroup
        ? `Ưu tiên bố trí bàn làm việc theo nhóm ${destiny.kuaGroup} (${destiny.kuaTrigram}), giữ lối đi thông thoáng, tăng ánh sáng ấm dịu và thêm yếu tố ${FIVE_ELEMENTS_DATA[destiny.cycle.generatedBy].material.toLowerCase()}.`
        : "Giữ không gian làm việc gọn gàng, thông gió tự nhiên và mở sáng góc phía Đông hoặc Đông Nam để kích hoạt sinh khí mới.",
    },
    dosAndDonts: {
      shouldDo: [upperGuide.doItem, lowerGuide.doItem, categoryDo],
      shouldAvoid: [
        upperGuide.avoidItem,
        lowerGuide.avoidItem,
        "Bỏ qua tín hiệu thực tế chỉ vì cảm xúc nhất thời",
      ],
    },
    proverb: upperGuide.proverb,
  };
}
