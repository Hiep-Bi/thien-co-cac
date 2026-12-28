import { ElementName } from "../utils/fiveElements";

export interface BaziSpecialPattern {
  id: string;
  badge: string;
  title: string;
  meaning: string;
  tone: "gold" | "emerald" | "sky" | "rose";
}

export type BirthSeason = "Xuân" | "Hạ" | "Thu" | "Đông";

export function getSeasonFromMonthBranch(monthBranchIdx: number): BirthSeason {
  // Dần(2), Mão(3), Thìn(4) -> Xuân
  // Tỵ(5), Ngọ(6), Mùi(7) -> Hạ
  // Thân(8), Dậu(9), Tuất(10) -> Thu
  // Hợi(11), Tý(0), Sửu(1) -> Đông
  if (monthBranchIdx >= 2 && monthBranchIdx <= 4) return "Xuân";
  if (monthBranchIdx >= 5 && monthBranchIdx <= 7) return "Hạ";
  if (monthBranchIdx >= 8 && monthBranchIdx <= 10) return "Thu";
  return "Đông";
}

// 10 Day Masters × 4 Seasons = 40 vivid, unique classical meteorological metaphors (Điều Hầu Bát Tự)
const SEASONAL_IMAGERY: Record<number, Record<BirthSeason, { title: string; image: string }>> = {
  0: {
    Xuân: { title: "Đại Thụ Gặp Xuân", image: "Cây cổ thụ vươn tán giữa mùa xuân nhựa căng tràn — chí tiến thủ bộc lộ sớm, thích tự mở lối đi riêng thay vì đi sau người khác." },
    Hạ: { title: "Cổ Thụ Giữa Nắng Hè", image: "Cây lớn giữa trời hè rực rỡ, nhiệt huyết và hoài bão cao ngút nhưng cần nước mát (Thủy) tưới gốc để không bị nóng vội hay kiệt sức giữa chừng." },
    Thu: { title: "Gỗ Quý Tiết Thu Sương", image: "Giáp Mộc gặp tiết thu nhiều khí Kim đẽo gọt — trải qua kỷ luật và thử thách sớm giúp bạn thành gỗ cột trụ, càng trưởng thành càng có giá trị lớn." },
    Đông: { title: "Tùng Bách Giữa Tuyết Đông", image: "Cây tùng đứng vững trong gió lạnh mùa đông — trầm tĩnh, chịu áp lực giỏi, chỉ cần gặp hơi ấm (Hỏa) và môi trường khích lệ là bừng sức sống." },
  },
  1: {
    Xuân: { title: "Hoa Thảo Đón Gió Xuân", image: "Dây leo và hoa lá gặp tiết xuân xanh mướt — duyên dáng, giỏi thích nghi, biết dùng sự mềm mại để xoay chuyển tình huống khó." },
    Hạ: { title: "Cỏ Thơm Giữa Mùa Hạ", image: "Ất Mộc sinh mùa hè rực rỡ ánh sáng, sáng tạo nhanh nhạy và có gu thẩm mỹ rõ; nhớ giữ khoảng lặng mát lành để tâm trí luôn tỉnh táo." },
    Thu: { title: "Cúc Thu Trong Gió Lạnh", image: "Đóa hoa nở vào mùa thu càng qua gió sương càng sắc nét — vẻ ngoài dịu dàng nhưng bên trong cực kỳ kiên cường và thực tế." },
    Đông: { title: "Mai Đông Ẩn Nụ Chờ Xuân", image: "Mầm xanh ủ sức trong lòng đất lạnh — kín đáo, sâu sắc, không phô trương nhưng tích lũy nội lực cực bền để tỏa sáng rực rỡ ở trung vận." },
  },
  2: {
    Xuân: { title: "Nắng Sớm Phủ Rừng Xuân", image: "Mặt trời ban mai soi sáng vạn vật — năng lượng ấm áp, lan tỏa niềm vui tự nhiên và dễ nhận được sự yêu mến từ tập thể." },
    Hạ: { title: "Thái Dương Chính Ngọ", image: "Ánh mặt trời rực rỡ nhất trong năm — cá tính mạnh, hành động thần tốc, dám nghĩ dám làm; học cách lắng dịu một nhịp sẽ chinh phục được cả việc lớn lẫn lòng người." },
    Thu: { title: "Hoàng Hôn Vàng Tiết Thu", image: "Ánh nắng thu dịu mà sang, không gay gắt nhưng chiếu xa — biết cân bằng giữa đam mê và sự chín chắn thực tế." },
    Đông: { title: "Nắng Ấm Xua Sương Đông", image: "Tia nắng hiếm hoi sưởi ấm mùa đông — sự hiện diện của bạn mang lại cảm giác tin cậy, dễ trở thành chỗ dựa tinh thần cho gia đình và đồng đội." },
  },
  3: {
    Xuân: { title: "Ánh Đèn Nuôi Mầm Xuân", image: "Ngọn lửa nhỏ được gỗ xuân tiếp sức liên tục — ý tưởng dồi dào, tinh tế và luôn có quý nhân âm thầm tiếp lửa." },
    Hạ: { title: "Lửa Lò Đỏ Rực Mùa Hạ", image: "Lửa Đinh gặp mùa hè vượng khí — đam mê mãnh liệt, làm gì cũng hết mình, hợp công việc sáng tạo bứt phá nhưng cần tránh đốt giai đoạn." },
    Thu: { title: "Ánh Nến Luyện Ngọc Thu", image: "Lửa ấm gặp kim khí mùa thu — tượng 'lò rèn tạo bảo kiếm', cực kỳ có duyên với chuyên môn tinh xảo, thẩm mỹ hoặc quản trị tài chính." },
    Đông: { title: "Ngọn Đèn Đêm Đông Sáng Tỏ", image: "Trong đêm lạnh ánh đèn càng nổi bật — trực giác sắc bén, tư duy sâu và có sức hút bí ẩn khiến người khác tò mò, nể trọng." },
  },
  4: {
    Xuân: { title: "Núi Cao Phủ Rừng Xanh", image: "Mậu Thổ gặp mùa xuân cây cối sinh sôi — mang trọng trách sớm, hay được giao việc lớn, càng rèn kỷ luật càng vững như bàn thạch." },
    Hạ: { title: "Đất Nắng Hạ Giàu Năng Lượng", image: "Núi đá đón nắng hè — ý chí sắt đá, sống trọng nghĩa khí, chỉ cần thêm chút mềm mại uyển chuyển (Thủy) là mọi việc hanh thông mượt mà." },
    Thu: { title: "Đất Thu Tụ Kho Báu", image: "Mùa thu khí Kim phát lộ từ lòng đất — đầu óc thực tế, có năng khiếu quản lý tiền bạc, tích lũy tài sản và tổ chức công việc cực gọn." },
    Đông: { title: "Thành Lũy Đêm Đông", image: "Đất mùa đông trầm mặc, sâu kín và bền gan — ít nói lời thừa, làm nhiều hơn hứa và càng ngoài 30 tuổi càng gặt quả ngọt rõ nét." },
  },
  5: {
    Xuân: { title: "Đất Vườn Ươm Mầm Xuân", image: "Kỷ Thổ gặp xuân ấm áp — giàu lòng chăm lo, tỉ mỉ, có tài vun vén từng chi tiết nhỏ thành thành quả lớn bền lâu." },
    Hạ: { title: "Đất Ruộng Nắng Hạ Chín Vàng", image: "Nhanh nhẹn, tháo vát và có sức bật kinh doanh tốt; biết giữ nguồn nước mát (nghỉ ngơi hợp lý) sẽ làm việc cực kỳ dẻo dai." },
    Thu: { title: "Đất Mùa Gặt Trĩu Quả", image: "Kỷ Thổ sinh thu có duyên thu hoạch thành quả từ tay nghề và uy tín — làm đâu chắc đó, ít khi chịu cảnh trắng tay." },
    Đông: { title: "Đất Ẩm Tiết Đông Kín Đáo", image: "Nội tâm sâu sắc, khéo giữ bí mật và tính toán đường dài cẩn trọng; hợp môi trường ấm áp, rõ ràng và có người đồng hành tích cực." },
  },
  6: {
    Xuân: { title: "Khoáng Thạch Giữa Rừng Xuân", image: "Canh Kim gặp tiết xuân nhiều Mộc — tính cách năng động, nhạy cơ hội kiếm tiền, càng chủ động xông pha thực tế càng dày kinh nghiệm." },
    Hạ: { title: "Thép Quý Trong Lò Lửa Hạ", image: "Canh Kim gặp nắng hè nung luyện — tuổi trẻ nhiều thử thách rèn chí nhưng chính lửa lớn mới đúc nên khí chất thủ lĩnh bản lĩnh." },
    Thu: { title: "Kiếm Báu Gặp Sương Thu", image: "Canh Kim đắc lệnh mùa thu — thẳng thắn, quyết đoán, trọng công bằng và có uy tự nhiên; chỉ cần mài thêm nét mềm mỏng là thắng trọn." },
    Đông: { title: "Bạch Kim Dưới Dòng Suối Lạnh", image: "Kim sinh mùa đông gặp Thủy thanh lọc — tư duy sắc sảo, thông minh, giỏi ứng biến và có duyên với giao thương, truyền thông hoặc dịch vụ." },
  },
  7: {
    Xuân: { title: "Ngọc Sáng Giữa Vườn Hoa", image: "Tân Kim sinh mùa xuân tinh tế, có gu thẩm mỹ đẹp và nhạy bén với xu hướng tiêu dùng, làm đẹp, thời trang hoặc kinh doanh dịch vụ." },
    Hạ: { title: "Trang Sức Dưới Ánh Nắng Hè", image: "Tân Kim gặp mùa hạ dễ nổi bật trước đám đông nhưng cũng nhạy áp lực — giữ nhịp sống dịu nhẹ giúp bạn luôn giữ được thần thái thanh cao." },
    Thu: { title: "Châu Ngọc Gặp Tiết Thu Trong", image: "Tân Kim đúng mùa rực sáng — chuẩn mực, sắc nét, tư duy rạch ròi và có tiêu chuẩn chất lượng rất cao trong mọi việc bạn chạm vào." },
    Đông: { title: "Ngọc Rửa Nước Suối Mùa Đông", image: "Càng qua thử thách càng trong sáng và sắc sảo — tài ăn nói tinh tế, giàu chiều sâu nội tâm và có duyên gặp quý nhân trân trọng tài năng." },
  },
  8: {
    Xuân: { title: "Sông Lớn Tưới Đồng Xuân", image: "Nhâm Thủy sinh mùa xuân cuộn chảy nuôi vạn vật — hào sảng, giàu ý tưởng sáng tạo và dễ lan tỏa ảnh hưởng tích cực ra xung quanh." },
    Hạ: { title: "Biển Xanh Dưới Nắng Hè", image: "Nhâm Thủy gặp mùa hạ sôi nổi — cực nhạy với cơ hội tài chính và thị trường mới, càng năng động giao tiếp càng dễ gặp kèo tốt." },
    Thu: { title: "Dòng Sông Nguồn Thu Dồi Dào", image: "Thu Kim sinh Thủy không ngừng — trí tuệ rộng mở, học nhanh hiểu sâu, có tầm nhìn chiến lược và dễ được người đi trước nâng đỡ." },
    Đông: { title: "Đại Dương Mùa Đông Thẳm Sâu", image: "Khí Thủy cực vượng, nội lực mạnh mẽ và hoài bão lớn — cần đặt mục tiêu rõ ràng (Thổ) và giữ ngọn lửa nhiệt huyết (Hỏa) để biến trí lớn thành sự nghiệp thật." },
  },
  9: {
    Xuân: { title: "Mưa Xuân Thấm Đất Lành", image: "Quý Thủy gặp mùa xuân dịu ngọt — khéo léo, thấu cảm, nói chuyện dễ đi vào lòng người và giỏi nuôi dưỡng các mối quan hệ lâu dài." },
    Hạ: { title: "Sương Mai Giữa Trời Hạ", image: "Quý Thủy sinh mùa hè tinh anh, linh hoạt và phản xạ cực nhanh; tránh ôm quá nhiều việc cùng lúc để giữ nguồn cảm hứng luôn tươi mới." },
    Thu: { title: "Suối Nguồn Trong Vắt Tiết Thu", image: "Được khí Kim mùa thu nuôi dưỡng — tư duy mạch lạc, cảm nhận nghệ thuật và con người rất tinh tường, hợp làm chuyên môn sâu hoặc cố vấn." },
    Đông: { title: "Mưa Tuyết Đêm Đông Sâu Lắng", image: "Trầm tĩnh, trực giác cực nhạy và có chiều sâu nội tâm hiếm thấy — càng kết hợp với môi trường ấm áp, năng động càng phát huy trọn tài năng." },
  },
};

