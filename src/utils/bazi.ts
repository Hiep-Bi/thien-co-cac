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
    dominantTenGodGroup: string;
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

type TenGodGroup = "tai" | "quan" | "an" | "thuc" | "ty";

const TEN_GOD_GROUP_LABELS: Record<TenGodGroup, string> = {
  tai: "Vượng Tài Tinh (Kinh doanh & Tạo dòng tiền)",
  quan: "Vượng Quan Sát (Quản lý, Kỷ luật & Vị thế)",
  an: "Vượng Ấn Tinh (Tri thức, Cố vấn & Chăm sóc)",
  thuc: "Vượng Thực Thương (Sáng tạo, Tay nghề & Biểu đạt)",
  ty: "Vượng Tỷ Kiếp (Tự chủ, Kết nối & Dẫn dắt đội nhóm)",
};

// 5 Elements × 5 Ten God Groups = 25 genuinely distinct real-world Vietnamese career tracks
const CAREER_MATRIX: Record<ElementName, Record<TenGodGroup, string[]>> = {
  Kim: {
    tai: [
      "Kinh doanh trang sức, đồng hồ, vàng bạc hoặc phụ kiện cao cấp",
      "Quản lý tài chính cá nhân, ngân hàng, thẩm định giá & đầu tư",
      "Thương mại thiết bị cơ khí, ô tô – xe máy hoặc hàng gia dụng cao cấp",
    ],
    quan: [
      "Luật sư, pháp chế doanh nghiệp, công chứng hoặc thanh tra – kiểm toán",
      "Quản trị vận hành, giám đốc điều hành, quản lý chất lượng (QA/QC)",
      "Hành chính công, ngoại giao, quản trị rủi ro & bảo hiểm",
    ],
    an: [
      "Cố vấn tài chính, giảng viên kinh tế – luật hoặc chuyên gia thẩm định",
      "Nha khoa, chỉnh hình, nhãn khoa hoặc kỹ thuật y tế chuyên sâu",
      "Nghiên cứu kỹ thuật chính xác, chế tác kim hoàn & thiết kế công nghiệp",
    ],
    thuc: [
      "Thiết kế trang sức, tạo mẫu sản phẩm, cắt may chuẩn phom hoặc làm đẹp kỹ thuật cao",
      "Bình luận, biên tập sắc sảo, dẫn chương trình hoặc huấn luyện kỹ năng nói",
      "Âm nhạc (nhạc cụ kim loại/phòng thu), sản xuất âm thanh & nghệ thuật thị giác",
    ],
    ty: [
      "Tự mở cửa hàng/doanh nghiệp phân phối, đại lý độc quyền hoặc nhượng quyền",
      "Huấn luyện viên thể hình, võ thuật, thể thao hoặc quản lý câu lạc bộ",
      "Môi giới giao dịch giá trị cao, đàm phán hợp đồng & phát triển đối tác",
    ],
  },
  Mộc: {
    tai: [
      "Kinh doanh thời trang vải tự nhiên, đồ gỗ nội thất, cây cảnh hoặc hoa tươi",
      "Kinh doanh thực phẩm sạch, nông sản hữu cơ, trà – thảo mộc & đặc sản",
      "Mở tiệm sách, văn phòng phẩm, đồ thủ công mỹ nghệ hoặc thương hiệu lifestyle xanh",
    ],
    quan: [
      "Quản lý giáo dục, hiệu trưởng, quản trị nhân sự (HR) & phát triển văn hóa tổ chức",
      "Kiến trúc sư, quy hoạch cảnh quan, quản lý dự án xây dựng xanh",
      "Quản trị chuỗi cung ứng nông – lâm sản hoặc tổ chức phát triển cộng đồng",
    ],
    an: [
      "Giáo viên, giảng viên, đào tạo kỹ năng sống, viết sách & biên tập xuất bản",
      "Y học cổ truyền, dược sĩ, dinh dưỡng học, trị liệu tự nhiên & chăm sóc sức khỏe",
      "Tư vấn hướng nghiệp, tham vấn tâm lý học đường & nghiên cứu nhân văn",
    ],
    thuc: [
      "Thiết kế nội thất, thiết kế thời trang, minh họa, hội họa & sáng tạo thủ công",
      "Sáng tạo nội dung giáo dục, viết lách, làm báo, podcast hoặc sản xuất sách",
      "Nghệ nhân cắm hoa, làm gốm – mộc thủ công, decor không gian & studio sáng tạo",
    ],
    ty: [
      "Xây dựng cộng đồng sống xanh, workshop trải nghiệm, yoga – thiền & du lịch sinh thái",
      "Mở trung tâm ngoại ngữ, lớp kỹ năng hoặc hợp tác xã nông sản sạch",
      "Phát triển đối tác giáo dục, tổ chức hội thảo & kết nối mạng lưới chuyên môn",
    ],
  },
  Thủy: {
    tai: [
      "Thương mại xuất nhập khẩu, giao nhận logistics, vận tải & đại lý hàng hải",
      "Kinh doanh đồ uống (trà sữa, cà phê, nước ép), hải sản hoặc dịch vụ giải trí",
      "Kinh doanh đa kênh, bán hàng online linh hoạt & phân phối hàng tiêu dùng nhanh",
    ],
    quan: [
      "Quản lý khách sạn – resort, điều hành tour du lịch & tổ chức dịch vụ lữ hành",
      "Quan hệ công chúng (PR), đối ngoại, quản trị truyền thông & xử lý khủng hoảng",
      "Quản trị chuỗi cung ứng toàn cầu, điều phối vận tải hoặc quản lý sự kiện lớn",
    ],
    an: [
      "Chuyên gia tâm lý, khai vấn (Coach), tư vấn chiến lược hoặc nghiên cứu thị trường",
      "Phiên dịch, ngoại ngữ, văn học, báo chí điều tra & nghiên cứu văn hóa",
      "Phân tích dữ liệu, nghiên cứu hành vi người dùng & hoạch định chiến lược",
    ],
    thuc: [
      "Sáng tạo nội dung đa nền tảng, quay dựng phim, nhiếp ảnh, âm nhạc & nghệ thuật tự do",
      "Pha chế đồ uống (Barista/Bartender), sáng tạo thực đơn F&B hoặc review ẩm thực – du lịch",
      "Thiết kế trải nghiệm (UX), kể chuyện thương hiệu & xây dựng kênh truyền thông cá nhân",
    ],
    ty: [
      "Tư vấn kết nối khách hàng, phát triển thị trường (BD), đại sứ thương hiệu & bán hàng dịch vụ",
      "Tổ chức cộng đồng du lịch, sự kiện giao lưu, hợp tác đại lý & môi giới thương mại",
      "Kinh doanh dịch vụ chăm sóc sắc đẹp – spa thư giãn hoặc homestay ven biển/sông",
    ],
  },
  Hỏa: {
    tai: [
      "Kinh doanh tiệm bánh, quán cà phê, nhà hàng ấm cúng hoặc chuỗi ẩm thực",
      "Kinh doanh mỹ phẩm, làm đẹp, thời trang cá tính hoặc phụ kiện bắt mắt",
      "Bán hàng trực tiếp, livestream thương mại, đại lý năng lượng & thiết bị gia dụng",
    ],
    quan: [
      "Giám đốc Marketing, trưởng phòng thương hiệu, đạo diễn sự kiện & dẫn dắt dự án",
      "Quản lý bán lẻ, điều hành chuỗi F&B – thẩm mỹ viện hoặc trung tâm giải trí",
      "Lãnh đạo đội ngũ kinh doanh, đào tạo bán hàng & phát triển thị trường mới",
    ],
    an: [
      "Diễn giả, huấn luyện viên truyền cảm hứng, giảng viên truyền thông – nghệ thuật",
      "Chuyên gia xây dựng nhân hiệu, tư vấn hình ảnh, stylist & định vị thương hiệu",
      "Y học phục hồi, chăm sóc tinh thần, vật lý trị liệu ấm & tư vấn lối sống tích cực",
    ],
    thuc: [
      "Đầu bếp, thợ làm bánh nghệ thuật (Pastry/Bakery), sáng tạo món ngọt & food stylist",
      "Nhiếp ảnh, ánh sáng sân khấu, trang điểm chuyên nghiệp, diễn xuất & sáng tạo video",
      "Thiết kế đồ họa rực rỡ, quảng cáo sáng tạo, viết kịch bản & sản xuất nội dung giải trí",
    ],
    ty: [
      "Mở thương hiệu F&B / tiệm bánh riêng, hợp tác chuỗi quán trẻ trung năng động",
      "MC, người dẫn chương trình, hoạt náo cộng đồng, tổ chức tiệc & lễ cưới",
      "Kinh doanh thể thao năng lượng cao, dance studio, sự kiện âm nhạc & giải trí",
    ],
  },
  Thổ: {
    tai: [
      "Bất động sản, môi giới – đầu tư nhà đất, cho thuê căn hộ & quản lý tài sản",
      "Kinh doanh vật liệu xây dựng, đá phong thủy, gốm sứ hoặc nông sản đặc sản vùng miền",
      "Bảo hiểm nhân thọ, quỹ tích sản, kinh doanh cửa hàng tiện lợi & siêu thị gia đình",
    ],
    quan: [
      "Quản lý dự án xây dựng, kỹ sư dân dụng, quy hoạch đô thị & giám sát công trình",
      "Quản trị nhân sự, hành chính tổng hợp, quản lý kho vận & vận hành doanh nghiệp bền vững",
      "Quản lý tòa nhà, ban quản trị khu đô thị, khách sạn lưu trú & dịch vụ hậu cần",
    ],
    an: [
      "Thẩm định bất động sản, cố vấn quy hoạch, kế toán trưởng & kiểm soát nội bộ",
      "Nghiên cứu địa chất, khảo cổ, văn hóa truyền thống, bảo tàng & giáo dục nền tảng",
      "Chăm sóc sức khỏe dinh dưỡng, dưỡng sinh, chăm sóc mẹ & bé hoặc dịch vụ gia đình",
    ],
    thuc: [
      "Nghệ nhân gốm sứ, điêu khắc, thiết kế kiến trúc bền vững & cải tạo không gian sống",
      "Làm bánh truyền thống, ẩm thực quê hương, sản xuất đặc sản đóng gói & quà tặng thủ công",
      "Thiết kế cảnh quan sân vườn, farmstay, homestay nghỉ dưỡng mang bản sắc bản địa",
    ],
    ty: [
      "Tự doanh dịch vụ lưu trú (homestay/căn hộ dịch vụ), hợp tác đầu tư đất nền an toàn",
      "Mở đại lý phân phối hàng thiết yếu, thực phẩm gia đình hoặc chuỗi dịch vụ địa phương",
      "Quản lý đội thi công, dịch vụ sửa chữa – chăm sóc nhà cửa & kết nối đối tác xây dựng",
    ],
  },
};

