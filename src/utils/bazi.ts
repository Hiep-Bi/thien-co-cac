import { ElementName, FIVE_ELEMENTS_DATA } from "./fiveElements";

export interface StemInfo {
  index: number;
  name: string;
  element: ElementName;
  yinYang: "Dương" | "Âm";
  symbol: string;
  natureTitle: string;
  archetype: string;
}

export interface BranchInfo {
  index: number;
  name: string;
  zodiacAnimal: string;
  element: ElementName;
  yinYang: "Dương" | "Âm";
  timeRange: string;
  hiddenStems: Array<{ stemIndex: number; weight: number; role: "Bản Khí" | "Trung Khí" | "Dư Khí" }>;
}

export interface BaziPillar {
  key: "year" | "month" | "day" | "hour";
  label: string;
  subLabel: string;
  ageSpan: string;
  stem: StemInfo;
  branch: BranchInfo;
  canChi: string;
  napAm: string;
  napAmElement: ElementName;
  stemTenGod: string;
  hiddenStemsDetail: Array<{ stem: StemInfo; tenGod: string; role: string }>;
  isEstimated?: boolean;
}

export interface LifeStageAnalysis {
  stageKey: "tienVan" | "trungVan" | "hauVan";
  label: string;
  ageRange: string;
  governingPillars: string;
  ratingLabel: string;
  headline: string;
  overview: string;
  careerAndWealth: string;
  relationshipsAndHealth: string;
  keyAdvice: string;
}

export interface DaYunCycle {
  index: number;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  canChi: string;
  stemElement: ElementName;
  branchElement: ElementName;
  tenGod: string;
  favorability: "Cát Vận" | "Bình Hòa" | "Rèn Lực";
  theme: string;
}

export interface BaziAnalysisResult {
  inputSummary: {
    solarDate: string;
    timeLabel: string;
    gender: "Nam" | "Nữ";
    hasExactHour: boolean;
    lateRatDayShift: boolean;
    solarTermNote: string;
  };
  pillars: {
    year: BaziPillar;
    month: BaziPillar;
    day: BaziPillar;
    hour: BaziPillar | null;
  };
  napAmYear: {
    name: string;
    element: ElementName;
    explanation: string;
  };
  dayMaster: {
    stem: StemInfo;
    strengthStatus: "Thân Vượng" | "Thân Trung Hòa" | "Thân Nhược";
    supportRatio: number; // 0-100
    seasonSupport: "Đắc Lệnh" | "Bình Lệnh" | "Thất Lệnh";
    corePersonality: string;
    whyHourMatters: string;
  };
  elementDistribution: Record<
    ElementName,
    {
      score: number;
      percent: number;
      status: "Vượng" | "Cân Bằng" | "Thiếu";
    }
  >;
  missingElements: ElementName[];
  dominantElement: ElementName;
  usefulGod: {
    dungThan: ElementName;
    hyThan: ElementName;
    kyThan: ElementName;
    reason: string;
    luckyColors: string;
    luckyDirections: string;
    luckyMaterials: string;
    careerSuggestions: string[];
    dailyHabit: string;
  };
  kuaInfo: {
    trigram: string;
    group: "Đông Tứ Mệnh" | "Tây Tứ Mệnh";
  };
  lifeStages: {
    tienVan: LifeStageAnalysis;
    trungVan: LifeStageAnalysis;
    hauVan: LifeStageAnalysis;
  };
  daYunDirection: "Thuận Hành" | "Nghịch Hành";
  daYunCycles: DaYunCycle[];
  aiSummaryNote: string;
}

export const HEAVENLY_STEMS: StemInfo[] = [
  {
    index: 0,
    name: "Giáp",
    element: "Mộc",
    yinYang: "Dương",
    symbol: "Cây Cổ Thụ",
    natureTitle: "Giáp Mộc — Trụ Cột Vươn Cao",
    archetype:
      "Thẳng thắn, giàu ý chí tiên phong, có khí chất người mở đường và thích xây dựng nền móng bền vững dài lâu.",
  },
  {
    index: 1,
    name: "Ất",
    element: "Mộc",
    yinYang: "Âm",
    symbol: "Hoa Thảo & Dây Leo",
    natureTitle: "Ất Mộc — Mềm Mại Mà Dẻo Dai",
    archetype:
      "Linh hoạt, tinh tế, khéo ứng biến và có sức sống bền bỉ đáng kinh ngạc; giỏi kết nối lòng người và thích nghi nghịch cảnh.",
  },
  {
    index: 2,
    name: "Bính",
    element: "Hỏa",
    yinYang: "Dương",
    symbol: "Mặt Trời Rực Rỡ",
    natureTitle: "Bính Hỏa — Quang Minh Tỏa Sáng",
    archetype:
      "Nhiệt thành, phóng khoáng, truyền cảm hứng mạnh mẽ và giàu năng lượng lãnh đạo; làm việc hết mình khi có lý tưởng rõ ràng.",
  },
  {
    index: 3,
    name: "Đinh",
    element: "Hỏa",
    yinYang: "Âm",
    symbol: "Ngọn Đèn & Lửa Lò",
    natureTitle: "Đinh Hỏa — Ánh Sáng Tinh Tế",
    archetype:
      "Sâu sắc, ấm áp, trực giác nhạy bén và kiên trì âm thầm; giỏi soi sáng vấn đề phức tạp và truyền hơi ấm bền bỉ cho tập thể.",
  },
  {
    index: 4,
    name: "Mậu",
    element: "Thổ",
    yinYang: "Dương",
    symbol: "Núi Cao Thành Lũy",
    natureTitle: "Mậu Thổ — Vững Chãi Trầm Hùng",
    archetype:
      "Điềm tĩnh, đáng tin cậy, bao dung và giữ chữ tín; là điểm tựa vững vàng trong gia đình lẫn công việc lớn.",
  },
  {
    index: 5,
    name: "Kỷ",
    element: "Thổ",
    yinYang: "Âm",
    symbol: "Đất Vườn Mầu Mỡ",
    natureTitle: "Kỷ Thổ — Dưỡng Sinh Tỉ Mỉ",
    archetype:
      "Chu toàn, khéo léo, thực tế và biết vun vén từ những chi tiết nhỏ; có tài nuôi dưỡng dự án và chăm lo hậu phương.",
  },
  {
    index: 6,
    name: "Canh",
    element: "Kim",
    yinYang: "Dương",
    symbol: "Kiếm Rèn & Khoáng Thạch",
    natureTitle: "Canh Kim — Cương Nghị Quả Quyết",
    archetype:
      "Mạnh mẽ, trọng nghĩa khí, hành động dứt khoát và không ngại thử thách; càng qua rèn giũa càng bén sắc và có uy tín.",
  },
  {
    index: 7,
    name: "Tân",
    element: "Kim",
    yinYang: "Âm",
    symbol: "Ngọc Quý & Trang Sức",
    natureTitle: "Tân Kim — Sắc Sảo Thanh Cao",
    archetype:
      "Có gu thẩm mỹ cao, tư duy mạch lạc, đề cao chuẩn mực và sự tinh gọn; dễ tỏa sáng trong môi trường tôn trọng chất lượng.",
  },
  {
    index: 8,
    name: "Nhâm",
    element: "Thủy",
    yinYang: "Dương",
    symbol: "Biển Lớn & Sông Dài",
    natureTitle: "Nhâm Thủy — Trí Tuệ Rộng Mở",
    archetype:
      "Thông minh, nhìn xa trông rộng, phóng khoáng và nhạy với xu thế mới; hợp làm chiến lược, giao thương và sáng tạo.",
  },
  {
    index: 9,
    name: "Quý",
    element: "Thủy",
    yinYang: "Âm",
    symbol: "Mưa Xuân & Suối Nguồn",
    natureTitle: "Quý Thủy — Thâm Trầm Thấu Cảm",
    archetype:
      "Mẫn cảm, giàu trí tưởng tượng, biết lắng nghe và thấm nhuần chiều sâu; giỏi mưu lược mềm và chữa lành tâm lý.",
  },
];