export function getSeasonalDayMasterImage(dayStemIdx: number, monthBranchIdx: number) {
  const season = getSeasonFromMonthBranch(monthBranchIdx);
  const entry = SEASONAL_IMAGERY[dayStemIdx]?.[season] || SEASONAL_IMAGERY[0].Xuân;
  return { season, ...entry };
}

// Real classical Bát Tự Interactions & Thần Sát (Special Stars)
const SIX_CLASHES: Array<[number, number, string]> = [
  [0, 6, "Tý – Ngọ"],
  [1, 7, "Sửu – Mùi"],
  [2, 8, "Dần – Thân"],
  [3, 9, "Mão – Dậu"],
  [4, 10, "Thìn – Tuất"],
  [5, 11, "Tỵ – Hợi"],
];

const SIX_HARMONIES: Array<[number, number, string, string]> = [
  [0, 1, "Tý – Sửu", "Hóa Thổ vững vàng"],
  [2, 11, "Dần – Hợi", "Hóa Mộc sinh phát"],
  [3, 10, "Mão – Tuất", "Hóa Hỏa rực rỡ"],
  [4, 9, "Thìn – Dậu", "Hóa Kim sắc bén"],
  [5, 8, "Tỵ – Thân", "Hóa Thủy linh hoạt"],
  [6, 7, "Ngọ – Mùi", "Hóa Hỏa ấm áp"],
];

const THREE_HARMONIES: Array<{ branches: [number, number, number]; label: string; el: ElementName }> = [
  { branches: [8, 0, 4], label: "Thân – Tý – Thìn", el: "Thủy" },
  { branches: [11, 3, 7], label: "Hợi – Mão – Mùi", el: "Mộc" },
  { branches: [2, 6, 10], label: "Dần – Ngọ – Tuất", el: "Hỏa" },
  { branches: [5, 9, 1], label: "Tỵ – Dậu – Sửu", el: "Kim" },
];