const WORK_STYLE_BY_DAY_STEM: Record<number, string> = {
  0: "Phong cách Giáp Mộc: hợp làm người mở đường, xây nền dự án dài hạn hoặc tự đứng mũi chịu sào.",
  1: "Phong cách Ất Mộc: thắng nhờ sự khéo léo, thẩm mỹ tinh tế, giỏi đàm phán mềm và kết nối khách hàng.",
  2: "Phong cách Bính Hỏa: tỏa sáng ở vai trò truyền lửa, đứng trước đám đông, làm thương hiệu hoặc kinh doanh sôi nổi.",
  3: "Phong cách Đinh Hỏa: mạnh ở chiều sâu tỉ mỉ, tạo sản phẩm tinh tế có hồn và chăm sóc khách hàng bền bỉ.",
  4: "Phong cách Mậu Thổ: nổi trội nhờ chữ tín, sự vững chãi, hợp quản lý tài sản lớn và xây hệ thống lâu dài.",
  5: "Phong cách Kỷ Thổ: khéo vun vén chi tiết, hợp vận hành chỉn chu, dịch vụ tận tâm và tích lũy chắc tay.",
  6: "Phong cách Canh Kim: quyết đoán, sắc bén, hợp môi trường mục tiêu rõ ràng, kỷ luật cao và đàm phán dứt khoát.",
  7: "Phong cách Tân Kim: có gu tinh gọn, hợp làm sản phẩm chất lượng cao, dịch vụ cao cấp hoặc chuyên môn chuẩn xác.",
  8: "Phong cách Nhâm Thủy: tư duy rộng mở, hợp giao thương lưu động, nắm bắt xu hướng nhanh và mở rộng thị trường.",
  9: "Phong cách Quý Thủy: trực giác nhạy và thấu cảm tốt, hợp tư vấn chuyên sâu, sáng tạo mềm và dịch vụ chăm sóc tinh tế.",
};