export const EARTHLY_BRANCHES: BranchInfo[] = [
  {
    index: 0,
    name: "Tý",
    zodiacAnimal: "Chuột",
    element: "Thủy",
    yinYang: "Dương",
    timeRange: "23:00 – 00:59",
    hiddenStems: [{ stemIndex: 9, weight: 1.0, role: "Bản Khí" }],
  },
  {
    index: 1,
    name: "Sửu",
    zodiacAnimal: "Trâu",
    element: "Thổ",
    yinYang: "Âm",
    timeRange: "01:00 – 02:59",
    hiddenStems: [
      { stemIndex: 5, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 9, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 7, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 2,
    name: "Dần",
    zodiacAnimal: "Hổ",
    element: "Mộc",
    yinYang: "Dương",
    timeRange: "03:00 – 04:59",
    hiddenStems: [
      { stemIndex: 0, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 2, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 4, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 3,
    name: "Mão",
    zodiacAnimal: "Mèo",
    element: "Mộc",
    yinYang: "Âm",
    timeRange: "05:00 – 06:59",
    hiddenStems: [{ stemIndex: 1, weight: 1.0, role: "Bản Khí" }],
  },
  {
    index: 4,
    name: "Thìn",
    zodiacAnimal: "Rồng",
    element: "Thổ",
    yinYang: "Dương",
    timeRange: "07:00 – 08:59",
    hiddenStems: [
      { stemIndex: 4, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 1, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 9, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 5,
    name: "Tỵ",
    zodiacAnimal: "Rắn",
    element: "Hỏa",
    yinYang: "Âm",
    timeRange: "09:00 – 10:59",
    hiddenStems: [
      { stemIndex: 2, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 6, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 4, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 6,
    name: "Ngọ",
    zodiacAnimal: "Ngựa",
    element: "Hỏa",
    yinYang: "Dương",
    timeRange: "11:00 – 12:59",
    hiddenStems: [
      { stemIndex: 3, weight: 0.7, role: "Bản Khí" },
      { stemIndex: 5, weight: 0.3, role: "Trung Khí" },
    ],
  },
  {
    index: 7,
    name: "Mùi",
    zodiacAnimal: "Dê",
    element: "Thổ",
    yinYang: "Âm",
    timeRange: "13:00 – 14:59",
    hiddenStems: [
      { stemIndex: 5, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 3, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 1, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 8,
    name: "Thân",
    zodiacAnimal: "Khỉ",
    element: "Kim",
    yinYang: "Dương",
    timeRange: "15:00 – 16:59",
    hiddenStems: [
      { stemIndex: 6, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 8, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 4, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 9,
    name: "Dậu",
    zodiacAnimal: "Gà",
    element: "Kim",
    yinYang: "Âm",
    timeRange: "17:00 – 18:59",
    hiddenStems: [{ stemIndex: 7, weight: 1.0, role: "Bản Khí" }],
  },
  {
    index: 10,
    name: "Tuất",
    zodiacAnimal: "Chó",
    element: "Thổ",
    yinYang: "Dương",
    timeRange: "19:00 – 20:59",
    hiddenStems: [
      { stemIndex: 4, weight: 0.6, role: "Bản Khí" },
      { stemIndex: 7, weight: 0.25, role: "Trung Khí" },
      { stemIndex: 3, weight: 0.15, role: "Dư Khí" },
    ],
  },
  {
    index: 11,
    name: "Hợi",
    zodiacAnimal: "Heo",
    element: "Thủy",
    yinYang: "Âm",
    timeRange: "21:00 – 22:59",
    hiddenStems: [
      { stemIndex: 8, weight: 0.7, role: "Bản Khí" },
      { stemIndex: 0, weight: 0.3, role: "Trung Khí" },
    ],
  },
];

export const HOUR_BRANCH_OPTIONS = EARTHLY_BRANCHES.map((b) => ({
  branchIndex: b.index,
  hourValue: b.index === 0 ? "00" : String(b.index * 2 - 1).padStart(2, "0"),
  label: `Giờ ${b.name} (${b.timeRange})`,
}));

// 30 pairs of 60 Sexagenary Cycle Nạp Âm (index 0 = Giáp Tý / Ất Sửu)
const NAP_AM_60: Array<{ name: string; element: ElementName; note: string }> = [
  { name: "Hải Trung Kim", element: "Kim", note: "Vàng trong biển — nội lực ẩn sâu, càng trưởng thành càng lộ khí chất quý." },
  { name: "Lư Trung Hỏa", element: "Hỏa", note: "Lửa trong lò — nhiệt huyết bền bỉ, cần môi trường kỷ luật để rèn thành đại khí." },
  { name: "Đại Lâm Mộc", element: "Mộc", note: "Gỗ rừng lớn — chí lớn, thích che chở và phát triển mạnh nhờ tập thể đồng hành." },
  { name: "Lộ Bàng Thổ", element: "Thổ", note: "Đất ven đường — rộng mở, dễ kết giao, càng đi nhiều trải nghiệm càng vững vàng." },
  { name: "Kiếm Phong Kim", element: "Kim", note: "Vàng mũi kiếm — sắc bén, quyết đoán, có khả năng bứt phá trong môi trường cạnh tranh." },
  { name: "Sơn Đầu Hỏa", element: "Hỏa", note: "Lửa trên núi — tầm nhìn cao, sáng tạo mạnh, hợp lĩnh vực dẫn dắt và truyền cảm hứng." },
  { name: "Giản Hạ Thủy", element: "Thủy", note: "Nước khe suối — tinh tế, lanh lợi, biết chọn lối đi thông minh thay vì đối đầu cứng." },
  { name: "Thành Đầu Thổ", element: "Thổ", note: "Đất đầu thành — nguyên tắc, kiên định, có năng lực bảo vệ thành quả và quản trị rủi ro." },
  { name: "Bạch Lạp Kim", element: "Kim", note: "Vàng chân đèn — sáng tạo, trọng uy tín, càng qua thử thách càng định hình giá trị riêng." },
  { name: "Dương Liễu Mộc", element: "Mộc", note: "Gỗ cây liễu — mềm dẻo, duyên dáng, giỏi ngoại giao và thích nghi cực tốt." },
  { name: "Tuyền Trung Thủy", element: "Thủy", note: "Nước trong suối nguồn — trong sáng, tư duy mạch lạc, càng đào sâu chuyên môn càng vượng." },
  { name: "Ốc Thượng Thổ", element: "Thổ", note: "Đất nóc nhà — tự trọng, chu đáo, coi trọng nền nếp và sự ổn định gia đạo." },
  { name: "Tích Lịch Hỏa", element: "Hỏa", note: "Lửa sấm sét — bùng nổ, nhạy bén thời cơ, tạo bước ngoặt nhanh khi gặp đúng thời." },
  { name: "Tùng Bách Mộc", element: "Mộc", note: "Gỗ tùng bách — ngay thẳng, bền gan, càng gặp gió lớn càng chứng tỏ bản lĩnh." },
  { name: "Trường Lưu Thủy", element: "Thủy", note: "Nước sông dài — tầm nhìn xa, năng động, hợp kinh doanh lưu thông và di chuyển mở rộng." },
  { name: "Sa Trung Kim", element: "Kim", note: "Vàng trong cát — tài năng tiềm ẩn, cần thời gian đãi lọc để tỏa sáng rực rỡ ở trung vận." },
  { name: "Sơn Hạ Hỏa", element: "Hỏa", note: "Lửa chân núi — ấm áp, tinh tế, giàu đam mê nhưng biết kiểm soát nhịp độ." },
  { name: "Bình Địa Mộc", element: "Mộc", note: "Gỗ đồng bằng — hài hòa, dễ gần, xây dựng sự nghiệp bền chắc nhờ chữ tín." },
  { name: "Bích Thượng Thổ", element: "Thổ", note: "Đất trên tường — có khung nguyên tắc rõ ràng, giỏi bảo vệ và hoàn thiện hệ thống." },
  { name: "Kim Bạch Kim", element: "Kim", note: "Vàng pha bạc — sắc sảo, độc lập, phù hợp công việc đòi hỏi tư duy chuẩn xác và quản lý tài chính." },
  { name: "Phúc Đăng Hỏa", element: "Hỏa", note: "Lửa đèn lớn — tâm sáng, giàu trực giác, giỏi soi đường và truyền tri thức cho người khác." },
  { name: "Thiên Hà Thủy", element: "Thủy", note: "Nước ngân hà — thanh cao, trí tuệ rộng, dễ có duyên với nghệ thuật, công nghệ và tư vấn." },
  { name: "Đại Trạch Thổ", element: "Thổ", note: "Đất nền rộng — phóng khoáng, bao dung, có khí chất người đứng mũi chịu sào." },
  { name: "Thoa Xuyến Kim", element: "Kim", note: "Vàng trang sức — tinh tế, có duyên tài lộc và thẩm mỹ cao, tỏa sáng nhờ sự chỉn chu." },
  { name: "Tang Đố Mộc", element: "Mộc", note: "Gỗ cây dâu — cần cù, chịu khó đổi mới, biết biến thử thách thành giá trị thực tế." },
  { name: "Đại Khê Thủy", element: "Thủy", note: "Nước khe lớn — mạnh mẽ, ham học hỏi, tư duy linh hoạt và thích chinh phục mục tiêu mới." },
  { name: "Sa Trung Thổ", element: "Thổ", note: "Đất pha cát — đa tài, dễ hòa nhập, cần tập trung mục tiêu để tích tụ thành tài sản lớn." },
  { name: "Thiên Thượng Hỏa", element: "Hỏa", note: "Lửa trên trời — quang minh, hào sảng, có duyên với công chúng và danh tiếng." },
  { name: "Thạch Lựu Mộc", element: "Mộc", note: "Gỗ thạch lựu — kiên cường, sinh lực mạnh, càng trải nghiệm nhiều càng đơm hoa kết trái." },
  { name: "Đại Hải Thủy", element: "Thủy", note: "Nước biển lớn — hoài bão rộng, tư duy lớn, hợp sân chơi mở và các dự án quy mô." },
];

const CAREER_BY_ELEMENT: Record<ElementName, string[]> = {
  Kim: [
    "Tài chính, ngân hàng, kế toán – kiểm toán",
    "Pháp lý, quản trị vận hành, kỹ thuật cơ khí – công nghệ chính xác",
    "Trang sức, đồng hồ, bất động sản cao cấp",
  ],
  Mộc: [
    "Giáo dục, đào tạo, xuất bản, viết lách & truyền thông nội dung",
    "Kiến trúc xanh, thiết kế nội thất, thời trang bền vững",
    "Y dược thảo mộc, chăm sóc sức khỏe, nông nghiệp công nghệ cao",
  ],
  Thủy: [
    "Công nghệ thông tin, dữ liệu, thương mại điện tử & logistics",
    "Tư vấn chiến lược, ngoại giao, du lịch, truyền thông số",
    "Đồ uống, dịch vụ trải nghiệm, nghệ thuật & tâm lý học",
  ],
  Hỏa: [
    "Marketing, thương hiệu, sân khấu, sáng tạo nội dung & AI",
    "Ẩm thực, tiệm bánh – cà phê, năng lượng & công nghệ ánh sáng",
    "Kinh doanh bán lẻ, đào tạo truyền cảm hứng, lãnh đạo dự án",
  ],
  Thổ: [
    "Bất động sản, xây dựng, quy hoạch & quản trị chuỗi cung ứng",
    "Tư vấn quản trị, nhân sự, bảo hiểm & đầu tư tích sản",
    "Gốm sứ, nông sản đặc sản, lưu trú – khách sạn",
  ],
};

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function getSexagenaryIndex(stemIdx: number, branchIdx: number): number {
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stemIdx && i % 12 === branchIdx) {
      return i;
    }
  }
  return 0;
}

function getNapAmForPillar(stemIdx: number, branchIdx: number) {
  const cycleIdx = getSexagenaryIndex(stemIdx, branchIdx);
  return NAP_AM_60[Math.floor(cycleIdx / 2)] || NAP_AM_60[0];
}

// Exact Gregorian -> Julian Day Number
export function getJulianDayNumber(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

// Approximate Solar Term (Tiết Khí) boundaries for Bát Tự solar month (0 = Dần .. 11 = Sửu)
// Boundaries: Tiểu Hàn (~6/1), Lập Xuân (~4/2), Kinh Trập (~6/3), Thanh Minh (~5/4),
// Lập Hạ (~6/5), Mang Chủng (~6/6), Tiểu Thử (~7/7), Lập Thu (~8/8),
// Bạch Lộ (~8/9), Hàn Lộ (~8/10), Lập Đông (~7/11), Đại Tuyết (~7/12)
const SOLAR_TERM_DAYS = [
  { month: 1, day: 6, term: "Tiểu Hàn", solarMonthOffset: 11, branchIdx: 1 }, // Sửu
  { month: 2, day: 4, term: "Lập Xuân", solarMonthOffset: 0, branchIdx: 2 }, // Dần
  { month: 3, day: 6, term: "Kinh Trập", solarMonthOffset: 1, branchIdx: 3 }, // Mão
  { month: 4, day: 5, term: "Thanh Minh", solarMonthOffset: 2, branchIdx: 4 }, // Thìn
  { month: 5, day: 6, term: "Lập Hạ", solarMonthOffset: 3, branchIdx: 5 }, // Tỵ
  { month: 6, day: 6, term: "Mang Chủng", solarMonthOffset: 4, branchIdx: 6 }, // Ngọ
  { month: 7, day: 7, term: "Tiểu Thử", solarMonthOffset: 5, branchIdx: 7 }, // Mùi
  { month: 8, day: 8, term: "Lập Thu", solarMonthOffset: 6, branchIdx: 8 }, // Thân
  { month: 9, day: 8, term: "Bạch Lộ", solarMonthOffset: 7, branchIdx: 9 }, // Dậu
  { month: 10, day: 8, term: "Hàn Lộ", solarMonthOffset: 8, branchIdx: 10 }, // Tuất
  { month: 11, day: 7, term: "Lập Đông", solarMonthOffset: 9, branchIdx: 11 }, // Hợi
  { month: 12, day: 7, term: "Đại Tuyết", solarMonthOffset: 10, branchIdx: 0 }, // Tý
];

function getSolarMonthInfo(year: number, month: number, day: number) {
  // Check if before Lập Xuân (Feb 4) -> belongs to previous Bát Tự year
  const isBeforeLapXuan = month < 2 || (month === 2 && day < 4);
  const baziYear = isBeforeLapXuan ? year - 1 : year;

  // Find current solar month offset (0 = Dần .. 11 = Sửu)
  const mmdd = month * 100 + day;
  let chosen = SOLAR_TERM_DAYS[11]; // Đại Tuyết (Tý) if Jan 1–5
  for (let i = 0; i < SOLAR_TERM_DAYS.length; i++) {
    const boundary = SOLAR_TERM_DAYS[i].month * 100 + SOLAR_TERM_DAYS[i].day;
    if (mmdd >= boundary) {
      chosen = SOLAR_TERM_DAYS[i];
    }
  }

  return {
    baziYear,
    isBeforeLapXuan,
    solarMonthOffset: chosen.solarMonthOffset,
    monthBranchIdx: chosen.branchIdx,
    termName: chosen.term,
  };
}

export function getTenGod(dayStem: StemInfo, targetStem: StemInfo): string {
  const sameYinYang = dayStem.yinYang === targetStem.yinYang;
  const dmEl = dayStem.element;
  const tEl = targetStem.element;
  const cycle = FIVE_ELEMENTS_DATA[dmEl];

  if (tEl === dmEl) return sameYinYang ? "Tỷ Kiên" : "Kiếp Tài";
  if (tEl === cycle.generates) return sameYinYang ? "Thực Thần" : "Thương Quan";
  if (tEl === cycle.overcomes) return sameYinYang ? "Thiên Tài" : "Chính Tài";
  if (tEl === cycle.overcomeBy) return sameYinYang ? "Thất Sát" : "Chính Quan";
  // generatedBy
  return sameYinYang ? "Thiên Ấn" : "Chính Ấn";
}

function getHourBranchIndex(hour: number): number {
  if (hour === 23 || hour === 0) return 0; // Tý
  return Math.floor((hour + 1) / 2);
}

function calculateKua(year: number, gender: "Nam" | "Nữ") {
  const sumDigits = (n: number) => {
    let s = Math.abs(n);
    while (s > 9) {
      s = String(s)
        .split("")
        .reduce((acc, ch) => acc + Number(ch), 0);
    }
    return s;
  };
  const sum = sumDigits(year % 100);
  let kua: number;
  if (gender === "Nam") {
    kua = year < 2000 ? 10 - sum : 9 - sum;
    if (kua <= 0) kua += 9;
    if (kua === 5) kua = 2;
  } else {
    kua = year < 2000 ? sum + 5 : sum + 6;
    kua = sumDigits(kua);
    if (kua === 5) kua = 8;
  }
  const map: Record<number, { trigram: string; group: "Đông Tứ Mệnh" | "Tây Tứ Mệnh" }> = {
    1: { trigram: "Khảm (Thủy)", group: "Đông Tứ Mệnh" },
    2: { trigram: "Khôn (Thổ)", group: "Tây Tứ Mệnh" },
    3: { trigram: "Chấn (Mộc)", group: "Đông Tứ Mệnh" },
    4: { trigram: "Tốn (Mộc)", group: "Đông Tứ Mệnh" },
    6: { trigram: "Càn (Kim)", group: "Tây Tứ Mệnh" },
    7: { trigram: "Đoài (Kim)", group: "Tây Tứ Mệnh" },
    8: { trigram: "Cấn (Thổ)", group: "Tây Tứ Mệnh" },
    9: { trigram: "Ly (Hỏa)", group: "Đông Tứ Mệnh" },
  };
  return map[kua] || map[1];
}

function buildPillar(params: {
  key: "year" | "month" | "day" | "hour";
  label: string;
  subLabel: string;
  ageSpan: string;
  stemIdx: number;
  branchIdx: number;
  dayStem: StemInfo;
}): BaziPillar {
  const stem = HEAVENLY_STEMS[params.stemIdx];
  const branch = EARTHLY_BRANCHES[params.branchIdx];
  const napAm = getNapAmForPillar(params.stemIdx, params.branchIdx);
  return {
    key: params.key,
    label: params.label,
    subLabel: params.subLabel,
    ageSpan: params.ageSpan,
    stem,
    branch,
    canChi: `${stem.name} ${branch.name}`,
    napAm: napAm.name,
    napAmElement: napAm.element,
    stemTenGod: params.key === "day" ? "Nhật Chủ" : getTenGod(params.dayStem, stem),
    hiddenStemsDetail: branch.hiddenStems.map((hs) => {
      const hiddenStem = HEAVENLY_STEMS[hs.stemIndex];
      return {
        stem: hiddenStem,
        tenGod: getTenGod(params.dayStem, hiddenStem),
        role: hs.role,
      };
    }),
  };
}

function evaluateStageTone(
  pillar: BaziPillar | null,
  dungThan: ElementName,
  hyThan: ElementName,
  kyThan: ElementName
): "Vượng Cát" | "Thuận Hòa" | "Rèn Lực" {
  if (!pillar) return "Thuận Hòa";
  const els = [pillar.stem.element, pillar.branch.element];
  if (els.includes(dungThan) || els.includes(hyThan)) return "Vượng Cát";
  if (els.every((el) => el === kyThan)) return "Rèn Lực";
  return "Thuận Hòa";
}

function describeTenGodLifeCue(tenGod: string): string {
  switch (tenGod) {
    case "Chính Quan":
    case "Thất Sát":
      return "có duyên với vị thế, trách nhiệm, kỷ luật và cơ hội thăng tiến qua năng lực thật";
    case "Chính Tài":
    case "Thiên Tài":
      return "nhạy bén tài lộc, dễ gặp cơ hội kinh doanh, đầu tư hoặc tích lũy nguồn thu thực tế";
    case "Thực Thần":
    case "Thương Quan":
      return "giàu sức sáng tạo, tư duy độc lập, dễ nổi bật nhờ tài năng chuyên môn hoặc sản phẩm riêng";
    case "Chính Ấn":
    case "Thiên Ấn":
      return "được quý nhân, gia đình hoặc tri thức nâng đỡ; càng học sâu càng mở đường rộng";
    case "Tỷ Kiên":
    case "Kiếp Tài":
      return "tự lực cánh sinh mạnh, nhiều bạn bè đồng hành nhưng cần quản trị rạch ròi tài chính chung";
    default:
      return "vận khí đi theo bản lĩnh tự chủ của chính Nhật Chủ";
  }
}

export function calculateBaziChart(params: {
  birthDate: string; // YYYY-MM-DD
  birthHour: string; // "00"-"23" or "unknown"
  birthMinute?: string;
  gender: "Nam" | "Nữ";
}): BaziAnalysisResult | null {
  const parts = params.birthDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  if (year < 1924 || year > 2099 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const hasExactHour = params.birthHour !== "unknown" && params.birthHour !== "";
  const parsedHour = hasExactHour ? Math.max(0, Math.min(23, Number(params.birthHour) || 0)) : null;
  const parsedMinute = hasExactHour ? Math.max(0, Math.min(59, Number(params.birthMinute) || 0)) : 0;

  // Late Rat Hour (23:00-23:59) shifts the Day Pillar forward by 1 day in Bát Tự
  const lateRatDayShift = parsedHour === 23;

  // 1. Year & Month Pillars (based on Solar Terms / Tiết Khí)
  const solarMonth = getSolarMonthInfo(year, month, day);
  const yearStemIdx = mod(solarMonth.baziYear - 4, 10);
  const yearBranchIdx = mod(solarMonth.baziYear - 4, 12);

  // Five Tigers Escaping (Ngũ Hổ Độn)
  const monthStemIdx = mod((yearStemIdx % 5) * 2 + 2 + solarMonth.solarMonthOffset, 10);
  const monthBranchIdx = solarMonth.monthBranchIdx;

  // 2. Day Pillar (Nhật Chủ) via Julian Day Number (Anchor: 2000-01-01 = JDN 2451545 = Mậu Ngọ [4, 6])
  const jdn = getJulianDayNumber(year, month, day) + (lateRatDayShift ? 1 : 0);
  const dayStemIdx = mod(jdn - 2451545 + 4, 10);
  const dayBranchIdx = mod(jdn - 2451545 + 6, 12);
  const dayMasterStem = HEAVENLY_STEMS[dayStemIdx];

  // 3. Hour Pillar (Ngũ Thử Độn)
  let hourPillar: BaziPillar | null = null;
  if (parsedHour !== null) {
    const hourBranchIdx = getHourBranchIndex(parsedHour);
    const hourStemIdx = mod((dayStemIdx % 5) * 2 + hourBranchIdx, 10);
    hourPillar = buildPillar({
      key: "hour",
      label: "Trụ Giờ",
      subLabel: "Con Cái & Hậu Vận",
      ageSpan: "56+ tuổi",
      stemIdx: hourStemIdx,
      branchIdx: hourBranchIdx,
      dayStem: dayMasterStem,
    });
  }

  const yearPillar = buildPillar({
    key: "year",
    label: "Trụ Năm",
    subLabel: "Tổ Nghiệp & Tiền Vận",
    ageSpan: "1 – 16 tuổi",
    stemIdx: yearStemIdx,
    branchIdx: yearBranchIdx,
    dayStem: dayMasterStem,
  });

  const monthPillar = buildPillar({
    key: "month",
    label: "Trụ Tháng",
    subLabel: "Lệnh Tháng & Lập Thân",
    ageSpan: "17 – 30 tuổi",
    stemIdx: monthStemIdx,
    branchIdx: monthBranchIdx,
    dayStem: dayMasterStem,
  });

  const dayPillar = buildPillar({
    key: "day",
    label: "Trụ Ngày",
    subLabel: "Nhật Chủ & Trung Vận",
    ageSpan: "31 – 55 tuổi",
    stemIdx: dayStemIdx,
    branchIdx: dayBranchIdx,
    dayStem: dayMasterStem,
  });

  // 4. Five Elements weighted score across 8 characters (with Month Branch = Lệnh Tháng carrying higher weight)
  const scores: Record<ElementName, number> = {
    Kim: 0,
    Mộc: 0,
    Thủy: 0,
    Hỏa: 0,
    Thổ: 0,
  };

  const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
  for (const p of activePillars) {
    const stemWeight = p.key === "day" ? 1.2 : 1.0;
    const branchWeight = p.key === "month" ? 2.4 : p.key === "day" ? 1.5 : 1.2;
    scores[p.stem.element] += stemWeight;
    for (const hs of p.branch.hiddenStems) {
      const hsEl = HEAVENLY_STEMS[hs.stemIndex].element;
      scores[hsEl] += branchWeight * hs.weight;
    }
  }

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
  const elementDistribution = (["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as ElementName[]).reduce(
    (acc, el) => {
      const percent = Math.round((scores[el] / totalScore) * 100);
      const status: "Vượng" | "Cân Bằng" | "Thiếu" =
        percent >= 28 ? "Vượng" : percent <= 10 ? "Thiếu" : "Cân Bằng";
      acc[el] = {
        score: Number(scores[el].toFixed(2)),
        percent,
        status,
      };
      return acc;
    },
    {} as BaziAnalysisResult["elementDistribution"]
  );

  const sortedByScore = (["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as ElementName[]).sort(
    (a, b) => scores[b] - scores[a]
  );
  const dominantElement = sortedByScore[0];
  const missingElements = (["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as ElementName[]).filter(
    (el) => elementDistribution[el].percent <= 8
  );

  // 5. Day Master Strength (Thân Vượng / Trung Hòa / Thân Nhược) & Dụng Thần
  const dmElement = dayMasterStem.element;
  const dmCycle = FIVE_ELEMENTS_DATA[dmElement];
  const supportScore = scores[dmElement] + scores[dmCycle.generatedBy];
  const supportRatio = Math.round((supportScore / totalScore) * 100);

  const monthEl = monthPillar.branch.element;
  const seasonSupport: "Đắc Lệnh" | "Bình Lệnh" | "Thất Lệnh" =
    monthEl === dmElement || monthEl === dmCycle.generatedBy
      ? "Đắc Lệnh"
      : monthEl === dmCycle.overcomeBy
        ? "Thất Lệnh"
        : "Bình Lệnh";

  const strengthStatus: "Thân Vượng" | "Thân Trung Hòa" | "Thân Nhược" =
    supportRatio >= 56
      ? "Thân Vượng"
      : supportRatio <= 43
        ? "Thân Nhược"
        : "Thân Trung Hòa";

  let dungThan: ElementName;
  let hyThan: ElementName;
  let kyThan: ElementName;
  let dungThanReason: string;

  if (strengthStatus === "Thân Nhược") {
    // Weak Day Master -> needs Ấn (generatedBy) & Tỷ/Kiếp (same element)
    dungThan = dmCycle.generatedBy;
    hyThan = dmElement;
    kyThan = dmCycle.overcomeBy;
    dungThanReason = `Nhật Chủ ${dayMasterStem.name} ${dmElement} hiện ở thế Thân Nhược (${supportRatio}% khí trợ thân), nên lấy ${dungThan} (Ấn tinh tương sinh) làm Dụng Thần và ${hyThan} (Tỷ Kiếp trợ lực) làm Hỷ Thần để bồi đắp nội lực, gánh vững tài lộc.`;
  } else if (strengthStatus === "Thân Vượng") {
    // Strong Day Master -> needs Thực/Thương (generates) or Tài (overcomes) or Quan/Sát (overcomeBy) to channel energy
    dungThan = dmCycle.overcomes;
    hyThan = dmCycle.generates;
    kyThan = dmCycle.generatedBy;
    dungThanReason = `Nhật Chủ ${dayMasterStem.name} ${dmElement} đang ở thế Thân Vượng (${supportRatio}% khí trợ thân, ${seasonSupport.toLowerCase()}), nội lực dồi dào nên lấy ${dungThan} (Tài tinh) làm Dụng Thần và ${hyThan} (Thực Thương tiết tú) làm Hỷ Thần để chuyển hóa năng lượng thành thành quả, danh vị và tài lộc.`;
  } else {
    // Balanced Day Master -> replenish weakest element or harmonizing element
    const weakest = sortedByScore[sortedByScore.length - 1];
    dungThan = weakest;
    hyThan = FIVE_ELEMENTS_DATA[weakest].generatedBy;
    kyThan = dominantElement;
    dungThanReason = `Nhật Chủ ${dayMasterStem.name} ${dmElement} khá cân bằng (${supportRatio}% khí trợ thân). Lấy hành còn khuyết nhất là ${dungThan} làm Dụng Thần và ${hyThan} làm Hỷ Thần giúp toàn cục Tứ Trụ lưu thông tròn đầy, tránh lệch cực ở ${kyThan}.`;
  }

  const dungCycle = FIVE_ELEMENTS_DATA[dungThan];
  const napAmObj = getNapAmForPillar(yearStemIdx, yearBranchIdx);
  const kuaInfo = calculateKua(solarMonth.baziYear, params.gender);

  // 6. Đại Vận (10-year major luck pillars)
  // Dương Nam / Âm Nữ -> Thuận Hành (+1); Âm Nam / Dương Nữ -> Nghịch Hành (-1)
  const isYangYear = yearPillar.stem.yinYang === "Dương";
  const isForward =
    (isYangYear && params.gender === "Nam") || (!isYangYear && params.gender === "Nữ");
  const daYunDirection: "Thuận Hành" | "Nghịch Hành" = isForward ? "Thuận Hành" : "Nghịch Hành";

  // Approximate start age (1-9) based on distance to nearest solar term (~3 days = 1 year)
  const currentTerm =
    SOLAR_TERM_DAYS.find((t) => t.branchIdx === monthBranchIdx) || SOLAR_TERM_DAYS[1];
  const dayOffsetFromTerm = Math.max(1, Math.min(28, Math.abs(day - currentTerm.day) + 3));
  const startAge = Math.max(2, Math.min(9, Math.round(dayOffsetFromTerm / 3)));

  const daYunCycles: DaYunCycle[] = Array.from({ length: 7 }, (_, i) => {
    const step = isForward ? i + 1 : -(i + 1);
    const sIdx = mod(monthStemIdx + step, 10);
    const bIdx = mod(monthBranchIdx + step, 12);
    const s = HEAVENLY_STEMS[sIdx];
    const b = EARTHLY_BRANCHES[bIdx];
    const tenGod = getTenGod(dayMasterStem, s);
    const hitsGood =
      s.element === dungThan ||
      b.element === dungThan ||
      s.element === hyThan ||
      b.element === hyThan;
    const hitsBad = s.element === kyThan && b.element === kyThan;
    const favorability: DaYunCycle["favorability"] = hitsGood
      ? "Cát Vận"
      : hitsBad
        ? "Rèn Lực"
        : "Bình Hòa";

    const cycleStartAge = startAge + i * 10;
    const cycleEndAge = cycleStartAge + 9;
    const theme =
      favorability === "Cát Vận"
        ? `Gặp hành trợ vận (${s.element}/${b.element} chạm Dụng–Hỷ Thần), thuận mở rộng quy mô, thăng tiến và chốt cột mốc lớn.`
        : favorability === "Rèn Lực"
          ? `Vận rèn bản lĩnh (${tenGod}), nên giữ kỷ luật tài chính, tích lũy chuyên môn và tránh đầu tư cảm tính.`
          : `Nhịp vận ổn định (${tenGod}), thích hợp củng cố nền tảng, mở rộng quan hệ chất lượng và chuẩn bị đà bứt phá.`;

    return {
      index: i + 1,
      startAge: cycleStartAge,
      endAge: cycleEndAge,
      startYear: year + cycleStartAge,
      endYear: year + cycleEndAge,
      canChi: `${s.name} ${b.name}`,
      stemElement: s.element,
      branchElement: b.element,
      tenGod,
      favorability,
      theme,
    };
  });

  // 7. Tiền Vận, Trung Vận, Hậu Vận
  const tienTone = evaluateStageTone(monthPillar, dungThan, hyThan, kyThan);
  const trungTone = evaluateStageTone(dayPillar, dungThan, hyThan, kyThan);
  const hauTone = evaluateStageTone(hourPillar, dungThan, hyThan, kyThan);

  const tienVan: LifeStageAnalysis = {
    stageKey: "tienVan",
    label: "Tiền Vận",
    ageRange: "1 – 30 tuổi",
    governingPillars: `Trụ Năm (${yearPillar.canChi}) & Trụ Tháng (${monthPillar.canChi})`,
    ratingLabel:
      tienTone === "Vượng Cát"
        ? "Khởi Đà Sáng"
        : tienTone === "Rèn Lực"
          ? "Tự Lập Rèn Chí"
          : "Tích Lũy Nền Tảng",
    headline: `Giai đoạn định hình gốc rễ dưới khí ${monthPillar.stemTenGod} (${monthPillar.canChi})`,
    overview: `Tiền vận chịu ảnh hưởng mạnh từ Trụ Năm ${yearPillar.canChi} (${yearPillar.napAm}) và Lệnh Tháng ${monthPillar.canChi} (${seasonSupport}). Đây là chặng đường bạn ${describeTenGodLifeCue(
      monthPillar.stemTenGod
    )}. ${
      tienTone === "Vượng Cát"
        ? `Nhờ Trụ Tháng mang khí ${monthPillar.stem.element}/${monthPillar.branch.element} tương hợp với Dụng–Hỷ Thần, tuổi trẻ dễ sớm gặp môi trường tốt hoặc quý nhân dẫn lối.`
        : `Tuổi trẻ có phần tự xoay xở và thử sai nhiều lần, nhưng chính trải nghiệm trước tuổi 30 sẽ tôi luyện độ chín rất vững cho giai đoạn sau.`
    }`,
    careerAndWealth: `Khởi sự dễ bén duyên với các lĩnh vực mang tính ${monthPillar.stem.element} và ${dungThan}. Tiền tài tuổi trẻ mang tính tích kinh nghiệm và mở mối quan hệ hơn là gom nhanh một sớm một chiều.`,
    relationshipsAndHealth: `Học cách cân bằng giữa cái tôi ${dayMasterStem.name} ${dmElement} với kỳ vọng gia đình. Nên giữ lịch sinh hoạt điều độ để không hao lực sớm.`,
    keyAdvice: `Ưu tiên học một kỹ năng lõi thật sâu và xây dựng uy tín cá nhân trước tuổi 28–30; đừng sốt ruột so sánh tốc độ với người khác.`,
  };

  const dayBranchMainGod = dayPillar.hiddenStemsDetail[0]?.tenGod || "Tỷ Kiên";
  const trungVan: LifeStageAnalysis = {
    stageKey: "trungVan",
    label: "Trung Vận",
    ageRange: "31 – 55 tuổi",
    governingPillars: `Trụ Ngày (${dayPillar.canChi} · Nhật Chủ ${dayMasterStem.name} ${dmElement})`,
    ratingLabel:
      trungTone === "Vượng Cát"
        ? "Đỉnh Cao Bứt Phá"
        : trungTone === "Rèn Lực"
          ? "Bản Lĩnh Chuyển Mình"
          : "Vững Vàng Tích Sản",
    headline: `Trụ cột cuộc đời xoay quanh Nhật Chủ ${dayMasterStem.name} ${dmElement} & Cung Phu Thê (${dayBranchMainGod})`,
    overview: `Trung vận là tâm điểm của lá số Bát Tự, phản chiếu trực tiếp qua Trụ Ngày ${dayPillar.canChi}. Với Nhật Chủ ${dayMasterStem.natureTitle} (${strengthStatus}), từ ngoài 30 tuổi bạn bước vào giai đoạn ${describeTenGodLifeCue(
      dayBranchMainGod
    )}. ${
      daYunCycles.slice(2, 5).some((c) => c.favorability === "Cát Vận")
        ? `Đặc biệt các Đại Vận trung niên có nhịp Cát Vận chạm Dụng Thần ${dungThan}, mở ra cơ hội tạo bước nhảy vọt về tài sản và vị thế.`
        : `Giai đoạn này thắng lớn nhờ chiến lược chắc chắn, chọn đúng cộng sự bổ hành ${dungThan} và biết giữ nhịp bền bỉ.`
    }`,
    careerAndWealth: `Sự nghiệp rõ bản sắc riêng; tài vận tăng mạnh khi tập trung vào đúng ngành thuộc hành ${dungThan} – ${hyThan} thay vì dàn trải. Khả năng giữ tiền tốt hơn hẳn thời trẻ.`,
    relationshipsAndHealth: `Cung Phu Thê tọa ${dayPillar.branch.name} (${dayBranchMainGod}) cho thấy người đồng hành lý tưởng là người bổ trợ sự cân bằng cho khí ${dmElement}. Chú ý giữ cân bằng giữa áp lực công việc và nghỉ ngơi.`,
    keyAdvice: `Mọi quyết định lớn ở trung vận nên soi qua Dụng Thần ${dungThan}: ưu tiên sự minh bạch, đối tác bổ khuyết và tích lũy tài sản bền vững.`,
  };

  const hourMainGod = hourPillar ? hourPillar.stemTenGod : "Thực Thần";
  const hauVan: LifeStageAnalysis = {
    stageKey: "hauVan",
    label: "Hậu Vận",
    ageRange: "56 tuổi trở đi",
    governingPillars: hourPillar
      ? `Trụ Giờ (${hourPillar.canChi} · ${hourPillar.napAm})`
      : "Chưa nhập giờ sinh (ước lượng theo Dụng Thần & Đại Vận muộn)",
    ratingLabel:
      hauTone === "Vượng Cát"
        ? "Phúc Lộc An Khang"
        : hauTone === "Rèn Lực"
          ? "Tĩnh Tâm Thủ Phúc"
          : "Thanh Nhàn Vững Bền",
    headline: hourPillar
      ? `Cửa hậu phúc dưới Trụ Giờ ${hourPillar.canChi} (${hourPillar.stemTenGod})`
      : `Hậu vận hướng về sự an hòa khi nuôi dưỡng Dụng Thần ${dungThan}`,
    overview: hourPillar
      ? `Trụ Giờ ${hourPillar.canChi} (${hourPillar.napAm}) là cung Con Cái và kết quả cuối đời. Khí ${hourMainGod} tại Trụ Giờ cho thấy về hậu vận bạn ${describeTenGodLifeCue(
          hourMainGod
        )}. ${
          hauTone === "Vượng Cát"
            ? `Vì Trụ Giờ trợ Dụng–Hỷ Thần (${dungThan}/${hyThan}), càng về sau cuộc sống càng thư thái, con cháu hoặc người kế thừa có lộc và hậu vận viên mãn.`
            : `Hậu vận an yên khi bạn chủ động chuyển từ "tự gánh tất cả" sang cố vấn, truyền kinh nghiệm và sống gần không gian bổ hành ${dungThan}.`
        }`
      : `Do bạn chưa chọn giờ sinh cụ thể, phần Hậu Vận đang được luận dựa trên Dụng Thần ${dungThan} và các Đại Vận sau tuổi 55. Hãy chọn đúng khung giờ sinh (12 canh giờ Tý–Hợi) để mở khóa chính xác Trụ Giờ và cung Hậu Vận.`,
    careerAndWealth: `Xu hướng chuyển sang vai trò cố vấn, đầu tư thụ động hoặc chia sẻ tri thức; tài sản tích lũy từ trung vận phát huy giá trị bảo trợ tuổi già.`,
    relationshipsAndHealth: `Chăm sóc sức khỏe bằng cách bổ sung năng lượng ${dungThan} (màu ${dungCycle.colors.toLowerCase()}, hướng ${dungCycle.directions.toLowerCase()}) và giữ tinh thần lạc quan, gần gũi gia đình.`,
    keyAdvice: `Gieo thói quen sống lành mạnh, giữ tâm rộng mở và chia sẻ phúc đức từ trung vận — đó chính là "chìa khóa vàng" giúp hậu vận càng về sau càng sáng.`,
  };

  const whyHourMatters = hasExactHour
    ? `Bạn đã nhập đủ giờ sinh (${String(parsedHour).padStart(2, "0")}:${String(parsedMinute).padStart(
        2,
        "0"
      )} — giờ ${hourPillar?.branch.name}), nên lá số đủ cả 8 chữ (Tứ Trụ). Mệnh Nạp Âm năm sinh là ${
        napAmObj.name
      } (${napAmObj.element}), còn trong Bát Tự chuyên sâu thì Nhật Chủ của bạn là ${
        dayMasterStem.name
      } ${dmElement} (${strengthStatus}) và Dụng Thần thực sự cần bổ là hành ${dungThan}.`
    : `Mệnh Nạp Âm theo năm sinh là ${napAmObj.name} (${napAmObj.element}), nhưng Nhật Chủ theo ngày sinh lại là ${dayMasterStem.name} ${dmElement}! Khi nhập thêm Giờ sinh, hệ thống sẽ tính đủ Trụ Giờ (2 chữ cuối trong 8 chữ), từ đó chốt chuẩn tỷ lệ Kim–Mộc–Thủy–Hỏa–Thổ, Dụng Thần và Hậu Vận.`;

  const timeLabel = hasExactHour
    ? `${String(parsedHour).padStart(2, "0")}:${String(parsedMinute).padStart(2, "0")} · Giờ ${
        hourPillar?.branch.name
      }`
    : "Chưa rõ giờ sinh (Tam Trụ)";

  const solarTermNote = solarMonth.isBeforeLapXuan
    ? `Ngày sinh trước tiết Lập Xuân (~4/2), theo chuẩn Bát Tự được tính thuộc năm ${yearPillar.canChi} (${solarMonth.baziYear}) · Tiết ${solarMonth.termName}.`
    : `Tính theo tiết khí ${solarMonth.termName} (tháng ${monthPillar.canChi}).`;

  return {
    inputSummary: {
      solarDate: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`,
      timeLabel,
      gender: params.gender,
      hasExactHour,
      lateRatDayShift,
      solarTermNote,
    },
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    napAmYear: {
      name: napAmObj.name,
      element: napAmObj.element,
      explanation: napAmObj.note,
    },
    dayMaster: {
      stem: dayMasterStem,
      strengthStatus,
      supportRatio,
      seasonSupport,
      corePersonality: dayMasterStem.archetype,
      whyHourMatters,
    },
    elementDistribution,
    missingElements,
    dominantElement,
    usefulGod: {
      dungThan,
      hyThan,
      kyThan,
      reason: dungThanReason,
      luckyColors: dungCycle.colors,
      luckyDirections: dungCycle.directions,
      luckyMaterials: dungCycle.material,
      careerSuggestions: CAREER_BY_ELEMENT[dungThan],
      dailyHabit: `Ưu tiên không gian thoáng đãng hướng ${dungCycle.directions}, điểm xuyết sắc ${dungCycle.colors.toLowerCase()} và vật liệu ${dungCycle.material.toLowerCase()} để kích hoạt Dụng Thần ${dungThan}.`,
    },
    kuaInfo,
    lifeStages: {
      tienVan,
      trungVan,
      hauVan,
    },
    daYunDirection,
    daYunCycles,
    aiSummaryNote: `Bát Tự ${yearPillar.canChi} · ${monthPillar.canChi} · ${dayPillar.canChi}${
      hourPillar ? ` · ${hourPillar.canChi}` : ""
    } | Nhật Chủ ${dayMasterStem.name} ${dmElement} (${strengthStatus}) | Bản Mệnh ${napAmObj.name} | Dụng Thần ${dungThan}`,
  };
}