export function detectBaziSpecialPatterns(params: {
  dayStem: number;
  yearBranch: number;
  monthBranch: number;
  dayBranch: number;
  hourBranch: number | null;
}): BaziSpecialPattern[] {
  const { dayStem, yearBranch, monthBranch, dayBranch, hourBranch } = params;
  const branches = [yearBranch, monthBranch, dayBranch, ...(hourBranch !== null ? [hourBranch] : [])];
  const branchSet = new Set(branches);
  const patterns: BaziSpecialPattern[] = [];

  // 0a. Khôi Canh Cách (Rare charisma/leadership Day Pillar: Canh Thìn, Canh Tuất, Nhâm Thìn, Mậu Tuất)
  if (
    (dayStem === 6 && (dayBranch === 4 || dayBranch === 10)) ||
    (dayStem === 8 && dayBranch === 4) ||
    (dayStem === 4 && dayBranch === 10)
  ) {
    patterns.push({
      id: "khoi-canh",
      badge: "Khôi Canh Cách",
      title: "Cách Cục Khôi Canh · Bản Lĩnh Dẫn Đầu",
      meaning: `Cách cục hiếm gặp của người có chí lớn, thông minh sắc sảo và dám tự quyết những việc lớn — càng giữ chữ tín và mềm mại trong ứng xử càng dễ lập nghiệp lớn.`,
      tone: "gold",
    });
  }

  // 0b. Thiên Ất Quý Nhân (Classical Nobleman Star by Day Stem)
  const noblemanMap: Record<number, number[]> = {
    0: [1, 7], // Giáp -> Sửu, Mùi
    4: [1, 7], // Mậu -> Sửu, Mùi
    6: [1, 7], // Canh -> Sửu, Mùi
    1: [0, 8], // Ất -> Tý, Thân
    5: [0, 8], // Kỷ -> Tý, Thân
    2: [11, 9], // Bính -> Hợi, Dậu
    3: [11, 9], // Đinh -> Hợi, Dậu
    8: [3, 5], // Nhâm -> Mão, Tỵ
    9: [3, 5], // Quý -> Mão, Tỵ
    7: [2, 6], // Tân -> Dần, Ngọ
  };
  const nobleTargets = noblemanMap[dayStem] || [];
  if (branches.some((b) => nobleTargets.includes(b))) {
    patterns.push({
      id: "thien-at-quy-nhan",
      badge: "Thiên Ất Quý Nhân",
      title: "Quý Nhân Chiếu Mệnh · Gặp Hung Hóa Cát",
      meaning: `Cát tinh đứng đầu trong Bát Tự: vào những khúc quanh quan trọng thường bất ngờ có người chỉ đường, giới thiệu cơ hội hoặc nâng đỡ đúng lúc.`,
      tone: "gold",
    });
  }

  // 0c. Văn Xương Quý Nhân (Academic, Communication & Strategy Star by Day Stem)
  const wenChangMap: Record<number, number> = {
    0: 5, // Giáp -> Tỵ
    1: 6, // Ất -> Ngọ
    2: 8, // Bính -> Thân
    3: 9, // Đinh -> Dậu
    4: 8, // Mậu -> Thân
    5: 9, // Kỷ -> Dậu
    6: 11, // Canh -> Hợi
    7: 0, // Tân -> Tý
    8: 2, // Nhâm -> Dần
    9: 3, // Quý -> Mão
  };
  if (branches.includes(wenChangMap[dayStem])) {
    patterns.push({
      id: "van-xuong",
      badge: "Sao Văn Xương",
      title: "Văn Xương Tinh · Tư Duy Nhạy & Tài Ăn Nói",
      meaning: `Tiếp thu nhanh, diễn đạt gãy gọn và có duyên với học thuật, viết lách, thi cử, cố vấn hoặc công việc cần trí tuệ sắc bén.`,
      tone: "sky",
    });
  }

  // 0d. Lộc Thần (Kiến Lộc / Prosperity Star by Day Stem)
  const locMap: Record<number, number> = {
    0: 2, // Giáp -> Dần
    1: 3, // Ất -> Mão
    2: 5, // Bính -> Tỵ
    3: 6, // Đinh -> Ngọ
    4: 5, // Mậu -> Tỵ
    5: 6, // Kỷ -> Ngọ
    6: 8, // Canh -> Thân
    7: 9, // Tân -> Dậu
    8: 11, // Nhâm -> Hợi
    9: 0, // Quý -> Tý
  };
  if (branches.includes(locMap[dayStem])) {
    patterns.push({
      id: "loc-than",
      badge: "Sao Lộc Thần",
      title: "Lộc Tồn Nhập Cục · Tự Thân Hút Lộc",
      meaning: `Có duyên tự tạo thu nhập bền vững, sống không thiếu thốn và càng làm việc bằng uy tín cá nhân thì lộc càng tự tìm tới.`,
      tone: "emerald",
    });
  }

  // 1. Tam Hợp (Full or Half 3-Harmony)
  for (const th of THREE_HARMONIES) {
    const matched = th.branches.filter((b) => branchSet.has(b));
    if (matched.length === 3) {
      patterns.push({
        id: `tamhop-${th.el}`,
        badge: `Tam Hợp ${th.el} Cục`,
        title: `Hội đủ Tam Hợp ${th.label}`,
        meaning: `Ba Địa Chi hợp lực thành cục ${th.el} cực mạnh — dễ thu hút tập thể đồng lòng, làm việc nhóm hoặc xây dựng thương hiệu có sức lan tỏa lớn.`,
        tone: "gold",
      });
    }
  }

  // 2. Lục Hợp (Six Harmonies)
  for (const [a, b, label, desc] of SIX_HARMONIES) {
    if (branchSet.has(a) && branchSet.has(b)) {
      patterns.push({
        id: `luchop-${a}-${b}`,
        badge: `Lục Hợp ${label}`,
        title: `Cục diện ${label} (${desc})`,
        meaning: `Có duyên hòa giải mâu thuẫn, dễ gặp đối tác ăn ý và nhận được sự hỗ trợ bất ngờ đúng lúc cần nhất.`,
        tone: "emerald",
      });
      break;
    }
  }

  // 3. Lục Xung (Six Clashes)
  for (const [a, b, label] of SIX_CLASHES) {
    if (branchSet.has(a) && branchSet.has(b)) {
      const isYearMonth =
        (yearBranch === a && monthBranch === b) || (yearBranch === b && monthBranch === a);
      const isDayHour =
        hourBranch !== null &&
        ((dayBranch === a && hourBranch === b) || (dayBranch === b && hourBranch === a));
      patterns.push({
        id: `lucxung-${a}-${b}`,
        badge: `Tương Xung ${label}`,
        title: isYearMonth
          ? `Xung Năm–Tháng (${label}) · Sớm Tự Lập`
          : isDayHour
            ? `Xung Ngày–Giờ (${label}) · Hay Đổi Mới`
            : `Tương Xung ${label} · Năng Lượng Chuyển Dịch`,
        meaning: isYearMonth
          ? `Thường sớm rời vòng tay gia đình hoặc tự lập từ trẻ, đi xa lập nghiệp lại càng dễ mở vận hơn ở yên một chỗ.`
          : `Tính cách không chịu đứng yên; mỗi lần thay đổi môi trường, đổi việc hay tái cấu trúc lại mở ra bước ngoặt mới.`,
        tone: "rose",
      });
      break;
    }
  }

  // 4. Đào Hoa (Peach Blossom Star — Tý/Ngọ/Mão/Dậu relative to Year or Day branch)
  const peachMap: Record<number, number> = {
    2: 3, 6: 3, 10: 3, // Dần Ngọ Tuất -> Mão
    8: 9, 0: 9, 4: 9,  // Thân Tý Thìn -> Dậu
    5: 6, 9: 6, 1: 6,  // Tỵ Dậu Sửu -> Ngọ
    11: 0, 3: 0, 7: 0, // Hợi Mão Mùi -> Tý
  };
  const peachTarget1 = peachMap[yearBranch];
  const peachTarget2 = peachMap[dayBranch];
  const otherBranchesForPeach = [monthBranch, dayBranch, ...(hourBranch !== null ? [hourBranch] : [])];
  if (
    otherBranchesForPeach.includes(peachTarget1) ||
    [yearBranch, monthBranch, ...(hourBranch !== null ? [hourBranch] : [])].includes(peachTarget2)
  ) {
    patterns.push({
      id: "dao-hoa",
      badge: "Sao Đào Hoa",
      title: "Hàm Trì Đào Hoa · Duyên Giao Tiếp",
      meaning: `Có sức hút tự nhiên, gu thẩm mỹ tinh tế và dễ tạo thiện cảm ngay lần đầu gặp — rất lợi cho công việc tiếp xúc khách hàng, nghệ thuật, thương hiệu hoặc dịch vụ.`,
      tone: "rose",
    });
  }

  // 5. Dịch Mã (Traveling Horse Star)
  const horseMap: Record<number, number> = {
    2: 8, 6: 8, 10: 8, // Dần Ngọ Tuất -> Thân
    8: 2, 0: 2, 4: 2,  // Thân Tý Thìn -> Dần
    5: 11, 9: 11, 1: 11, // Tỵ Dậu Sửu -> Hợi
    11: 5, 3: 5, 7: 5, // Hợi Mão Mùi -> Tỵ
  };
  const horse1 = horseMap[yearBranch];
  const horse2 = horseMap[dayBranch];
  if (
    [monthBranch, dayBranch, ...(hourBranch !== null ? [hourBranch] : [])].includes(horse1) ||
    [yearBranch, monthBranch, ...(hourBranch !== null ? [hourBranch] : [])].includes(horse2)
  ) {
    patterns.push({
      id: "dich-ma",
      badge: "Sao Dịch Mã",
      title: "Dịch Mã Nhập Cục · Động Trung Cầu Tài",
      meaning: `Càng năng di chuyển, công tác xa, đi du lịch trải nghiệm hoặc mở rộng thị trường ngoài tỉnh/quốc tế thì vận tài lộc càng mở mạnh.`,
      tone: "sky",
    });
  }

  // 6. Tứ Khố (Storage Vaults: Thìn 4, Tuất 10, Sửu 1, Mùi 7)
  const vaultCount = branches.filter((b) => b === 1 || b === 4 || b === 7 || b === 10).length;
  if (vaultCount >= 2) {
    patterns.push({
      id: "tai-kho",
      badge: `Tứ Khố (${vaultCount} Kho)`,
      title: "Đa Khố Tàng Tài · Khả Năng Tích Sản",
      meaning: `Lá số có tới ${vaultCount} Địa Chi thuộc Tứ Mộ Khố — thiên phú tích lũy tài sản bền vững, có duyên giữ tiền, đầu tư đất đai hoặc dựng cơ nghiệp lâu dài.`,
      tone: "gold",
    });
  }

  // 7. Hoa Cái (Canopy of Art & Wisdom)
  const canopyMap: Record<number, number> = {
    2: 10, 6: 10, 10: 10,
    8: 4, 0: 4, 4: 4,
    5: 1, 9: 1, 1: 1,
    11: 7, 3: 7, 7: 7,
  };
  if (
    [monthBranch, dayBranch, ...(hourBranch !== null ? [hourBranch] : [])].includes(
      canopyMap[yearBranch]
    )
  ) {
    patterns.push({
      id: "hoa-cai",
      badge: "Sao Hoa Cái",
      title: "Hoa Cái Tinh · Gu Thẩm Mỹ & Chiều Sâu",
      meaning: `Có tư duy độc đáo, yêu cái đẹp, thích chiều sâu tri thức hoặc tâm linh; dễ nổi bật khi làm nghề cần cá tính riêng và óc sáng tạo.`,
      tone: "sky",
    });
  }

  // Ensure at least 1 meaningful signature if none triggered
  if (patterns.length === 0) {
    patterns.push({
      id: "thuan-hoa",
      badge: "Cục Diện Thuần Hòa",
      title: "Tứ Trụ Ít Xung Phá · Vận Đi Êm Bền",
      meaning: `Các Địa Chi không xung khắc gắt với nhau — cuộc sống ít biến cố đột ngột, dễ tích lũy bình an và đi lên chắc chắn theo kế hoạch.`,
      tone: "emerald",
    });
  }

  return patterns.slice(0, 4);
}