const DA_YUN_THEME_BY_GOD: Record<string, { good: string; mid: string; hard: string }> = {
  "Chính Quan": {
    good: "Vận danh vị mở sáng: dễ thăng chức, nhận trọng trách hoặc được tổ chức lớn trọng dụng.",
    mid: "Vận kỷ luật & ổn định: công việc vào khuôn khổ rõ ràng, uy tín tăng đều qua từng năm.",
    hard: "Áp lực trách nhiệm & quy chuẩn cao: nên giữ hồ sơ minh bạch và tránh ôm việc vượt sức.",
  },
  "Thất Sát": {
    good: "Vận đột phá mạnh: gặp thử thách lớn nhưng bản lĩnh vượt trội giúp bật lên vị thế mới.",
    mid: "Giai đoạn đổi mới quyết liệt: hợp tái cấu trúc sự nghiệp hoặc nhận dự án khó có thưởng cao.",
    hard: "Cạnh tranh gắt và áp lực tâm lý: ưu tiên an toàn, tránh nóng nảy hay đối đầu trực diện.",
  },
  "Chính Tài": {
    good: "Vận tiền bạc bền chắc: thu nhập chính tăng đều, thuận mua tài sản hoặc chốt việc lớn.",
    mid: "Dòng tiền thực tế ổn định: làm đâu chắc đó, hợp tích lũy dài hạn và quản lý chi tiêu chặt.",
    hard: "Chi tiêu phát sinh dễ làm hụt quỹ dự phòng: hạn chế vay mượn hoặc đầu tư thiếu chắc chắn.",
  },
  "Thiên Tài": {
    good: "Vận lộc ngoài dự kiến: mở cửa kinh doanh, hợp tác tay trái hoặc đón cơ hội tài chính bất ngờ.",
    mid: "Năng động giao thương & mở rộng mối quan hệ: tiền đến qua sự nhanh nhạy thị trường.",
    hard: "Dòng tiền lên xuống thất thường: tránh lướt sóng mạo hiểm hay hùn hạp không rõ hợp đồng.",
  },
  "Thực Thần": {
    good: "Vận hưởng phúc & sáng tạo: tinh thần nhẹ nhàng, tài năng tỏa sáng tự nhiên và có lộc ăn nói.",
    mid: "Nhịp sống dễ chịu, thích hợp phát triển nghề tay trái, ẩm thực, nghệ thuật hoặc chuyên môn riêng.",
    hard: "Dễ chùng nhịp hoặc thiếu quyết liệt: đặt mục tiêu rõ ràng để không bỏ lỡ thời cơ tốt.",
  },
  "Thương Quan": {
    good: "Vận tỏa sáng cá tính: ý tưởng độc đáo giúp tạo dấu ấn riêng, hợp làm thương hiệu hoặc tự doanh.",
    mid: "Tư duy phản biện mạnh, muốn thoát khuôn mẫu cũ — nhớ giữ lời nói mềm mỏng để tránh thị phi.",
    hard: "Dễ va chạm cấp trên hoặc đối tác vì thẳng tính: chuyển năng lượng vào sáng tạo sản phẩm.",
  },
  "Chính Ấn": {
    good: "Vận quý nhân & bằng cấp: gặp người chỉ đường mát tay, thuận học nâng cao và ổn định gia đạo.",
    mid: "Mười năm bồi đắp chiều sâu tri thức, uy tín nghề nghiệp và sự bình an tinh thần.",
    hard: "Dễ do dự nghĩ nhiều hơn làm: chủ động ra quyết định thực tế thay vì chờ hoàn hảo.",
  },
  "Thiên Ấn": {
    good: "Vận linh cảm & ngách riêng: bén duyên với lĩnh vực đặc thù, tư vấn, nghệ thuật hoặc nghiên cứu sâu.",
    mid: "Tư duy khác biệt giúp tìm lối đi ít cạnh tranh; nên giữ kết nối ấm áp với người thân.",
    hard: "Tâm trạng dễ khép kín hoặc hay đổi ý giữa chừng: duy trì thói quen sinh hoạt đều đặn.",
  },
  "Tỷ Kiên": {
    good: "Vận đồng hành & tự chủ: có bạn bè, anh em hỗ trợ dựng cơ nghiệp, sức bền cá nhân rất cao.",
    mid: "Tự lực cánh sinh rõ nét; chia rạch ròi quyền lợi khi hợp tác để giữ tình bền lâu.",
    hard: "Dễ gặp cạnh tranh ngang hàng hoặc chia sẻ thị phần: cần tạo khác biệt thay vì đua giá.",
  },
  "Kiếp Tài": {
    good: "Vận mở rộng mạng lưới mạnh: giỏi huy động nguồn lực, khuấy động đội nhóm và đánh nhanh thắng nhanh.",
    mid: "Nhiều cơ hội giao lưu, làm ăn chung nhưng luôn giữ một khoản tích lũy riêng cho gia đình.",
    hard: "Đề phòng hao tài vì cả nể, đứng tên bảo lãnh hoặc đầu tư theo phong trào đám đông.",
  },
};