// 10 Individual Ten Gods Love Cues (early vs mid stage) so charts never repeat 1-form relationship advice
export function getDetailedLoveCue(tenGod: string, stage: "early" | "mid"): string {
  const earlyMap: Record<string, string> = {
    "Chính Tài": "Trong tình cảm tuổi trẻ chuộng sự chân thành, rõ ràng và biết cùng nhau tích góp tương lai.",
    "Thiên Tài": "Duyên tình tuổi đôi mươi khá cởi mở, dễ quen qua bạn bè hoặc công việc; nhớ trân trọng người thật lòng bên cạnh.",
    "Chính Quan": "Coi trọng sự nghiêm túc, tử tế và có trách nhiệm; ít khi rung động qua loa mà muốn hướng tới mối quan hệ bền lâu.",
    "Thất Sát": "Sức hút mạnh và cảm xúc mãnh liệt; tuổi trẻ dễ gặp mối tình nhiều thử thách giúp bạn hiểu rõ mình thực sự cần gì.",
    "Chính Ấn": "Ưa sự ấm áp, an toàn và thấu hiểu tinh thần; dễ gắn bó với người điềm đạm, biết lắng nghe.",
    "Thiên Ấn": "Nội tâm sâu kín và kén chọn cảm xúc; chỉ thật sự mở lòng với người đủ tinh tế để hiểu thế giới riêng của bạn.",
    "Thực Thần": "Lãng mạn, dễ thương và hay tạo niềm vui qua ăn uống, du lịch; tình cảm nhẹ nhàng tự nhiên như đôi bạn thân.",
    "Thương Quan": "Yêu bằng cá tính rõ nét và chuẩn mực cao; mềm mại thêm một nhịp trong lời nói sẽ giữ duyên cực ngọt.",
    "Tỷ Kiên": "Đề cao sự bình đẳng và tôn trọng không gian riêng; tình cảm bền nhất khi hai người vừa là người yêu vừa là tri kỷ.",
    "Kiếp Tài": "Nhiệt tình, sống hết mình cho người thương nhưng đôi khi dễ tự ái hoặc ghen ngầm; thẳng thắn chia sẻ sẽ hóa giải hết.",
  };
  const midMap: Record<string, string> = {
    "Chính Tài": "Cung Phu Thê chuộng sự thực tế và ấm cúng — vợ chồng đồng lòng quản lý tài chính và chăm lo tổ ấm càng lâu càng vượng.",
    "Thiên Tài": "Đời sống hôn nhân sôi nổi, hợp cùng nhau kinh doanh hoặc trải nghiệm mới; giữ sự minh bạch tài chính và thời gian cho nhau là chìa khóa.",
    "Chính Quan": "Gia đạo nền nếp, tôn trọng lẫn nhau và cùng chia sẻ trách nhiệm lớn; càng trưởng thành càng trở thành chỗ dựa vững của nhau.",
    "Thất Sát": "Bạn đời thường có cá tính mạnh hoặc bản lĩnh riêng — tránh tranh đúng sai chuyện nhỏ, lấy sự tôn trọng làm gốc thì rất bền.",
    "Chính Ấn": "Mái ấm bình yên, nâng đỡ tinh thần rất tốt; sự quan tâm nhẹ nhàng mỗi ngày quan trọng hơn những điều phô trương.",
    "Thiên Ấn": "Cần giữ những khoảng trò chuyện sâu lắng mỗi tuần để hai người luôn bắt chung tần số thay vì âm thầm suy đoán.",
    "Thực Thần": "Gia đạo nhiều tiếng cười, có duyên hưởng phúc bên con cái và những bữa cơm ấm áp sum vầy.",
    "Thương Quan": "Mối quan hệ giàu cảm xúc và sáng tạo; thay lời góp ý sắc bằng sự động viên nhẹ nhàng sẽ khiến bạn đời hết lòng chiều chuộng.",
    "Tỷ Kiên": "Hai người như cặp đồng đội ngang tài ngang sức — phân công việc nhà và mục tiêu chung rõ ràng sẽ cực kỳ ăn ý.",
    "Kiếp Tài": "Cần bảo vệ ranh giới riêng của tổ ấm, hạn chế để chuyện bên ngoài hoặc lời bàn tán ảnh hưởng tới hòa khí vợ chồng.",
  };
  const table = stage === "early" ? earlyMap : midMap;
  return table[tenGod] || earlyMap["Tỷ Kiên"];
}

// 15 Stage-Specific Health Cues (5 Elements × 3 Life Stages)
export function getStageHealthCue(el: ElementName, stage: "early" | "mid" | "late"): string {
  const map: Record<ElementName, Record<"early" | "mid" | "late", string>> = {
    Kim: {
      early: "Tuổi trẻ nhớ giữ ấm cổ họng, tránh thức khuya trong phòng bí khí để hệ hô hấp và làn da luôn khỏe.",
      mid: "Trung niên chú ý thả lỏng cổ vai gáy khi làm việc cường độ cao và hít thở sâu ngoài trời mỗi sáng.",
      late: "Tuổi hậu vận ưu tiên không gian thoáng gió, tập dưỡng sinh điều hòa hơi thở để giữ phổi khỏe, tinh thần minh mẫn.",
    },
    Mộc: {
      early: "Đừng ôm điện thoại quá 23h — ngủ sớm dưỡng gan mắt giúp tinh thần ngày hôm sau sắc bén hẳn.",
      mid: "Giai đoạn nhiều trọng trách dễ căng dây thần kinh; thêm rau xanh, vận động giãn cơ sẽ giải tỏa áp lực cực nhanh.",
      late: "Gần gũi cây xanh, chăm vườn hoặc đi bộ công viên buổi sáng giúp gân cốt dẻo dai và giấc ngủ sâu.",
    },
    Thủy: {
      early: "Uống đủ nước ấm và tránh bỏ bữa sáng khi bận rộn để giữ sức bền và làn da tươi tắn.",
      mid: "Tránh ngồi quá lâu một chỗ gây mỏi lưng dưới; giữ ấm bàn chân và cân bằng nhịp nghỉ giúp thận khí vững.",
      late: "Ngâm chân nước ấm buổi tối, ăn nhạt thanh đạm và giữ tinh thần thư thái giúp huyết áp lẫn giấc ngủ êm ái.",
    },
    Hỏa: {
      early: "Khi nhiệt huyết lên cao dễ đốt sức liên tục — nhớ xen kẽ nghỉ ngắn và uống nước mát để tránh nóng trong.",
      mid: "Cân bằng giữa công việc và nghỉ ngơi để dưỡng tim mạch, hạn chế caffeine muộn vào buổi chiều tối.",
      late: "Giữ nhịp sống thong thả, tránh xúc động mạnh và duy trì vận động nhẹ mỗi ngày để trái tim luôn khỏe mạnh.",
    },
    Thổ: {
      early: "Ăn đúng giờ, hạn chế đồ quá lạnh hoặc ăn vội lúc căng thẳng để dạ dày và tiêu hóa luôn êm.",
      mid: "Chú ý vòng bụng và nhịp chuyển hóa sau tuổi 35: ăn chậm nhai kỹ kết hợp đi bộ sau bữa tối rất hiệu quả.",
      late: "Bữa ăn ấm nóng, dễ tiêu và nếp sinh hoạt đều đặn chính là bí quyết giữ thể lực bền bỉ tuổi xế chiều.",
    },
  };
  return map[el][stage];
}

export function pickStageRatingLabel(
  stage: "tienVan" | "trungVan" | "hauVan",
  tone: "Vượng Cát" | "Thuận Hòa" | "Rèn Lực",
  seed: number
): string {
  const bank: Record<
    "tienVan" | "trungVan" | "hauVan",
    Record<"Vượng Cát" | "Thuận Hòa" | "Rèn Lực", string[]>
  > = {
    tienVan: {
      "Vượng Cát": ["Khởi Đà Sáng", "Sớm Lộ Tài Năng", "Quý Nhân Khai Lối"],
      "Thuận Hòa": ["Gieo Mầm Chắc Tay", "Trải Nghiệm Mở Lối", "Tích Lũy Nội Lực"],
      "Rèn Lực": ["Tự Lập Rèn Chí", "Vượt Thử Thách Sớm", "Bản Lĩnh Tự Thân"],
    },
    trungVan: {
      "Vượng Cát": ["Đỉnh Cao Bứt Phá", "Thời Kỳ Vàng Son", "Tài Lộc Khai Mở"],
      "Thuận Hòa": ["Vững Vàng Tích Sản", "Chín Muồi Vị Thế", "Tăng Trưởng Bền Bỉ"],
      "Rèn Lực": ["Bản Lĩnh Chuyển Mình", "Vững Tay Chèo Lái", "Đột Phá Sau Áp Lực"],
    },
    hauVan: {
      "Vượng Cát": ["Phúc Lộc An Khang", "Hậu Phúc Viên Mãn", "An Nhàn Sung Túc"],
      "Thuận Hòa": ["Thanh Nhàn Vững Bền", "Ấm Êm Gia Đạo", "Tự Chủ Thong Dong"],
      "Rèn Lực": ["Tĩnh Tâm Thủ Phúc", "Bình An Nhờ Điều Độ", "Gọn Nhẹ An Yên"],
    },
  };
  const list = bank[stage][tone];
  return list[seed % list.length];
}

export function buildRichCorePersonality(params: {
  seed: number;
  dayMasterName: string;
  dayMasterEl: ElementName;
  archetype: string;
  seasonTitle: string;
  strengthStatus: "Thân Vượng" | "Thân Trung Hòa" | "Thân Nhược";
  dominantGodLabel: string;
}): string {
  const strengthNuance =
    params.strengthStatus === "Thân Vượng"
      ? "Nội lực tự thân dồi dào, thích chủ động cầm lái và không ngại đứng ra nhận việc khó."
      : params.strengthStatus === "Thân Nhược"
        ? "Khéo lắng nghe, nhạy với môi trường xung quanh và bật cực nhanh khi có cộng sự hoặc hệ thống tốt đồng hành."
        : "Tâm thế cân bằng, biết lúc nào cần tiến mạnh và lúc nào nên lùi một bước quan sát.";
  const variants = [
    `${params.archetype} Mang khí tượng "${params.seasonTitle}", bạn có nét trội về ${params.dominantGodLabel.toLowerCase()}. ${strengthNuance}`,
    `Trong lá số này, khí chất ${params.dayMasterName} ${params.dayMasterEl} hiện lên theo dáng "${params.seasonTitle}". ${params.archetype} ${strengthNuance}`,
    `${strengthNuance} Kết hợp hình tượng "${params.seasonTitle}" cùng khuynh hướng ${params.dominantGodLabel.toLowerCase()}, bạn tạo dấu ấn rất riêng: ${params.archetype.charAt(0).toLowerCase()}${params.archetype.slice(1)}`,
  ];
  return variants[params.seed % variants.length];
}

export function buildRichDailyHabit(params: {
  seed: number;
  dungThan: ElementName;
  luckyColors: string;
  luckyDirections: string;
  workStyleHint: string;
}): string {
  const byElement: Record<ElementName, string[]> = {
    Kim: [
      `Giữ góc làm việc tối giản, gọn sắc nét theo tông ${params.luckyColors.toLowerCase()}, ưu tiên xoay bàn hướng ${params.luckyDirections}. ${params.workStyleHint}`,
      `Đeo phụ kiện kim loại thanh gọn hoặc điểm sắc ${params.luckyColors.toLowerCase()} khi đi gặp đối tác quan trọng — rất hợp kích vận hành Kim.`,
    ],
    Mộc: [
      `Đặt 1 chậu cây xanh nhỏ trên bàn làm việc hướng ${params.luckyDirections} và ưu tiên đồ gỗ, vải tự nhiên tông ${params.luckyColors.toLowerCase()} để nuôi sinh khí Mộc.`,
      `Dành 15 phút buổi sáng đi dạo nơi nhiều cây xanh hoặc viết kế hoạch ra sổ giấy — hành Mộc càng có không gian thở càng nảy ý tưởng hay.`,
    ],
    Thủy: [
      `Giữ chai nước trên bàn, ưu tiên không gian thoáng lưu thông hướng ${params.luckyDirections} và điểm sắc ${params.luckyColors.toLowerCase()} giúp đầu óc luôn linh hoạt.`,
      `Khi bí ý tưởng, đổi không gian ra quán yên tĩnh hoặc đi gần mặt nước (hồ, sông, biển) sẽ kích hoạt trực giác hành Thủy cực nhạy.`,
    ],
    Hỏa: [
      `Mở nhiều ánh sáng ấm ở góc làm việc hướng ${params.luckyDirections}, thêm điểm nhấn ${params.luckyColors.toLowerCase()} để giữ tinh thần nhiệt huyết và hút chú ý tích cực.`,
      `Khởi động ngày mới bằng ánh nắng sáng 10 phút và thói quen chốt 1 mục tiêu truyền cảm hứng nhất — năng lượng hành Hỏa sẽ kéo cả ngày chạy mượt.`,
    ],
    Thổ: [
      `Ưu tiên chất liệu gốm sứ, đá tự nhiên cùng gam ${params.luckyColors.toLowerCase()} ở hướng ${params.luckyDirections} để tạo cảm giác vững tâm và giữ tiền tốt.`,
      `Lập thói quen ăn ngủ đúng khung giờ và tổng kết tài chính cuối tuần — năng lượng hành Thổ càng có nếp kỷ luật càng tích tụ phúc lộc dày.`,
    ],
  };
  const list = byElement[params.dungThan];
  return list[params.seed % list.length];
}