const HEALTH_NOTE_BY_ELEMENT: Record<ElementName, string> = {
  Kim: "Lưu ý dưỡng hệ hô hấp, da và cổ vai gáy; không khí thoáng sạch và tập thở sâu rất có lợi.",
  Mộc: "Chú ý giấc ngủ trước 23h để dưỡng gan mật, mắt và giảm căng thẳng thần kinh.",
  Thủy: "Giữ ấm bàn chân, uống đủ nước và tránh thức khuya kéo dài để bảo vệ thận và lưng dưới.",
  Hỏa: "Cân bằng nhịp làm việc để dưỡng tim mạch, huyết áp và tránh nóng trong người khi quá tải.",
  Thổ: "Ăn uống đúng bữa, hạn chế đồ quá lạnh hoặc bỏ bữa để hệ tiêu hóa và dạ dày luôn khỏe.",
};

const LOVE_CUE_BY_GOD: Record<TenGodGroup, string> = {
  tai: "Trong tình cảm chuộng sự thực tế, ấm áp và biết chăm lo đời sống chung; hợp người đồng điệu mục tiêu tài chính – gia đình.",
  quan: "Coi trọng sự tin cậy, bản lĩnh và trách nhiệm; mối quan hệ bền chặt nhất khi cả hai cùng tôn trọng nguyên tắc sống của nhau.",
  an: "Cần cảm giác an toàn, được lắng nghe và thấu hiểu tinh thần; hợp người điềm đạm, bao dung và biết chia sẻ chiều sâu.",
  thuc: "Yêu bằng sự lãng mạn, hài hước và những cử chỉ tinh tế; giữ lửa tình yêu bằng các trải nghiệm mới mẻ thay vì khuôn mẫu khô khan.",
  ty: "Tình cảm bình đẳng như đôi bạn tri kỷ; cần nhường nhịn cái tôi một bước khi bất đồng để hòa khí luôn ấm êm.",
};