// 6 DISTINCT Narrative Voices for Tiền Vận, Trung Vận, Hậu Vận (NO shared Mad-Libs template!)
export interface RichStageCopy {
  headline: string;
  overview: string;
  career: string;
  loveAndHealth: string;
  advice: string;
}

export function buildRichTienVanCopy(params: {
  seed: number;
  yearCanChi: string;
  yearNapAm: string;
  yearRootCue: string;
  monthCanChi: string;
  monthGod: string;
  dayMasterName: string;
  dayMasterEl: ElementName;
  seasonTitle: string;
  seasonImage: string;
  topCareer: string;
  secondCareer: string;
  tienTone: "Vượng Cát" | "Thuận Hòa" | "Rèn Lực";
  hasEarlyClash: boolean;
  hasPeach: boolean;
  hasHorse: boolean;
  hasNobleman: boolean;
  hasWenChang: boolean;
  loveCue: string;
  healthCue: string;
}): RichStageCopy {
  const v = params.seed % 6;
  const specialLine = params.hasEarlyClash
    ? " Vì Trụ Năm – Tháng có lực xung chuyển, bạn thường sớm có tư duy tự lập, dễ đi học hoặc làm việc xa nhà và trưởng thành nhanh hơn bạn đồng trang lứa."
    : params.hasNobleman
      ? " Nhờ có Thiên Ất Quý Nhân chiếu mệnh, mỗi khi đứng trước ngã rẽ quan trọng ở tuổi trẻ bạn thường bất ngờ gặp người chỉ lối mát tay."
      : params.hasWenChang
        ? " Sao Văn Xương trợ lực giúp bạn học nhanh, nhạy với kiến thức mới và dễ tạo ấn tượng tốt qua cách ăn nói, trình bày."
        : params.hasHorse
          ? " Có Sao Dịch Mã nhập cục nên giai đoạn 18–30 tuổi hay thay đổi chỗ ở, nhảy việc tìm đúng sân chơi hoặc đi xa mở rộng tầm nhìn."
          : params.hasPeach
            ? " Nhờ có Sao Đào Hoa, tuổi trẻ của bạn khá được lòng mọi người, dễ xây mạng lưới bạn bè và cơ hội từ thiện cảm cá nhân."
            : "";

  const headlines = [
    `Tuổi trẻ mang dáng "${params.seasonTitle}" — định hình bản lĩnh qua ${params.monthGod}`,
    `Khởi đầu dưới khí ${params.monthCanChi}: hành trình tìm đúng sân chơi trước tuổi 30`,
    `Nền tảng ${params.yearNapAm} kết hợp ${params.monthGod} — bước đệm cho cú bật lớn`,
    `Chặng 1–30 tuổi: khi khí chất ${params.dayMasterName} ${params.dayMasterEl} bắt đầu lộ rõ`,
    `Dấu ấn tuổi đôi mươi dưới Lệnh Tháng ${params.monthCanChi} (${params.monthGod})`,
    `Mười lăm năm đầu lập thân: từ gốc ${params.yearCanChi} mở lối riêng`,
  ];

  const overviews = [
    `${params.yearRootCue} ${params.seasonImage} Sinh năm ${params.yearCanChi} (${params.yearNapAm}), chặng trước tuổi 30 của bạn xoay quanh sắc thái ${params.monthGod}.${
      specialLine ||
      (params.tienTone === "Vượng Cát"
        ? " Thời trẻ khá có duyên gặp thầy hiền, bạn tốt hoặc môi trường phù hợp giúp bạn rút ngắn thời gian mò mẫm."
        : " Không đi đường trải hoa hồng sẵn, nhưng mỗi lần tự xoay xở trước tuổi 28 đều biến thành vốn kinh nghiệm cực đắt giá.")
    }`,
    `Đặt trên nền ${params.yearNapAm}, tháng sinh ${params.monthCanChi} phủ lên tuổi trẻ của bạn năng lượng ${params.monthGod}. ${params.yearRootCue}${
      specialLine || " Càng chọn được 1 môi trường cho phép thể hiện đúng cá tính, bạn càng bứt tốc sớm."
    }`,
    `Giai đoạn 1–30 tuổi của người Nhật Chủ ${params.dayMasterName} ${params.dayMasterEl} giống như bức tranh "${params.seasonTitle}". ${params.yearRootCue}${
      params.tienTone === "Vượng Cát"
        ? ` Trụ Tháng ${params.monthCanChi} tiếp lực tốt nên học hành hay công việc đầu tay dễ có bước khởi sắc sớm hơn kỳ vọng.`
        : ` Áp lực kỳ vọng ở tuổi trẻ đôi khi khiến bạn tự đặt câu hỏi về hướng đi, nhưng chỉ cần bước qua mốc 26–28 tuổi, mọi mảnh ghép sẽ khớp lại rất rõ.`
    }${specialLine}`,
    `Nếu ví cuộc đời như một bản nhạc, khúc mở đầu dưới Trụ Năm ${params.yearCanChi} và Trụ Tháng ${params.monthCanChi} mang tiết tấu ${params.monthGod}. ${params.seasonImage} ${params.yearRootCue}${specialLine}`,
    `Tuổi trẻ của bạn gắn liền với hình tượng "${params.seasonTitle}" trên gốc ${params.yearNapAm}. ${params.yearRootCue} Khí ${params.monthGod} tại Lệnh Tháng khiến bạn ${
      params.tienTone === "Rèn Lực"
        ? "phải tự mình cọ xát thực tế nhiều lần trước khi tìm ra công thức thành công riêng — càng va chạm sớm, bản lĩnh càng dày."
        : "dễ bộc lộ năng khiếu sớm nếu gặp đúng người hướng dẫn hoặc đúng tập thể tôn trọng năng lực thật."
    }${specialLine}`,
    `Khởi nguồn từ năm ${params.yearCanChi} (${params.yearNapAm}), chặng tiền vận mang dấu ấn đậm của ${params.monthGod}. ${params.seasonImage}${
      specialLine || ` ${params.yearRootCue}`
    }`,
  ];

  const careers = [
    `Những năm 20–30 tuổi rất hợp thử sức và cọ xát ở mảng ${params.topCareer.toLowerCase()}. Tài chính ban đầu ưu tiên học nghề và mở quan hệ hơn là ăn xổi.`,
    `Công việc đầu đời dễ bén duyên với ${params.topCareer.toLowerCase()} hoặc ${params.secondCareer.toLowerCase()}. Đừng ngại nhận việc khó trước tuổi 27 vì đó là cách tăng giá trị nhanh nhất.`,
    `Lộc tuổi trẻ đến từ việc mạnh dạn thể hiện năng lực trong nhóm ngành ${params.topCareer.toLowerCase()}; khi đã có 2–3 năm nền vững, thu nhập sẽ tăng vọt rõ rệt.`,
    `Bạn có tố chất tự tạo dấu ấn riêng ở lĩnh vực ${params.topCareer.toLowerCase()}. Giai đoạn này giữ thói quen trích riêng 15–20% thu nhập tích lũy sẽ giúp bạn cực kỳ tự tin khi bước sang tuổi 30.`,
    `Thay vì nhảy việc theo cảm tính, bám sâu vào hướng ${params.topCareer.toLowerCase()} kết hợp kỹ năng phụ từ ${params.secondCareer.toLowerCase()} sẽ giúp bạn sớm có chỗ đứng.`,
    `Môi trường cho phép học hỏi thực tế về ${params.topCareer.toLowerCase()} là bệ phóng tốt nhất cho tiền vận của bạn — uy tín gây dựng ở tuổi 25 sẽ trả cổ tức suốt tuổi 30.`,
  ];

  const advices = [
    `Chốt 1 kỹ năng kiếm tiền sắc bén nhất trước tuổi 28 — đừng phân tán sức vào 4–5 việc lưng chừng.`,
    `Gặp việc khó ở tuổi trẻ đừng né: mỗi bài toán lớn bạn giải xong trước tuổi 30 đều nâng trần thu nhập về sau.`,
    `Chọn bạn mà chơi, chọn sếp/người dẫn đường mà học — môi trường giai đoạn này quyết định 70% tốc độ bật của bạn.`,
    `Đừng so sánh vạch xuất phát với người khác; nhịp phát triển của ${params.dayMasterName} ${params.dayMasterEl} thắng ở đường dài chứ không phải chạy nước rút.`,
    `Tập thói quen quản lý dòng tiền sớm và giữ chữ tín trong những lời hứa nhỏ nhất — quý nhân luôn để ý từ chi tiết nhỏ.`,
    `Mạnh dạn đi xa, trải nghiệm và mở rộng góc nhìn ở tuổi đôi mươi; thế giới quan càng rộng thì trung vận càng có nhiều cơ hội lớn.`,
  ];

  return {
    headline: headlines[v],
    overview: overviews[v],
    career: careers[(params.seed + 2) % careers.length],
    loveAndHealth: `${params.loveCue} ${params.healthCue}`,
    advice: advices[(params.seed + 3) % advices.length],
  };
}