const HAU_VAN_STYLE_BY_GOD: Record<TenGodGroup, string> = {
  tai: "Hậu vận có lộc tài sản tích lũy, dễ hưởng nguồn thu thụ động từ nhà đất, cổ tức hoặc cơ sở kinh doanh đã dựng nền.",
  quan: "Về sau có uy tín và tiếng nói trong gia đình lẫn cộng đồng; hợp vai trò cố vấn, điều phối hoặc quản lý nhẹ nhàng.",
  an: "Tuổi xế chiều nghiêng về sự thanh nhàn, yêu thích đọc sách, chia sẻ kinh nghiệm, chăm sóc sức khỏe và sum vầy gia đình.",
  thuc: "Hậu vận tươi trẻ, giàu niềm vui sống — dễ gắn bó với sở thích nghệ thuật, ẩm thực, du lịch hoặc truyền nghề cho lớp sau.",
  ty: "Cuộc sống về sau tự chủ, không thích lệ thuộc; có hội bạn đồng niên thân thiết và tinh thần rất năng động.",
};

function mapTenGodToGroup(tenGod: string): TenGodGroup {
  if (tenGod === "Chính Tài" || tenGod === "Thiên Tài") return "tai";
  if (tenGod === "Chính Quan" || tenGod === "Thất Sát") return "quan";
  if (tenGod === "Chính Ấn" || tenGod === "Thiên Ấn") return "an";
  if (tenGod === "Thực Thần" || tenGod === "Thương Quan") return "thuc";
  return "ty";
}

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

  // 5b. Dominant Ten God Group across all active pillars (for genuinely personalized careers & readings)
  const tenGodCounts: Record<TenGodGroup, number> = {
    tai: 0,
    quan: 0,
    an: 0,
    thuc: 0,
    ty: 0,
  };
  for (const p of activePillars) {
    if (p.key !== "day") {
      tenGodCounts[mapTenGodToGroup(p.stemTenGod)] += p.key === "month" ? 1.6 : 1.0;
    }
    p.hiddenStemsDetail.forEach((hs, idx) => {
      const w = idx === 0 ? (p.key === "month" ? 2.0 : 1.2) : 0.4;
      tenGodCounts[mapTenGodToGroup(hs.tenGod)] += w;
    });
  }
  const dominantTenGodGroupKey = (Object.keys(tenGodCounts) as TenGodGroup[]).sort(
    (a, b) => tenGodCounts[b] - tenGodCounts[a]
  )[0];
  const dominantTenGodGroup = TEN_GOD_GROUP_LABELS[dominantTenGodGroupKey];

  const personalizedCareers = [
    ...CAREER_MATRIX[dungThan][dominantTenGodGroupKey],
    CAREER_MATRIX[hyThan][dominantTenGodGroupKey][0],
  ];
  const workStyleHint = WORK_STYLE_BY_DAY_STEM[dayMasterStem.index] || "";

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
    const godThemes = DA_YUN_THEME_BY_GOD[tenGod] || DA_YUN_THEME_BY_GOD["Chính Ấn"];
    const theme =
      favorability === "Cát Vận"
        ? godThemes.good
        : favorability === "Rèn Lực"
          ? godThemes.hard
          : godThemes.mid;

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

  const monthGodGroup = mapTenGodToGroup(monthPillar.stemTenGod);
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
    overview: `Tiền vận chịu ảnh hưởng trực tiếp từ Trụ Năm ${yearPillar.canChi} (${yearPillar.napAm}) và Lệnh Tháng ${monthPillar.canChi} (${seasonSupport}). Đây là chặng đường bạn ${describeTenGodLifeCue(
      monthPillar.stemTenGod
    )}. ${
      tienTone === "Vượng Cát"
        ? `Nhờ Trụ Tháng mang khí ${monthPillar.stem.element}/${monthPillar.branch.element} chạm Dụng–Hỷ Thần, tuổi trẻ dễ sớm gặp môi trường hợp vía hoặc quý nhân mở đường.`
        : `Tuổi trẻ có phần tự xoay xở và trải nghiệm nhiều vai trò khác nhau, nhưng chính vốn thực tế trước tuổi 30 lại giúp bạn bật rất chắc về sau.`
    }`,
    careerAndWealth: `Khởi sự dễ bén duyên với nhóm việc ${personalizedCareers[0].toLowerCase()}. ${workStyleHint}`,
    relationshipsAndHealth: `${LOVE_CUE_BY_GOD[monthGodGroup]} ${HEALTH_NOTE_BY_ELEMENT[dmElement]}`,
    keyAdvice:
      monthGodGroup === "thuc" || monthGodGroup === "tai"
        ? `Tận dụng sự nhạy bén tuổi trẻ để thử sức thực tế và tạo sản phẩm/kết quả đo đếm được, nhưng nhớ giữ kỷ luật tích lũy.`
        : `Ưu tiên rèn 1–2 kỹ năng lõi thật sâu và xây dựng uy tín cá nhân trước tuổi 30; nền móng càng chắc thì trung vận bật càng xa.`,
  };

  const dayBranchMainGod = dayPillar.hiddenStemsDetail[0]?.tenGod || "Tỷ Kiên";
  const dayGodGroup = mapTenGodToGroup(dayBranchMainGod);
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
    overview: `Trung vận phản chiếu trực tiếp qua Trụ Ngày ${dayPillar.canChi}. Với Nhật Chủ ${dayMasterStem.natureTitle} (${strengthStatus}), từ ngoài 30 tuổi bạn bước vào giai đoạn ${describeTenGodLifeCue(
      dayBranchMainGod
    )}. ${
      daYunCycles.slice(2, 5).some((c) => c.favorability === "Cát Vận")
        ? `Các Đại Vận trung niên có nhịp Cát Vận chạm Dụng Thần ${dungThan}, tạo thời cơ rõ rệt để nâng tầm thu nhập và vị thế.`
        : `Giai đoạn này thắng lớn nhờ chiến lược chắc chắn, chọn cộng sự bổ hành ${dungThan} và giữ nhịp phát triển đều đặn.`
    }`,
    careerAndWealth: `Từ ngoài 30 tuổi, tài vận mở mạnh nhất khi tập trung sâu vào mảng ${personalizedCareers[1].toLowerCase()} hoặc ${personalizedCareers[2].toLowerCase()} thay vì ôm đồm quá nhiều hướng.`,
    relationshipsAndHealth: `Cung Phu Thê tọa ${dayPillar.branch.name} (${dayBranchMainGod}): ${LOVE_CUE_BY_GOD[dayGodGroup]} ${HEALTH_NOTE_BY_ELEMENT[kyThan]}`,
    keyAdvice:
      strengthStatus === "Thân Vượng"
        ? `Nội lực trung vận rất mạnh — hãy chuyển năng lượng dư thành tài sản, thương hiệu riêng hoặc vai trò dẫn dắt thay vì để áp lực biến thành nóng vội.`
        : `Đừng tự gánh mọi việc một mình: kết hợp với cộng sự hợp hành ${dungThan} và tập trung vào đúng thế mạnh lõi sẽ giúp bạn đi rất bền.`,
  };

  const hourMainGod = hourPillar ? hourPillar.stemTenGod : "Thực Thần";
  const hourGodGroup = mapTenGodToGroup(hourMainGod);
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
            : `Hậu vận an yên khi bạn chủ động trao quyền dần, tận hưởng thành quả và sống gần không gian bổ hành ${dungThan}.`
        }`
      : `Do bạn chưa chọn giờ sinh cụ thể, phần Hậu Vận đang được ước lượng từ Dụng Thần ${dungThan} và các Đại Vận sau tuổi 55. Hãy chọn đúng khung giờ sinh (12 canh giờ Tý–Hợi) để mở khóa chính xác Trụ Giờ.`,
    careerAndWealth: `${HAU_VAN_STYLE_BY_GOD[hourGodGroup]} Mảng ${personalizedCareers[3].toLowerCase()} cũng là hướng nhẹ nhàng, phù hợp nếu muốn duy trì công việc tuổi trung – cao niên.`,
    relationshipsAndHealth: `${HEALTH_NOTE_BY_ELEMENT[dungThan]} Không gian sống ưu tiên hướng ${dungCycle.directions.toLowerCase()} với sắc ${dungCycle.colors.toLowerCase()} để dưỡng thân tâm.`,
    keyAdvice:
      hauTone === "Vượng Cát"
        ? `Càng về sau càng có lộc hậu phúc — giữ thói quen sẻ chia, truyền kinh nghiệm và tận hưởng niềm vui bên gia đình sẽ giúp tuổi già trọn vẹn.`
        : `Chủ động chuẩn bị quỹ an dưỡng và nhịp sống lành mạnh từ tuổi 45–50; biết buông bớt lo toan chuyện nhỏ thì hậu vận tự khắc nhẹ nhàng.`,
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
      dominantTenGodGroup,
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
      careerSuggestions: personalizedCareers,
      dailyHabit: `${workStyleHint} Không gian hợp hướng ${dungCycle.directions}, điểm sắc ${dungCycle.colors.toLowerCase()} giúp kích hoạt Dụng Thần ${dungThan}.`,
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