export function buildRichTrungVanCopy(params: {
  seed: number;
  dayCanChi: string;
  dayPillarTitle: string;
  dayPillarEssence: string;
  dayPillarSpouse: string;
  dayMasterName: string;
  dayMasterEl: ElementName;
  strengthStatus: string;
  dayBranchMainGod: string;
  dungThan: ElementName;
  hyThan: ElementName;
  secondCareer: string;
  thirdCareer: string;
  hasMidCatVan: boolean;
  hasVault: boolean;
  loveCue: string;
  healthCue: string;
}): RichStageCopy {
  const v = (params.seed + 1) % 6;

  const headlines = [
    `Nhật Trụ ${params.dayCanChi} ("${params.dayPillarTitle}") — đỉnh cao bản lĩnh tuổi 31–55`,
    `Giai đoạn vàng của ${params.dayCanChi}: khi nội lực ${params.dayMasterEl} chuyển thành tài sản`,
    `Trung vận dưới khí ${params.dayBranchMainGod} — "${params.dayPillarTitle}" định vị chỗ đứng`,
    `Từ 31 tuổi trở đi: bước chuyển của ${params.dayCanChi} từ "làm nghề" sang "làm chủ"`,
    `Chặng trụ cột ${params.dayCanChi}: dồn lực đúng hành ${params.dungThan}, vững cả sự nghiệp lẫn gia đạo`,
    `Mùa thu hoạch chín của Nhật Trụ ${params.dayCanChi} (${params.dayPillarTitle})`,
  ];

  const overviews = [
    `Bước qua ngưỡng 30, trọng tâm lá số đổ dồn vào Nhật Trụ ${params.dayCanChi} — tượng "${params.dayPillarTitle}". ${params.dayPillarEssence}${
      params.hasMidCatVan
        ? ` Đặc biệt các Đại Vận trung niên đón luồng Cát Vận chạm hành ${params.dungThan} — đây là cửa sổ vàng để bứt phá thu nhập và mua sắm tài sản lớn.`
        : ` Chiến lược thắng lớn giai đoạn này là làm chắc, chọn cộng sự bổ hành ${params.dungThan} và giữ kỷ luật tài chính.`
    }`,
    `Trung vận là sân khấu chính của ${params.dayCanChi} (${params.strengthStatus}). ${params.dayPillarEssence} Cung Phu Thê tọa khí ${params.dayBranchMainGod} tạo bước ngoặt rõ cả về gia đạo lẫn sự nghiệp.${
      params.hasVault
        ? " Nhờ lá số có Tứ Mộ Khố giữ của, tiền bạc kiếm được từ tuổi 32–50 rất dễ tích tụ thành nhà đất hoặc tài sản dài hạn."
        : " Khi biết tập trung đúng 1–2 nguồn thu chủ lực, vị thế của bạn sẽ ổn định và ngày càng có tiếng nói."
    }`,
    `Từ 31 đến 55 tuổi, khí chất "${params.dayPillarTitle}" của Nhật Trụ ${params.dayCanChi} đạt độ sắc nét nhất. ${params.dayPillarEssence}${
      params.hasMidCatVan
        ? ` Vận trung niên có chu kỳ Cát Vận hỗ trợ mạnh — cứ mạnh dạn nâng cấp quy mô khi cơ hội chín muồi.`
        : ` Dù đôi lúc áp lực gánh vác gia đình và công việc tăng cao, bản lĩnh vững vàng sẽ giúp bạn xoay chuyển mọi thế khó.`
    }`,
    `Ở chặng 31–55 tuổi, Nhật Trụ ${params.dayCanChi} (${params.dayPillarTitle}) cho thấy bạn chuyển sang vai trò chủ động hơn hẳn: tự điều hành, đứng đầu nhóm hoặc xây thương hiệu mang tên mình. ${params.dayPillarEssence} Hành ${params.dungThan} và ${params.hyThan} chính là hai đòn bẩy giúp công danh lẫn tài lộc cùng đi lên.`,
    `Nếu tiền vận là lúc gieo hạt thì trung vận dưới ${params.dayCanChi} ("${params.dayPillarTitle}") là mùa thu hoạch thật sự. ${params.dayPillarEssence} Thế ${params.strengthStatus} kết hợp khí ${params.dayBranchMainGod} nhắc bạn vừa quyết đoán nắm thời cơ vừa giữ sự cân bằng trong tổ ấm.`,
    `Giai đoạn 31–55 tuổi mang đậm dấu ấn riêng của ${params.dayCanChi}. ${params.dayPillarEssence} Bạn bắt đầu rõ ràng hơn về điều mình muốn giữ và điều nên buông — càng tinh gọn mục tiêu theo hành ${params.dungThan}, thành quả thu về càng vượt mong đợi.`,
  ];

  const careers = [
    `Giai đoạn này tài vận bật mạnh nhất ở hướng ${params.secondCareer.toLowerCase()}. Từ tuổi 35 trở đi, nguồn thu đến nhiều từ uy tín, khách hàng cũ giới thiệu và tài sản tích lũy.`,
    `Rất thuận mở rộng sang ${params.secondCareer.toLowerCase()} hoặc kết hợp thêm ${params.thirdCareer.toLowerCase()}. Khả năng đàm phán và giữ tiền tốt hơn hẳn thời trẻ.`,
    `Nếu có ý định tự mở cơ sở, đầu tư dài hạn hoặc lên cấp quản lý, hãy ưu tiên lĩnh vực mang khí ${params.dungThan} như ${params.secondCareer.toLowerCase()} — tỷ lệ bền vững cực cao.`,
    `Đừng ôm đồm việc vặt: ở trung vận bạn kiếm tiền bằng kinh nghiệm, tầm nhìn và mối quan hệ chất lượng trong mảng ${params.thirdCareer.toLowerCase()}.`,
    `Dòng tiền tăng rõ rệt khi bạn chuẩn hóa quy trình hoặc xây thương hiệu cá nhân gắn với ${params.secondCareer.toLowerCase()}; tránh hùn hạp thiếu hợp đồng rõ ràng.`,
    `Sự nghiệp giai đoạn 31–55 tuổi đi theo đường cong tăng đều: càng giữ chữ tín và tập trung sâu vào ${params.secondCareer.toLowerCase()}, lộc trung niên càng dày.`,
  ];

  const advices = [
    `Chọn đúng người đồng hành (bạn đời và đối tác kinh doanh) có tính cách bổ khuyết cho ${params.dayMasterName} ${params.dayMasterEl} — đi cùng đúng người giúp bạn nhẹ gánh một nửa.`,
    `Chia rõ 3 giỏ tài chính (chi tiêu – dự phòng – tích sản) để bất kể thị trường lên xuống, gia đình vẫn luôn an tâm.`,
    `Biết nói "không" với những lời mời hấp dẫn nhưng lệch khỏi Dụng Thần ${params.dungThan} — tập trung mới tạo ra đột phá lớn.`,
    `Đừng quên lịch khám sức khỏe định kỳ và dành cuối tuần trọn vẹn cho người thân; sức khỏe và gia đạo yên ấm là hậu phương mạnh nhất.`,
    `Khi đạt thành tựu ở tuổi 35–45, giữ tâm khiêm hạ và chia sẻ cơ hội cho người đi sau sẽ giúp phúc khí kéo dài sang tận hậu vận.`,
    `Mỗi năm rà soát lại hướng đi một lần: bỏ bớt nhánh kém hiệu quả, dồn vốn và thời gian vào mảng sinh lời bền nhất.`,
  ];

  return {
    headline: headlines[v],
    overview: overviews[v],
    career: careers[(params.seed + 4) % careers.length],
    loveAndHealth: `${params.dayPillarSpouse} ${params.healthCue}`,
    advice: advices[(params.seed + 5) % advices.length],
  };
}

export function buildRichHauVanCopy(params: {
  seed: number;
  hourCanChi: string | null;
  hourNapAm: string | null;
  hourPeriodTitle: string | null;
  hourHiddenTalent: string | null;
  hourLateLifeSignature: string | null;
  hourGod: string;
  dungThan: ElementName;
  hyThan: ElementName;
  fourthCareer: string;
  hauTone: "Vượng Cát" | "Thuận Hòa" | "Rèn Lực";
  hauStyle: string;
  healthCue: string;
  luckyColors: string;
  luckyDirections: string;
}): RichStageCopy {
  const v = (params.seed + 2) % 6;

  if (!params.hourCanChi) {
    return {
      headline: `Hậu vận (56+ tuổi) — hướng tới sự an nhàn & dưỡng Dụng Thần ${params.dungThan}`,
      overview: `Hiện bạn chưa nhập giờ sinh nên hệ thống tạm ước lượng Hậu Vận qua Dụng Thần ${params.dungThan} và các Đại Vận sau tuổi 55. Chỉ cần chọn thêm khung Giờ sinh (12 canh giờ Tý–Hợi) trong hồ sơ, lá số sẽ mở khóa chính xác Trụ Giờ, cung Con Cái và bức tranh tuổi xế chiều của riêng bạn.`,
      career: `${params.hauStyle} Gợi ý công việc nhẹ nhàng mang niềm vui tuổi trung – cao niên: ${params.fourthCareer.toLowerCase()}.`,
      loveAndHealth: `${params.healthCue} Không gian sống hướng ${params.luckyDirections.toLowerCase()} với tông ${params.luckyColors.toLowerCase()} giúp tinh thần thư thái.`,
      advice: `Chủ động chuẩn bị quỹ an dưỡng và giữ nhịp sinh hoạt điều độ từ sớm — tâm rộng mở thì hậu vận tự khắc bình an.`,
    };
  }

  const hourSig = params.hourLateLifeSignature || "";
  const hourTalent = params.hourHiddenTalent || "";

  const headlines = [
    `Trụ Giờ ${params.hourCanChi} (${params.hourGod}) — cửa hậu phúc & niềm vui tuổi 56+`,
    `Chặng 56+ tuổi dưới ${params.hourPeriodTitle || params.hourCanChi} (${params.hourNapAm})`,
    `Hậu vận ${params.hourCanChi}: an tâm tài chính, ấm áp gia đạo và truyền thừa`,
    `Tuổi xế chiều thanh thản với năng lượng ${params.hourGod} tại Trụ Giờ ${params.hourCanChi}`,
    `Đích đến viên mãn của ${params.hourCanChi} — nhẹ gánh lo toan`,
    `Phúc khí tuổi 56+: khi trải nghiệm cả đời nở thành sự an yên`,
  ];

  const overviews = [
    `Trụ Giờ ${params.hourCanChi} (${params.hourNapAm}) đại diện cho kết quả cuối đời và cung Con Cái. ${hourSig} Khí ${params.hourGod} tại đây cho thấy ${
      params.hauTone === "Vượng Cát"
        ? `hậu vận cực kỳ sáng: càng lớn tuổi càng dễ gặp may mắn về tài sản, con cháu hiếu thuận hoặc người kế thừa vững vàng.`
        : `tuổi về sau bình ổn nhất khi bạn chủ động trao dần quyền điều hành, giữ nhịp sống thư thả và tận hưởng những sở thích cá nhân.`
    }`,
    `Sinh vào ${params.hourPeriodTitle || `giờ ${params.hourCanChi}`}, bức tranh từ 56 tuổi trở đi mang sắc thái ${params.hourGod}. ${hourSig}${
      params.hauTone === "Vượng Cát"
        ? ` Vì Trụ Giờ tương trợ Dụng–Hỷ Thần (${params.dungThan}/${params.hyThan}), đây là dấu hiệu 'hậu vận thắng tiền vận' — càng về sau càng sung túc và nhẹ lòng.`
        : ` Giữ tinh thần cởi mở với thế hệ trẻ và chăm sóc sức khỏe đều đặn sẽ khiến chặng đường này đầy ắp niềm vui.`
    }`,
    `Khép lại Tứ Trụ bằng ${params.hourCanChi} (${params.hourNapAm}), chặng hậu vận mở ra một nhịp sống rất riêng. ${hourSig} Thay vì chạy đua thành tích, bạn tìm thấy niềm hạnh phúc sâu sắc từ sự tự chủ và những đóng góp ý nghĩa cho gia đình.`,
    `Trụ Giờ ${params.hourCanChi} mang khí ${params.hourGod} báo hiệu tuổi 56+ không hề nhàm chán: ${hourSig} ${
      params.hauTone === "Vượng Cát"
        ? `Phúc lộc tụ về khá dày, không phải lo nghĩ nhiều về chuyện cơm áo.`
        : `Sự chuẩn bị tài chính từ trung vận sẽ giúp bạn hoàn toàn chủ động và thong dong.`
    }`,
    `Cung Con Cái và Hậu Vận tọa ${params.hourCanChi} cho thấy bạn là người có phúc tích lũy theo thời gian. ${hourSig} Càng sống bao dung và gần gũi thiên nhiên, sức khỏe lẫn vận may tuổi xế chiều càng vượng.`,
    `Khi bước qua tuổi 55, khí ${params.hourGod} của ${params.hourPeriodTitle || params.hourCanChi} dẫn lối bạn về trạng thái cân bằng đẹp nhất: ${hourSig}`,
  ];

  const advices = [
    `Từ tuổi 48–50 hãy bắt đầu giảm dần công việc nặng áp lực, chuyển sang nguồn thu thụ động hoặc vai trò cố vấn nhẹ nhàng.`,
    `Giữ 1–2 sở thích vui (trồng cây, du lịch, làm bánh, đọc sách, gặp bạn cũ) để mỗi ngày tuổi hậu vận luôn tràn năng lượng tươi trẻ.`,
    `Tin tưởng và cho con cháu không gian tự lập — sự tôn trọng nhẹ nhàng sẽ giữ gia đình luôn gắn bó, ấm êm.`,
    `Duy trì thói quen đi bộ buổi sáng, ngủ đủ giấc và sống trong không gian thoáng sáng hướng ${params.luckyDirections.toLowerCase()}.`,
    `Gieo duyên lành, chia sẻ kinh nghiệm cho lớp trẻ — phúc đức tạo ra chính là lá bùa hộ mệnh tốt nhất của tuổi già.`,
    `Đừng quá tiết kiệm với niềm vui của chính mình ở chặng này: bạn xứng đáng tận hưởng thành quả đã vun đắp suốt cả đời.`,
  ];

  return {
    headline: headlines[v],
    overview: overviews[v],
    career: `${hourTalent} ${params.hauStyle} Mảng ${params.fourthCareer.toLowerCase()} cũng rất hợp nếu muốn duy trì hoạt động nhẹ nhàng cho vui.`,
    loveAndHealth: `${params.healthCue} Bố trí góc nghỉ ngơi thoáng sáng hướng ${params.luckyDirections.toLowerCase()} với tông ${params.luckyColors.toLowerCase()} để dưỡng thân tâm.`,
    advice: advices[(params.seed + 1) % advices.length],
  };
}
